/* Cookie Music — 听歌识曲（AudD API）
 * 用麦克风录一小段声音，POST 到 api.audd.io 识别，返回歌名/歌手/封面等。 */

/** 开始录音；返回 { stop, blob }：stop() 结束录音，blob 是最终音频 Promise */
export async function startRecording() {
  const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
  const recorder = new MediaRecorder(stream, { mimeType: 'audio/webm' });
  const chunks = [];
  recorder.ondataavailable = (event) => { if (event.data.size) chunks.push(event.data); };
  const blob = new Promise((resolve) => {
    recorder.onstop = () => {
      stream.getTracks().forEach((track) => track.stop());
      resolve(new Blob(chunks, { type: 'audio/webm' }));
    };
  });
  recorder.start();
  return { stop: () => { if (recorder.state !== 'inactive') recorder.stop(); }, blob };
}

/** 上传音频到 AudD 识别。识别不到返回 null，出错抛异常。 */
export async function recognize(audioBlob, apiToken) {
  const form = new FormData();
  form.append('api_token', apiToken);
  form.append('file', audioBlob, 'sample.webm');
  form.append('return', 'apple_music,spotify');

  const response = await fetch('https://api.audd.io/', { method: 'POST', body: form });
  const payload = await response.json();

  if (payload.status !== 'success') {
    throw new Error(payload.error?.error_message || 'AudD 识别请求失败');
  }
  const result = payload.result;
  if (!result) return null;

  const appleArt = result.apple_music?.artwork?.url
    ?.replace('{w}', '600').replace('{h}', '600');
  const spotifyArt = result.spotify?.album?.images?.[0]?.url;

  return {
    title: result.title,
    artist: result.artist,
    album: result.album || result.apple_music?.albumName || '',
    releaseDate: result.release_date || '',
    timecode: result.timecode || '',
    artwork: appleArt || spotifyArt || '',
    previewUrl: result.apple_music?.previews?.[0]?.url || '',
    songLink: result.song_link || '',
  };
}
