import { fixedSongs, fixedVideos, videoAlbums } from './fixedMedia.js';

/* Cookie Music — 本地推荐曲库
   歌手 / 专辑 / 曲目均为真实热门华语作品（演示用，在线播放请走搜索 API）。 */

const album = (id, title, artist, year, c1, c2, tracks) => ({
  id, title, artist, year, colors: [c1, c2], seed: title, tracks,
});
const T = (n, title, dur, explicit) => ({ n, title, dur, explicit: !!explicit });
const releaseTrack = (n, title, artist, dur, region) => ({ n, title, artist, dur, region });

export const albums = [
  album('music-master-fixed', 'Music-master 固定资源', 'Music-master', 2026, '#0A84FF', '#FF375F',
    fixedSongs.map((song, index) => ({
      n: index + 1,
      title: song.title,
      artist: song.artist,
      dur: song.dur,
      url: song.url,
      id: song.id,
      sourcePath: song.sourcePath,
      format: song.format,
      size: song.size,
      playable: song.playable,
    }))),
  album('ye-hui-mei', '叶惠美', '周杰伦', 2003, '#FA2D48', '#FB5C74', [
    T(1, '以父之名', '5:42'), T(2, '懦夫', '3:37'), T(3, '晴天', '4:29'),
    T(4, '三年二班', '4:30'), T(5, '东风破', '5:15'), T(6, '你听得到', '3:49'),
    T(7, '同一种调调', '4:28'), T(8, '她的睫毛', '3:51'), T(9, '爱情悬崖', '4:21'),
    T(10, '梯田', '3:17'), T(11, '双刀', '4:51'),
  ]),
  album('fantasy', '范特西', '周杰伦', 2001, '#7B2FF7', '#F107A3', [
    T(1, '爱在西元前', '3:54'), T(2, '简单爱', '4:30'), T(3, '开不了口', '4:45'),
    T(4, '上海一九四三', '3:14'), T(5, '双截棍', '3:21'), T(6, '安静', '5:34'),
  ]),
  album('second-heaven', '第二天堂', '林俊杰', 2004, '#0A84FF', '#30D6E8', [
    T(1, '第二天堂', '4:26'), T(2, '子弹列车', '3:24'), T(3, '豆浆油条', '4:14'),
    T(4, '江南', '4:25'), T(5, '害怕', '4:40'),
  ]),
  album('jj-she', '她说', '林俊杰', 2010, '#FF8A5B', '#FF2D55', [
    T(1, '她说', '5:20'), T(2, '心酸', '4:11'), T(3, '保护色', '4:28'),
    T(4, '你要的不是我', '4:02'), T(5, '只对你说', '4:15'),
  ]),
  album('new-heartbeat', '新的心跳', 'G.E.M.邓紫棋', 2015, '#30D158', '#0A84FF', [
    T(1, '多远都要在一起', '3:36'), T(2, '新的心跳', '3:58'), T(3, '来自天堂的魔鬼', '4:06'),
    T(4, '再见', '3:26'), T(5, '瞬间', '3:48'),
  ]),
  album('gentleman', '绅士', '薛之谦', 2015, '#5E5CE6', '#BF5AF2', [
    T(1, '演员', '4:21'), T(2, '绅士', '4:50'), T(3, '你还要我怎样', '5:08'),
    T(4, '其实', '4:02'), T(5, '一半', '4:36'),
  ]),
  album('recognize', '认了吧', '陈奕迅', 2007, '#FF375F', '#FF8A5B', [
    T(1, '爱情转移', '4:21'), T(2, '富士山下', '4:20'), T(3, '淘汰', '4:44'),
    T(4, '心的距离', '4:12'), T(5, '白玫瑰', '4:01'),
  ]),
  album('model', '模特', '李荣浩', 2013, '#34C7B5', '#0A84FF', [
    T(1, '模特', '4:48'), T(2, '李白', '4:32'), T(3, '喜剧之王', '4:01'),
    T(4, '两个人', '4:20'), T(5, '拜拜', '4:08'),
  ]),
  album('qi-li-xiang', '七里香', '周杰伦', 2004, '#30D158', '#34C7B5', [
    T(1, '我的地盘', '4:01'), T(2, '七里香', '4:59'), T(3, '借口', '4:56'),
    T(4, '外婆', '4:05'), T(5, '搁浅', '4:00'), T(6, '乱舞春秋', '4:37'),
    T(7, '园游会', '4:24'), T(8, '止战之殇', '4:34'),
  ]),
  album('november-chopin', '十一月的萧邦', '周杰伦', 2005, '#5E5CE6', '#0A84FF', [
    T(1, '夜曲', '3:46'), T(2, '蓝色风暴', '4:44'), T(3, '发如雪', '4:59'),
    T(4, '黑色毛衣', '4:14'), T(5, '枫', '4:36'), T(6, '珊瑚海', '4:19'),
    T(7, '麦芽糖', '4:16'), T(8, '一路向北', '4:55'),
  ]),
  album('city-zoo', '摩天动物园', 'G.E.M.邓紫棋', 2019, '#FF8A5B', '#FA2D48', [
    T(1, '摩天动物园', '3:34'), T(2, '差不多姑娘', '3:24'), T(3, '句号', '4:13'),
    T(4, '很久以后', '4:15'), T(5, '岩石里的花', '4:26'),
  ]),
  album('beginner', '初学者', '薛之谦', 2016, '#0A84FF', '#7B2FF7', [
    T(1, '初学者', '4:41'), T(2, '刚刚好', '4:38'), T(3, '我好像在哪见过你', '4:33'),
    T(4, '下雨了', '4:37'), T(5, '花儿和少年', '4:28'),
  ]),
  album('u87', 'U87', '陈奕迅', 2005, '#BF5AF2', '#FF375F', [
    T(1, '浮夸', '4:40'), T(2, '葡萄成熟时', '4:23'), T(3, '夕阳无限好', '4:31'),
    T(4, '阿牛', '3:58'), T(5, '大个女', '3:35'),
  ]),
  album('an-ideal', '有理想', '李荣浩', 2016, '#FF2D55', '#FF8A5B', [
    T(1, '有理想', '4:35'), T(2, '不将就', '5:00'), T(3, '野生动物', '4:11'),
    T(4, '成长之重量', '4:20'),
  ]),
  album('history-of-tomorrow', '自传', '五月天', 2016, '#0A84FF', '#30D158', [
    T(1, '如果我们不曾相遇', '4:07'), T(2, '顽固', '4:38'), T(3, '任意门', '4:48'),
    T(4, '派对动物', '3:53'), T(5, '后来的我们', '5:04'), T(6, '转眼', '5:31'),
  ]),
  album('against-the-light', '逆光', '孙燕姿', 2007, '#F107A3', '#FF8A5B', [
    T(1, '逆光', '4:11'), T(2, '我怀念的', '4:44'), T(3, '咕叽咕叽', '3:24'),
    T(4, '漩涡', '4:02'), T(5, '关于', '3:45'),
  ]),
  album('heroes-of-earth', '盖世英雄', '王力宏', 2005, '#FA2D48', '#7B2FF7', [
    T(1, '盖世英雄', '3:53'), T(2, '大城小爱', '4:11'), T(3, '花田错', '3:47'),
    T(4, 'Kiss Goodbye', '4:47'), T(5, '在梅边', '5:04'),
  ]),
  album('goodbye-kiss', '吻别', '张学友', 1993, '#34C7B5', '#5E5CE6', [
    T(1, '吻别', '4:41'), T(2, '一路上有你', '4:20'), T(3, '情网', '4:12'),
    T(4, '秋意浓', '4:44'), T(5, '明日世界终结时', '4:14'),
  ]),
  album('day-by-day', '日常', '田馥甄', 2016, '#30D6E8', '#0A84FF', [
    T(1, '小幸运', '4:25'), T(2, '独善其身', '4:05'), T(3, '人间烟火', '4:32'),
    T(4, '什么，哪里', '3:56'), T(5, '余波荡漾', '4:29'),
  ]),
  album('tai-ping-sheng-shi', '太平盛世', '陶喆', 2005, '#FF8A5B', '#F107A3', [
    T(1, '就是爱你', '4:31'), T(2, 'Susan说', '4:24'), T(3, '爱我还是他', '4:23'),
    T(4, '孙子兵法', '3:58'),
  ]),
];

