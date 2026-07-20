import React from 'react';
import { useNavigate } from 'react-router-dom';
import { MicIcon } from './Icons.jsx';
import * as apiProvider from '../core/apiProvider.js';
import { startRecording, recognize } from '../core/recognize.js';

const RECORD_SECONDS = 8;

/** 听歌识曲弹窗：录音 → AudD 识别 → 展示结果（可试听 / 跳应用内搜索） */
export default function RecognizeModal({ open, onClose }) {
  const navigate = useNavigate();
  const [phase, setPhase] = React.useState('idle'); // idle | recording | processing | done | empty | error
  const [countdown, setCountdown] = React.useState(RECORD_SECONDS);
  const [result, setResult] = React.useState(null);
  const [error, setError] = React.useState('');
  const [previewPlaying, setPreviewPlaying] = React.useState(false);

  const recorderRef = React.useRef(null);
  const timerRef = React.useRef(null);
  const previewRef = React.useRef(null);

  const token = apiProvider.loadConfig().auddToken || '';

  const cleanup = React.useCallback(() => {
    clearInterval(timerRef.current);
    recorderRef.current?.stop();
    recorderRef.current = null;
    if (previewRef.current) {
      previewRef.current.pause();
      previewRef.current = null;
    }
    setPreviewPlaying(false);
  }, []);

  // 关闭弹窗时终止录音/试听
  React.useEffect(() => {
    if (!open) {
      cleanup();
      setPhase('idle');
      setResult(null);
      setError('');
    }
  }, [open, cleanup]);

  React.useEffect(() => cleanup, [cleanup]);

  async function begin() {
    setError('');
    setResult(null);
    try {
      const recorder = await startRecording();
      recorderRef.current = recorder;
      setPhase('recording');
      setCountdown(RECORD_SECONDS);

      timerRef.current = setInterval(() => {
        setCountdown((sec) => {
          if (sec <= 1) {
            clearInterval(timerRef.current);
            finish(recorder);
            return 0;
          }
          return sec - 1;
        });
      }, 1000);
    } catch (e) {
      setPhase('error');
      setError('无法访问麦克风，请在系统设置里允许本应用使用麦克风。');
    }
  }

  async function finish(recorder) {
    recorder.stop();
    recorderRef.current = null;
    setPhase('processing');
    try {
      const blob = await recorder.blob;
      const hit = await recognize(blob, token);
      if (hit) {
        setResult(hit);
        setPhase('done');
      } else {
        setPhase('empty');
      }
    } catch (e) {
      setPhase('error');
      setError(e.message || '识别失败，请稍后再试。');
    }
  }

  function stopEarly() {
    clearInterval(timerRef.current);
    const recorder = recorderRef.current;
    if (recorder) finish(recorder);
  }

  function togglePreview() {
    if (!result?.previewUrl) return;
    if (previewPlaying) {
      previewRef.current?.pause();
      setPreviewPlaying(false);
      return;
    }
    if (!previewRef.current) {
      previewRef.current = new Audio(result.previewUrl);
      previewRef.current.onended = () => setPreviewPlaying(false);
    }
    previewRef.current.play().then(() => setPreviewPlaying(true)).catch(() => {});
  }

  function searchInApp() {
    onClose();
    navigate(`/search?q=${encodeURIComponent(`${result.title} ${result.artist}`)}`);
  }

  if (!open) return null;

  return (
    <div className="gm-modal-mask" onClick={onClose}>
      <div className="gm-modal recognize-modal" onClick={(event) => event.stopPropagation()}>
        <h2>听歌识曲</h2>

        {!token && (
          <div className="recognize-body">
            <p className="modal-hint">
              识别服务由 AudD 提供，默认读取 .env 的 VITE_AUDD_TOKEN
              （<a href="https://audd.io" target="_blank" rel="noreferrer">audd.io</a> 免费注册获取）。
            </p>
            <div className="modal-actions">
              <button className="gm-pill primary" onClick={onClose}>知道了</button>
            </div>
          </div>
        )}

        {token && phase === 'idle' && (
          <div className="recognize-body">
            <p className="modal-hint">让周围的音乐响起来，点击开始后录制 {RECORD_SECONDS} 秒进行识别。</p>
            <button className="recognize-mic" onClick={begin}><MicIcon /></button>
            <p className="recognize-tip">点击开始识别</p>
          </div>
        )}

        {token && phase === 'recording' && (
          <div className="recognize-body">
            <button className="recognize-mic listening" onClick={stopEarly}><MicIcon listening /></button>
            <p className="recognize-tip">正在聆听… {countdown}s（点麦克风提前结束）</p>
          </div>
        )}

        {token && phase === 'processing' && (
          <div className="recognize-body">
            <button className="recognize-mic listening" disabled><MicIcon listening /></button>
            <p className="recognize-tip">正在识别…</p>
          </div>
        )}

        {token && phase === 'done' && result && (
          <div className="recognize-body">
            <div className="recognize-result">
              {result.artwork
                ? <img src={result.artwork} alt="" draggable={false} />
                : <div className="recognize-noart">♪</div>}
              <div className="recognize-meta">
                <strong>{result.title}</strong>
                <span>{result.artist}</span>
                <small>
                  {result.album}
                  {result.releaseDate && ` · ${result.releaseDate.slice(0, 4)}`}
                  {result.timecode && ` · 匹配位置 ${result.timecode}`}
                </small>
              </div>
            </div>
            <div className="modal-actions recognize-actions">
              {result.previewUrl && (
                <button className="gm-pill" onClick={togglePreview}>
                  {previewPlaying ? 'Ⅱ 暂停试听' : '▶ 试听片段'}
                </button>
              )}
              <button className="gm-pill primary" onClick={searchInApp}>在曲库中搜索</button>
              <button className="gm-pill" onClick={begin}>再识别一次</button>
            </div>
          </div>
        )}

        {token && phase === 'empty' && (
          <div className="recognize-body">
            <p className="modal-hint">没有识别出来。把音量调大一点、离声源近一些再试试。</p>
            <div className="modal-actions">
              <button className="gm-pill primary" onClick={begin}>再试一次</button>
            </div>
          </div>
        )}

        {token && phase === 'error' && (
          <div className="recognize-body">
            <p className="modal-hint recognize-error">{error}</p>
            <div className="modal-actions">
              <button className="gm-pill primary" onClick={begin}>重试</button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
