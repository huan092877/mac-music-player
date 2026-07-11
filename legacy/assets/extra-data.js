/* GuoMusic macOS player — extra placeholder content layered on GM_DATA.
   Original lyric lines + per-track lyric assignment + helpers. Attaches to window.GM_EXTRA. */
(function () {
  // A pool of original, evocative placeholder lyric lines (no real songs).
  const POOL = [
    'City lights bleed into the rain',
    'I keep your name beneath my tongue',
    'We drove until the morning came',
    'Every signal turning blue',
    'Hold the quiet like a flame',
    'Paper moons above the avenue',
    'Nothing here but echoes now',
    'Counting streetlights, one by one',
    'Tell me where the silence goes',
    'A coastline folding into foam',
    'Static humming through the wire',
    'We were younger than the dark',
    'Lanterns drifting out to sea',
    'Half a heartbeat, half a song',
    'The neon writes our names in tide',
    'Slow down, let the city sleep',
    'I found you in the afterglow',
    'Glass towers catching all the sun',
    'Every ending sounds the same',
    'Carry me to lower ground',
    'Velvet hush before the noise',
    'Headlights painting yellow lines',
    'We are only passing through',
    'Hold the chorus, let it break',
    'Somewhere distant, someone sings',
    'The undertow remembers you',
    'Light enough to disappear',
    'Reflections fold and come undone',
    'Keep the embers, lose the smoke',
    'Drift into the open blue',
  ];

  function hash(s) {
    let h = 2166136261 >>> 0;
    for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); }
    return h >>> 0;
  }

  // Deterministic lyric block for a track: ~16 lines, evenly spread across duration.
  function lyricsFor(seed, durSec) {
    const lines = [];
    let h = hash(seed || 'song');
    const count = 16;
    const intro = Math.min(8, durSec * 0.06);
    const span = durSec - intro - durSec * 0.08;
    const used = new Set();
    for (let i = 0; i < count; i++) {
      h = (Math.imul(h, 48271) + 11) >>> 0;
      let idx = h % POOL.length;
      let guard = 0;
      while (used.has(idx) && guard < POOL.length) { idx = (idx + 1) % POOL.length; guard++; }
      used.add(idx);
      const t = intro + (span * i) / (count - 1);
      lines.push({ t, text: POOL[idx] });
    }
    return lines;
  }

  function durToSec(d) { const [m, s] = String(d).split(':').map(Number); return (m || 0) * 60 + (s || 0); }
  function clockFmt(t) {
    if (!isFinite(t) || t < 0) t = 0;
    const m = Math.floor(t / 60); const s = Math.floor(t % 60);
    return `${m}:${String(s).padStart(2, '0')}`;
  }

  // ---- Derived catalog: flat song list, playlist contents, artist albums ----
  const D = window.GM_DATA;
  const allSongs = [];
  D.albums.forEach((a) => a.tracks.forEach((t) => allSongs.push({ album: a, track: t })));

  // Give each playlist a concrete, deterministic tracklist drawn across albums.
  D.playlists.forEach((p, pi) => {
    let h = hash(p.id);
    const n = 10 + (h % 5); // 10..14
    const picks = [];
    const seen = new Set();
    for (let i = 0; i < n; i++) {
      h = (Math.imul(h, 48271) + 7 + pi) >>> 0;
      let idx = h % allSongs.length;
      let guard = 0;
      while (seen.has(idx) && guard < allSongs.length) { idx = (idx + 1) % allSongs.length; guard++; }
      seen.add(idx);
      picks.push(allSongs[idx]);
    }
    p.songs = picks;
    p.minutes = Math.round(picks.reduce((s, x) => s + durToSec(x.track.dur), 0) / 60);
  });

  // Attach each artist's albums (match by name).
  D.artists.forEach((ar) => {
    ar.albums = D.albums.filter((a) => a.artist === ar.name);
    if (!ar.albums.length) ar.albums = [D.albums[hash(ar.id) % D.albums.length]];
    ar.colors = ar.albums[0].colors;
  });

  window.GM_EXTRA = { lyricsFor, durToSec, clockFmt, allSongs };
})();
