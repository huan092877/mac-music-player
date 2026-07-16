#!/usr/bin/env node
/* 批量将 public/media/videos 下的 MKV 转为 MP4，供应用内嵌播放。
 * 需要 ffmpeg：brew install ffmpeg
 *
 * 用法：
 *   node scripts/convertVideosToMp4.js          # 仅转换缺失/过期的 mp4
 *   node scripts/convertVideosToMp4.js --force # 强制全部重转
 *   node scripts/convertVideosToMp4.js --dry-run # 只列出待转换文件
 */
const { spawnSync } = require('child_process');
const fs = require('fs');
const path = require('path');

const root = path.join(__dirname, '..', 'public/media/videos');
const args = new Set(process.argv.slice(2));
const force = args.has('--force');
const dryRun = args.has('--dry-run');
const skipScan = args.has('--no-scan');
let ffmpegBin = 'ffmpeg';

function ensureFfmpeg() {
  try {
    const bundled = require('@ffmpeg-installer/ffmpeg');
    if (bundled?.path) ffmpegBin = bundled.path;
  } catch {
    ffmpegBin = 'ffmpeg';
  }

  const probe = spawnSync(ffmpegBin, ['-version'], { encoding: 'utf8' });
  if (probe.status !== 0) {
    console.error('未找到 ffmpeg，请先安装：npm install -D @ffmpeg-installer/ffmpeg 或 brew install ffmpeg');
    process.exit(1);
  }
}

function listMkvFiles(dir, out = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name.startsWith('.') || entry.name.includes('Google')) continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) listMkvFiles(full, out);
    else if (/\.mkv$/i.test(entry.name)) out.push(full);
  }
  return out;
}

function shouldConvert(mkvPath, mp4Path) {
  if (!fs.existsSync(mp4Path)) return true;
  if (force) return true;
  const mkvStat = fs.statSync(mkvPath);
  const mp4Stat = fs.statSync(mp4Path);
  return mkvStat.mtimeMs > mp4Stat.mtimeMs;
}

function runFfmpeg(mkvPath, mp4Path, mode) {
  const common = ['-y', '-hide_banner', '-loglevel', 'error', '-i', mkvPath];
  const tail = ['-movflags', '+faststart', mp4Path];
  const copyArgs = [...common, '-c:v', 'copy', '-c:a', 'aac', '-b:a', '192k', ...tail];
  const encodeArgs = [
    ...common,
    '-c:v', 'libx264', '-preset', 'fast', '-crf', '22',
    '-c:a', 'aac', '-b:a', '192k',
    ...tail,
  ];
  const ffmpegArgs = mode === 'copy' ? copyArgs : encodeArgs;
  const result = spawnSync(ffmpegBin, ffmpegArgs, { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] });
  return {
    ok: result.status === 0,
    stderr: (result.stderr || '').trim(),
  };
}

function convertOne(mkvPath) {
  const mp4Path = mkvPath.replace(/\.mkv$/i, '.mp4');
  const rel = path.relative(root, mkvPath);

  if (!shouldConvert(mkvPath, mp4Path)) {
    return { rel, status: 'skip' };
  }

  if (dryRun) {
    return { rel, status: 'pending', mp4: path.relative(root, mp4Path) };
  }

  console.log(`\n→ ${rel}`);
  let result = runFfmpeg(mkvPath, mp4Path, 'copy');
  if (!result.ok) {
    console.log('  视频流无法直接复制，改为 H.264 重编码…');
    if (fs.existsSync(mp4Path)) fs.unlinkSync(mp4Path);
    result = runFfmpeg(mkvPath, mp4Path, 'encode');
  }

  if (!result.ok) {
    if (fs.existsSync(mp4Path)) fs.unlinkSync(mp4Path);
    return { rel, status: 'fail', error: result.stderr || 'ffmpeg 失败' };
  }

  const sizeMb = (fs.statSync(mp4Path).size / (1024 * 1024)).toFixed(1);
  return { rel, status: 'ok', mp4: path.relative(root, mp4Path), sizeMb };
}

function main() {
  if (!fs.existsSync(root)) {
    console.error(`目录不存在: ${root}`);
    process.exit(1);
  }

  ensureFfmpeg();
  const mkvFiles = listMkvFiles(root);
  if (!mkvFiles.length) {
    console.log('未找到 MKV 文件。');
    return;
  }

  console.log(`扫描到 ${mkvFiles.length} 个 MKV`);
  if (dryRun) console.log('（dry-run，不实际转换）');

  const summary = { ok: 0, skip: 0, fail: 0, pending: 0 };
  const failures = [];

  for (const mkvPath of mkvFiles) {
    const result = convertOne(mkvPath);
    summary[result.status] = (summary[result.status] || 0) + 1;
    if (result.status === 'ok') {
      console.log(`  ✓ ${result.mp4} (${result.sizeMb} MB)`);
    } else if (result.status === 'skip') {
      // quiet
    } else if (result.status === 'pending') {
      console.log(`  · 待转换 ${result.rel} -> ${result.mp4}`);
    } else if (result.status === 'fail') {
      console.error(`  ✗ 失败: ${result.error.split('\n').slice(-2).join(' ')}`);
      failures.push({ file: result.rel, error: result.error });
    }
  }

  console.log('\n---');
  console.log(`完成：成功 ${summary.ok}，跳过 ${summary.skip}，待转换 ${summary.pending}，失败 ${summary.fail}`);
  if (failures.length) {
    console.log('失败列表：');
    failures.forEach((f) => console.log(`  - ${f.file}`));
  }

  if (!dryRun && !skipScan && summary.ok > 0) {
    console.log('\n重新扫描 MV 目录…');
    require('./generateFixedVideos.js');
  }
}

main();
