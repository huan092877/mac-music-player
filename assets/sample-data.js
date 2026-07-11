/* GuoMusic — sample catalog for UI kits. Plain JS, attaches to window.GM_DATA.
   All names, artists and artwork colors are original placeholder content. */
(function () {
  const album = (id, title, artist, year, c1, c2, tracks) => ({
    id, title, artist, year, colors: [c1, c2], seed: title, tracks,
  });
  const T = (n, title, dur, explicit) => ({ n, title, dur, explicit: !!explicit });

  const albums = [
    album('neon-tide', 'Neon Tide', 'Aria Wave', 2025, '#FA2D48', '#FB5C74', [
      T(1, 'Neon Tide', '3:42', true), T(2, 'Glass City', '4:08'), T(3, 'Afterimage', '3:21'),
      T(4, 'Slow Signal', '5:02'), T(5, 'Lantern', '3:55'), T(6, 'Undertow', '4:33', true),
      T(7, 'Paper Moon', '3:12'), T(8, 'Coastline', '4:47'), T(9, 'Static Bloom', '3:30'),
      T(10, 'Tide (Reprise)', '2:18'),
    ]),
    album('midnight-drive', 'Midnight Drive', 'Mona Vale', 2024, '#7B2FF7', '#F107A3', [
      T(1, 'Headlights', '3:58'), T(2, 'Overpass', '4:12', true), T(3, 'Cassette', '3:05'),
      T(4, 'Two Lanes', '4:40'), T(5, 'Rear View', '3:48'), T(6, 'Exit 9', '3:33'),
    ]),
    album('glass-city', 'Glass City', 'Kestrel', 2025, '#0A84FF', '#30D6E8', [
      T(1, 'Skyline', '3:20'), T(2, 'Reflections', '4:01'), T(3, 'Atrium', '3:44'),
      T(4, 'Elevator', '2:58'), T(5, 'Penthouse', '4:25', true),
    ]),
    album('paper-skylines', 'Paper Skylines', 'Lin Yuan', 2023, '#FF8A5B', '#FF2D55', [
      T(1, 'Fold', '3:11'), T(2, 'Origami', '3:52'), T(3, 'Kite', '4:18'), T(4, 'Crease', '3:07'),
    ]),
    album('afterglow', 'Afterglow', 'Reverie Club', 2024, '#30D158', '#0A84FF', [
      T(1, 'Sunrise Theory', '4:30'), T(2, 'Warm Front', '3:39'), T(3, 'Golden Hour', '4:05'),
    ]),
    album('low-orbit', 'Low Orbit', 'Halcyon', 2025, '#5E5CE6', '#BF5AF2', [
      T(1, 'Liftoff', '3:25'), T(2, 'Apogee', '4:55', true), T(3, 'Re-entry', '3:48'),
    ]),
    album('velvet-static', 'Velvet Static', 'The Hours Between', 2022, '#FF375F', '#FF8A5B', [
      T(1, 'Velvet', '3:33'), T(2, 'Hum', '4:12'), T(3, 'Soft Noise', '3:58'),
    ]),
    album('coastline', 'Coastline', 'Súwa', 2024, '#34C7B5', '#0A84FF', [
      T(1, 'Driftwood', '3:44'), T(2, 'Salt', '4:01'), T(3, 'Low Tide', '3:22'),
    ]),
  ];

  const playlists = [
    { id: 'new-mix', title: 'New Music Mix', subtitle: 'Updated Friday', seed: 'New Music Mix', colors: ['#FA2D48', '#FB5C74'] },
    { id: 'chill', title: 'Chill Mix', subtitle: 'Aria Wave, Kestrel & more', seed: 'Chill Mix', colors: ['#34C7B5', '#0A84FF'] },
    { id: 'focus', title: 'Focus Flow', subtitle: 'Instrumental, low-key', seed: 'Focus Flow', colors: ['#5E5CE6', '#BF5AF2'] },
    { id: 'heavy', title: 'Heavy Rotation', subtitle: 'On repeat this week', seed: 'Heavy Rotation', colors: ['#FF8A5B', '#FF2D55'] },
    { id: 'late', title: 'Late Night FM', subtitle: 'After-hours selects', seed: 'Late Night FM', colors: ['#7B2FF7', '#F107A3'] },
  ];

  const artists = [
    { id: 'aria', name: 'Aria Wave', seed: 'Aria Wave' },
    { id: 'kestrel', name: 'Kestrel', seed: 'Kestrel' },
    { id: 'mona', name: 'Mona Vale', seed: 'Mona Vale' },
    { id: 'lin', name: 'Lin Yuan', seed: 'Lin Yuan' },
    { id: 'halcyon', name: 'Halcyon', seed: 'Halcyon' },
  ];

  const stations = [
    { id: 'pulse', title: 'GuoMusic Pulse', subtitle: 'The biggest songs right now', seed: 'Pulse', colors: ['#FA2D48', '#FF8A5B'] },
    { id: 'discovery', title: 'Discovery Radio', subtitle: 'New artists, picked for you', seed: 'Discovery', colors: ['#0A84FF', '#30D6E8'] },
    { id: 'classics', title: 'Modern Classics', subtitle: 'The records that defined a decade', seed: 'Classics', colors: ['#5E5CE6', '#BF5AF2'] },
  ];

  const byId = {};
  albums.forEach((a) => { byId[a.id] = a; });

  window.GM_DATA = { albums, playlists, artists, stations, byId };
})();