export const playlists = [
  { id: 'music-master-fixed', title: '固定资源', subtitle: 'Music-master 本地可播放歌曲', seed: 'Music-master 固定资源', colors: ['#0A84FF', '#FF375F'] },
  { id: 'new-mix', title: '华语热歌', subtitle: '周杰伦、林俊杰、邓紫棋', seed: '华语热歌', colors: ['#FA2D48', '#FB5C74'] },
  { id: 'chill', title: '轻松听', subtitle: '陈奕迅、李荣浩 等', seed: '轻松听', colors: ['#34C7B5', '#0A84FF'] },
  { id: 'focus', title: '专注时光', subtitle: '节奏舒缓 · 适合工作', seed: '专注时光', colors: ['#5E5CE6', '#BF5AF2'] },
  { id: 'heavy', title: '循环热单', subtitle: '本周最常听', seed: '循环热单', colors: ['#FF8A5B', '#FF2D55'] },
  { id: 'late', title: '深夜电台', subtitle: '薛之谦、陈奕迅精选', seed: '深夜电台', colors: ['#7B2FF7', '#F107A3'] },
];

/* alias：歌手照片检索用的国际通用名（Deezer 等海外源对中文名匹配不稳） */
export const artists = [
  { id: 'jay', name: '周杰伦', seed: '周杰伦', alias: 'Jay Chou' },
  { id: 'jj', name: '林俊杰', seed: '林俊杰', alias: 'JJ Lin' },
  { id: 'gem', name: 'G.E.M.邓紫棋', seed: 'G.E.M.邓紫棋', alias: 'G.E.M.' },
  { id: 'joker', name: '薛之谦', seed: '薛之谦', alias: 'Joker Xue' },
  { id: 'eason', name: '陈奕迅', seed: '陈奕迅', alias: 'Eason Chan' },
  { id: 'ronghao', name: '李荣浩', seed: '李荣浩', alias: 'Ronghao Li' },
  { id: 'mayday', name: '五月天', seed: '五月天', alias: 'Mayday' },
  { id: 'yanzi', name: '孙燕姿', seed: '孙燕姿', alias: 'Stefanie Sun' },
  { id: 'leehom', name: '王力宏', seed: '王力宏', alias: 'Leehom Wang' },
  { id: 'jacky', name: '张学友', seed: '张学友', alias: 'Jacky Cheung' },
  { id: 'hebe', name: '田馥甄', seed: '田馥甄', alias: 'Hebe Tien' },
  { id: 'tao', name: '陶喆', seed: '陶喆', alias: 'David Tao' },
];

