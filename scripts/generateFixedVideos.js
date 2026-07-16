#!/usr/bin/env node
/* Scan public/media/videos and regenerate src/core/fixedVideos.generated.js */
const fs = require('fs');
const path = require('path');

const root = path.join(__dirname, '..', 'public/media/videos');
const VIDEO_EXT = new Set(['.mkv', '.mp4', '.webm', '.mov', '.m4v']);
const IMAGE_EXT = new Set(['.jpg', '.jpeg', '.png', '.webp']);
const IN_APP_FORMATS = new Set(['mp4', 'webm', 'mov', 'm4v']);
/** 同一曲目多格式时，数字越小越优先（用于内嵌播放） */
const FORMAT_PRIORITY = { mp4: 0, m4v: 1, webm: 2, mov: 3, mkv: 9 };

function albumPoster(albumDir, albumFolder) {
  const files = fs.readdirSync(albumDir);
  const preferred = ['loadream.jpg', 'jay.jpg', 'cover.jpg', 'poster.jpg', 'folder.jpg'];
  const pick = preferred.map((n) => files.find((f) => f.toLowerCase() === n.toLowerCase())).find(Boolean)
    || files.find((f) => IMAGE_EXT.has(path.extname(f).toLowerCase()));
  if (!pick) return '/media/posters/music-master.svg';
  return `/media/videos/${albumFolder.split('/').map(encodeURIComponent).join('/')}/${encodeURIComponent(pick)}`;
}

function parseAlbumFolder(name) {
  const m = /^(\d+)\.(.+)$/.exec(name);
  return { order: m ? Number(m[1]) : 999, album: m ? m[2] : name, folder: name };
}

function parseTrackFile(name) {
  const base = name.replace(/\.[^.]+$/, '');
  const m = /^(\d+)\.(.+)$/.exec(base);
  return { trackNo: m ? Number(m[1]) : 0, title: m ? m[2] : base };
}

function trackKey(item) {
  return `${item.trackNo}::${item.title}`;
}

function pickBestFormat(items) {
  const byTrack = new Map();
  items.forEach((item) => {
    const key = trackKey(item);
    const prev = byTrack.get(key);
    const prevPri = prev ? (FORMAT_PRIORITY[prev.ext] ?? 99) : 99;
    const nextPri = FORMAT_PRIORITY[item.ext] ?? 99;
    if (!prev || nextPri < prevPri) byTrack.set(key, item);
  });
  return [...byTrack.values()].sort((a, b) => a.trackNo - b.trackNo || a.title.localeCompare(b.title, 'zh'));
}

const albums = fs.readdirSync(root, { withFileTypes: true })
  .filter((d) => d.isDirectory() && !d.name.startsWith('.') && !d.name.includes('Google'))
  .map((d) => parseAlbumFolder(d.name))
  .sort((a, b) => a.order - b.order || a.album.localeCompare(b.album, 'zh'));

const videos = [];
let index = 1;
let inAppCount = 0;

for (const alb of albums) {
  const albumDir = path.join(root, alb.folder);
  const poster = albumPoster(albumDir, alb.folder);
  const rawFiles = fs.readdirSync(albumDir)
    .filter((f) => VIDEO_EXT.has(path.extname(f).toLowerCase()))
    .map((f) => ({ file: f, ...parseTrackFile(f), ext: path.extname(f).slice(1).toLowerCase() }));

  const files = pickBestFormat(rawFiles);

  for (const item of files) {
    const stat = fs.statSync(path.join(albumDir, item.file));
    const inAppPlayable = IN_APP_FORMATS.has(item.ext);
    if (inAppPlayable) inAppCount += 1;
    videos.push({
      id: `jay-mv-${String(index).padStart(3, '0')}`,
      title: item.title,
      artist: '周杰伦',
      album: alb.album,
      albumOrder: alb.order,
      trackNo: item.trackNo,
      url: `/media/videos/${alb.folder.split('/').map(encodeURIComponent).join('/')}/${encodeURIComponent(item.file)}`,
      poster,
      sourcePath: `videos/${alb.folder}/${item.file}`,
      format: item.ext,
      size: stat.size,
      configured: true,
      inAppPlayable,
      needsConvert: item.ext === 'mkv',
    });
    index += 1;
  }
}

const outPath = path.join(__dirname, '..', 'src/core/fixedVideos.generated.js');
const albumMeta = albums.map((a) => ({
  order: a.order,
  name: a.album,
  folder: a.folder,
  count: videos.filter((v) => v.album === a.album).length,
  poster: videos.find((v) => v.album === a.album)?.poster || '/media/posters/music-master.svg',
}));

fs.writeFileSync(outPath, `/* Auto-generated from public/media/videos — do not edit by hand.
 * Re-run: npm run videos:scan
 * Convert MKV -> MP4: npm run videos:convert
 */
export const fixedVideos = ${JSON.stringify(videos, null, 2)};

export const videoAlbums = ${JSON.stringify(albumMeta, null, 2)};
`);

const needsConvert = videos.filter((v) => v.needsConvert).length;
console.log(`Wrote ${videos.length} videos / ${albums.length} albums -> ${path.relative(process.cwd(), outPath)}`);
console.log(`内嵌可播 ${inAppCount} 首，待转换 MKV ${needsConvert} 首`);