export const banners = [
  { id: 'b1', eyebrow: '每日推荐', title: '华语热歌精选', subtitle: '根据你的口味生成', colors: ['#FA2D48', '#7B2FF7'], playlistId: 'new-mix' },
  { id: 'b2', eyebrow: '经典专辑', title: '叶惠美', subtitle: '周杰伦 · 晴天 / 东风破', colors: ['#0A84FF', '#30D6E8'], albumId: 'ye-hui-mei' },
  { id: 'b3', eyebrow: '深夜电台', title: '深夜电台', subtitle: '薛之谦、陈奕迅精选', colors: ['#F107A3', '#5E5CE6'], playlistId: 'late' },
];

/** 搜索栏 / 搜索页展示的热门搜索词（真实华语热词） */
export const HOT_SEARCHES = [
  '周杰伦', '晴天', '林俊杰', '江南', '邓紫棋', '薛之谦',
  '演员', '陈奕迅', '以父之名', '李荣浩', '五月天', '孙燕姿',
];

// ---------- 歌词与工具 ----------

const LYRIC_POOL = [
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

/** 为一首歌生成确定性的歌词块：约 16 行，均匀分布在时长内 */
export function lyricsFor(seed, durSec) {
  const lines = [];
  let h = hash(seed || 'song');
  const count = 16;
  const intro = Math.min(8, durSec * 0.06);
  const span = durSec - intro - durSec * 0.08;
  const used = new Set();
  for (let i = 0; i < count; i++) {
    h = (Math.imul(h, 48271) + 11) >>> 0;
    let idx = h % LYRIC_POOL.length;
    let guard = 0;
    while (used.has(idx) && guard < LYRIC_POOL.length) { idx = (idx + 1) % LYRIC_POOL.length; guard++; }
    used.add(idx);
    const t = intro + (span * i) / (count - 1);
    lines.push({ t, text: LYRIC_POOL[idx] });
  }
  return lines;
}

export function durToSec(d) {
  const [m, s] = String(d).split(':').map(Number);
  return (m || 0) * 60 + (s || 0);
}

export function clockFmt(t) {
  if (!isFinite(t) || t < 0) t = 0;
  const m = Math.floor(t / 60);
  const s = Math.floor(t % 60);
  return `${m}:${String(s).padStart(2, '0')}`;
}

/** 列表用时长文案：未知时长（API 结果播放前）显示 --:-- 而不是 0:00 */
export function displayDur(d) {
  return !d || d === '0:00' ? '--:--' : d;
}

// ---------- 派生目录：扁平歌曲列表、歌单内容、排行榜 ----------

export const allSongs = [];
albums.forEach((a) => a.tracks.forEach((t) => allSongs.push(makeItem(a, t))));

/** 统一的队列条目结构 { album, track } */
export function makeItem(albumData, track) {
  return {
    album: albumData,
    track: { ...track, id: track.id || `${albumData.id}-${track.n}`, artist: track.artist || albumData.artist },
  };
}

export const newReleaseAlbums = [
  album('fresh-cn-pop', '华语新歌首发', '国内新声', 2026, '#FA2D48', '#FF8A5B', [
    releaseTrack(1, '若月亮没来', '王宇宙Leto / 乔浚丞', '3:19', '华语'),
    releaseTrack(2, '跳楼机', 'LBI利比', '3:23', '华语'),
    releaseTrack(3, '命运', '汪苏泷', '4:09', '华语'),
    releaseTrack(4, '总会有人', '承桓', '3:36', '华语'),
    releaseTrack(5, '身骑白马', '徐佳莹', '5:13', '华语'),
  ]),
  album('fresh-global-pop', '海外新歌首发', 'Global Hits', 2026, '#0A84FF', '#30D6E8', [
    releaseTrack(1, 'APT.', 'ROSÉ / Bruno Mars', '2:49', '海外'),
    releaseTrack(2, 'Die With A Smile', 'Lady Gaga / Bruno Mars', '4:11', '海外'),
    releaseTrack(3, 'Espresso', 'Sabrina Carpenter', '2:55', '海外'),
    releaseTrack(4, 'BIRDS OF A FEATHER', 'Billie Eilish', '3:30', '海外'),
    releaseTrack(5, 'Fortnight', 'Taylor Swift / Post Malone', '3:49', '海外'),
  ]),
];

export const newReleaseSongs = newReleaseAlbums.flatMap((releaseAlbum) =>
  releaseAlbum.tracks.map((track) => makeItem(releaseAlbum, track)));

playlists.forEach((p, pi) => {
  if (p.id === 'music-master-fixed') {
    const fixedAlbum = albums.find((a) => a.id === 'music-master-fixed');
    p.songs = fixedAlbum ? fixedAlbum.tracks.map((track) => makeItem(fixedAlbum, track)) : [];
    p.minutes = Math.round(p.songs.reduce((s, x) => s + durToSec(x.track.dur), 0) / 60);
    return;
  }
  let h = hash(p.id);
  const n = 10 + (h % 5);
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

artists.forEach((ar) => {
  ar.albums = albums.filter((a) => a.artist === ar.name);
  if (!ar.albums.length) ar.albums = [albums[hash(ar.id) % albums.length]];
  ar.colors = ar.albums[0].colors;
});

function rankOf(id, title, subtitle, colors, offset, size) {
  let h = hash(id);
  const picks = [];
  const seen = new Set();
  for (let i = 0; i < size; i++) {
    h = (Math.imul(h, 48271) + offset) >>> 0;
    let idx = h % allSongs.length;
    let guard = 0;
    while (seen.has(idx) && guard < allSongs.length) { idx = (idx + 1) % allSongs.length; guard++; }
    seen.add(idx);
    picks.push(allSongs[idx]);
  }
  return { id, title, subtitle, colors, songs: picks };
}

export const ranks = [
  rankOf('hot', '热歌榜', '全站最热 20 首', ['#FA2D48', '#FF8A5B'], 13, 20),
  rankOf('new', '新歌榜', '最新上架单曲', ['#0A84FF', '#30D6E8'], 29, 20),
  rankOf('soar', '飙升榜', '播放量飙升最快', ['#7B2FF7', '#F107A3'], 41, 15),
  rankOf('night', '深夜榜', '凌晨最多人在听', ['#5E5CE6', '#BF5AF2'], 53, 15),
];

// 电台：每个台是一条无尽队列（确定性打乱全曲库）
export const stations = [
  { id: 'pulse', title: 'Cookie Pulse', subtitle: '当下最热的歌，一直放', colors: ['#FA2D48', '#FF8A5B'], seed: 'Pulse' },
  { id: 'discovery', title: '发现电台', subtitle: '为你挖掘没听过的新歌', colors: ['#0A84FF', '#30D6E8'], seed: 'Discovery' },
  { id: 'classics', title: '现代经典', subtitle: '定义过去十年的唱片', colors: ['#5E5CE6', '#BF5AF2'], seed: 'Classics' },
  { id: 'night-radio', title: '深夜电台', subtitle: '凌晨两点的城市声音', colors: ['#7B2FF7', '#F107A3'], seed: 'Night' },
];

stations.forEach((station, si) => {
  let h = hash(station.id);
  const picks = [];
  const seen = new Set();
  for (let i = 0; i < allSongs.length; i++) {
    h = (Math.imul(h, 48271) + 17 + si) >>> 0;
    let idx = h % allSongs.length;
    let guard = 0;
    while (seen.has(idx) && guard < allSongs.length) { idx = (idx + 1) % allSongs.length; guard++; }
    seen.add(idx);
    picks.push(allSongs[idx]);
  }
  station.songs = picks;
});

export const albumById = {};
albums.forEach((a) => { albumById[a.id] = a; });

export const playlistById = {};
playlists.forEach((p) => { playlistById[p.id] = p; });

export const rankById = {};
ranks.forEach((r) => { rankById[r.id] = r; });

export const videos = fixedVideos;
export { videoAlbums };
