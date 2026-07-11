/* @ds-bundle: {"format":3,"namespace":"GuoMusicDesignSystem_7480e3","components":[{"name":"Avatar","sourcePath":"components/core/Avatar.jsx"},{"name":"Badge","sourcePath":"components/core/Badge.jsx"},{"name":"Button","sourcePath":"components/core/Button.jsx"},{"name":"Icon","sourcePath":"components/core/Icon.jsx"},{"name":"IconButton","sourcePath":"components/core/IconButton.jsx"},{"name":"SegmentedControl","sourcePath":"components/core/SegmentedControl.jsx"},{"name":"Slider","sourcePath":"components/core/Slider.jsx"},{"name":"Switch","sourcePath":"components/core/Switch.jsx"},{"name":"AlbumCard","sourcePath":"components/music/AlbumCard.jsx"},{"name":"Cover","sourcePath":"components/music/Cover.jsx"},{"name":"MiniPlayer","sourcePath":"components/music/MiniPlayer.jsx"},{"name":"PlaybackControls","sourcePath":"components/music/PlaybackControls.jsx"},{"name":"ShelfHeader","sourcePath":"components/music/ShelfHeader.jsx"},{"name":"TabBar","sourcePath":"components/music/TabBar.jsx"},{"name":"TrackRow","sourcePath":"components/music/TrackRow.jsx"}],"sourceHashes":{"assets/sample-data.js":"80e0fadc695b","components/core/Avatar.jsx":"15057c64344e","components/core/Badge.jsx":"ae7cf9a62a01","components/core/Button.jsx":"e1538f3b88cb","components/core/Icon.jsx":"a509281fe30d","components/core/IconButton.jsx":"69216b2376e0","components/core/SegmentedControl.jsx":"9415c07cebaf","components/core/Slider.jsx":"163aeec7d84c","components/core/Switch.jsx":"68697394d6cd","components/music/AlbumCard.jsx":"85b4ff194058","components/music/Cover.jsx":"137067a881c0","components/music/MiniPlayer.jsx":"7971d7de7d4a","components/music/PlaybackControls.jsx":"62dc10a36ca4","components/music/ShelfHeader.jsx":"1cbc07a9a624","components/music/TabBar.jsx":"2878d45da940","components/music/TrackRow.jsx":"289aaceb72e9","ui_kits/desktop/album-view.js":"72c8cd1e9f80","ui_kits/desktop/app.js":"5f8e26a6a1ff","ui_kits/desktop/main-view.js":"52389c86e291","ui_kits/desktop/player-bar.js":"a61b5c774e53","ui_kits/desktop/sidebar.js":"86cdde39e70c","ui_kits/ios/album-screen.js":"87425b007e72","ui_kits/ios/app.js":"bb9629bc7557","ui_kits/ios/browse-screen.js":"795ed5a14ace","ui_kits/ios/helpers.js":"f3f32a904987","ui_kits/ios/library-screen.js":"55be818bf8f0","ui_kits/ios/now-playing.js":"2983ba5f5416","ui_kits/ios/radio-screen.js":"c8844a4640d6","ui_kits/ios/search-screen.js":"5c71b143f78a"},"inlinedExternals":[],"unexposedExports":[]} */

(() => {

const __ds_ns = (window.GuoMusicDesignSystem_7480e3 = window.GuoMusicDesignSystem_7480e3 || {});

const __ds_scope = {};

(__ds_ns.__errors = __ds_ns.__errors || []);

// assets/sample-data.js
try { (() => {
/* GuoMusic — sample catalog for UI kits. Plain JS, attaches to window.GM_DATA.
   All names, artists and artwork colors are original placeholder content. */
(function () {
  const album = (id, title, artist, year, c1, c2, tracks) => ({
    id,
    title,
    artist,
    year,
    colors: [c1, c2],
    seed: title,
    tracks
  });
  const T = (n, title, dur, explicit) => ({
    n,
    title,
    dur,
    explicit: !!explicit
  });
  const albums = [album('neon-tide', 'Neon Tide', 'Aria Wave', 2025, '#FA2D48', '#FB5C74', [T(1, 'Neon Tide', '3:42', true), T(2, 'Glass City', '4:08'), T(3, 'Afterimage', '3:21'), T(4, 'Slow Signal', '5:02'), T(5, 'Lantern', '3:55'), T(6, 'Undertow', '4:33', true), T(7, 'Paper Moon', '3:12'), T(8, 'Coastline', '4:47'), T(9, 'Static Bloom', '3:30'), T(10, 'Tide (Reprise)', '2:18')]), album('midnight-drive', 'Midnight Drive', 'Mona Vale', 2024, '#7B2FF7', '#F107A3', [T(1, 'Headlights', '3:58'), T(2, 'Overpass', '4:12', true), T(3, 'Cassette', '3:05'), T(4, 'Two Lanes', '4:40'), T(5, 'Rear View', '3:48'), T(6, 'Exit 9', '3:33')]), album('glass-city', 'Glass City', 'Kestrel', 2025, '#0A84FF', '#30D6E8', [T(1, 'Skyline', '3:20'), T(2, 'Reflections', '4:01'), T(3, 'Atrium', '3:44'), T(4, 'Elevator', '2:58'), T(5, 'Penthouse', '4:25', true)]), album('paper-skylines', 'Paper Skylines', 'Lin Yuan', 2023, '#FF8A5B', '#FF2D55', [T(1, 'Fold', '3:11'), T(2, 'Origami', '3:52'), T(3, 'Kite', '4:18'), T(4, 'Crease', '3:07')]), album('afterglow', 'Afterglow', 'Reverie Club', 2024, '#30D158', '#0A84FF', [T(1, 'Sunrise Theory', '4:30'), T(2, 'Warm Front', '3:39'), T(3, 'Golden Hour', '4:05')]), album('low-orbit', 'Low Orbit', 'Halcyon', 2025, '#5E5CE6', '#BF5AF2', [T(1, 'Liftoff', '3:25'), T(2, 'Apogee', '4:55', true), T(3, 'Re-entry', '3:48')]), album('velvet-static', 'Velvet Static', 'The Hours Between', 2022, '#FF375F', '#FF8A5B', [T(1, 'Velvet', '3:33'), T(2, 'Hum', '4:12'), T(3, 'Soft Noise', '3:58')]), album('coastline', 'Coastline', 'Súwa', 2024, '#34C7B5', '#0A84FF', [T(1, 'Driftwood', '3:44'), T(2, 'Salt', '4:01'), T(3, 'Low Tide', '3:22')])];
  const playlists = [{
    id: 'new-mix',
    title: 'New Music Mix',
    subtitle: 'Updated Friday',
    seed: 'New Music Mix',
    colors: ['#FA2D48', '#FB5C74']
  }, {
    id: 'chill',
    title: 'Chill Mix',
    subtitle: 'Aria Wave, Kestrel & more',
    seed: 'Chill Mix',
    colors: ['#34C7B5', '#0A84FF']
  }, {
    id: 'focus',
    title: 'Focus Flow',
    subtitle: 'Instrumental, low-key',
    seed: 'Focus Flow',
    colors: ['#5E5CE6', '#BF5AF2']
  }, {
    id: 'heavy',
    title: 'Heavy Rotation',
    subtitle: 'On repeat this week',
    seed: 'Heavy Rotation',
    colors: ['#FF8A5B', '#FF2D55']
  }, {
    id: 'late',
    title: 'Late Night FM',
    subtitle: 'After-hours selects',
    seed: 'Late Night FM',
    colors: ['#7B2FF7', '#F107A3']
  }];
  const artists = [{
    id: 'aria',
    name: 'Aria Wave',
    seed: 'Aria Wave'
  }, {
    id: 'kestrel',
    name: 'Kestrel',
    seed: 'Kestrel'
  }, {
    id: 'mona',
    name: 'Mona Vale',
    seed: 'Mona Vale'
  }, {
    id: 'lin',
    name: 'Lin Yuan',
    seed: 'Lin Yuan'
  }, {
    id: 'halcyon',
    name: 'Halcyon',
    seed: 'Halcyon'
  }];
  const stations = [{
    id: 'pulse',
    title: 'GuoMusic Pulse',
    subtitle: 'The biggest songs right now',
    seed: 'Pulse',
    colors: ['#FA2D48', '#FF8A5B']
  }, {
    id: 'discovery',
    title: 'Discovery Radio',
    subtitle: 'New artists, picked for you',
    seed: 'Discovery',
    colors: ['#0A84FF', '#30D6E8']
  }, {
    id: 'classics',
    title: 'Modern Classics',
    subtitle: 'The records that defined a decade',
    seed: 'Classics',
    colors: ['#5E5CE6', '#BF5AF2']
  }];
  const byId = {};
  albums.forEach(a => {
    byId[a.id] = a;
  });
  window.GM_DATA = {
    albums,
    playlists,
    artists,
    stations,
    byId
  };
})();
})(); } catch (e) { __ds_ns.__errors.push({ path: "assets/sample-data.js", error: String((e && e.message) || e) }); }

// components/core/Avatar.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * GuoMusic Avatar — circular artist / user image. Falls back to a
 * gradient monogram when no image is provided.
 */
function Avatar({
  src,
  name = '',
  size = 44,
  ring = false,
  // brand gradient ring (e.g. "now playing" artist)
  style,
  ...rest
}) {
  const initials = name.split(' ').map(p => p[0]).filter(Boolean).slice(0, 2).join('').toUpperCase();
  const inner = /*#__PURE__*/React.createElement("div", {
    style: {
      width: ring ? size - 6 : size,
      height: ring ? size - 6 : size,
      borderRadius: '50%',
      overflow: 'hidden',
      flexShrink: 0,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      background: src ? 'var(--surface-2)' : 'var(--brand-gradient)',
      color: '#fff',
      fontFamily: 'var(--font-sans)',
      fontWeight: 'var(--w-semibold)',
      fontSize: size * 0.38
    }
  }, src ? /*#__PURE__*/React.createElement("img", {
    src: src,
    alt: name,
    style: {
      width: '100%',
      height: '100%',
      objectFit: 'cover'
    }
  }) : /*#__PURE__*/React.createElement("span", null, initials));
  if (!ring) return React.cloneElement(inner, {
    style: {
      ...inner.props.style,
      ...style
    },
    ...rest
  });
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      width: size,
      height: size,
      borderRadius: '50%',
      flexShrink: 0,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      background: 'var(--brand-gradient)',
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: 2,
      borderRadius: '50%',
      background: 'var(--bg)'
    }
  }, inner));
}
Object.assign(__ds_scope, { Avatar });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Avatar.jsx", error: String((e && e.message) || e) }); }

// components/core/Icon.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/* Convert kebab attribute keys to the camelCase React expects (strokeWidth …). */
function camel(attrs) {
  const out = {};
  for (const k in attrs) {
    const ck = k.replace(/-([a-z])/g, (_, c) => c.toUpperCase());
    out[ck] = attrs[k];
  }
  return out;
}
function renderNode(node, key) {
  const [tag, attrs, children] = node;
  return React.createElement(tag, {
    key,
    ...camel(attrs || {})
  }, Array.isArray(children) ? children.map(renderNode) : undefined);
}
function toPascal(name) {
  return String(name).split(/[-_]/).map(s => s.charAt(0).toUpperCase() + s.slice(1)).join('');
}

/**
 * GuoMusic Icon — renders a Lucide glyph as a real React <svg>.
 * Reads icon path data from the global `lucide` UMD object (window.lucide),
 * so glyphs reconcile cleanly across re-renders (play↔pause toggles work).
 * Requires the Lucide UMD script to be loaded on the page.
 */
function Icon({
  name,
  size = 24,
  strokeWidth = 2,
  color = 'currentColor',
  fill = 'none',
  style,
  ...rest
}) {
  const lib = typeof window !== 'undefined' ? window.lucide : null;
  const data = lib ? lib[toPascal(name)] : null;
  return /*#__PURE__*/React.createElement("svg", _extends({
    xmlns: "http://www.w3.org/2000/svg",
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: fill,
    stroke: color,
    strokeWidth: strokeWidth,
    strokeLinecap: "round",
    strokeLinejoin: "round",
    style: {
      display: 'block',
      flexShrink: 0,
      ...style
    },
    "aria-hidden": "true"
  }, rest), Array.isArray(data) ? data.map(renderNode) : null);
}
Object.assign(__ds_scope, { Icon });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Icon.jsx", error: String((e && e.message) || e) }); }

// components/core/Badge.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * GuoMusic Badge — small metadata pill (Lossless, Dolby Atmos, Hi-Res),
 * an "E" explicit marker, or a soft count/label chip.
 */
function Badge({
  children,
  variant = 'neutral',
  // 'neutral' | 'accent' | 'outline' | 'explicit'
  icon,
  style,
  ...rest
}) {
  if (variant === 'explicit') {
    return /*#__PURE__*/React.createElement("span", _extends({
      style: {
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        width: 16,
        height: 16,
        borderRadius: 3,
        fontSize: 11,
        fontWeight: 'var(--w-semibold)',
        background: 'var(--fill-secondary)',
        color: 'var(--text-secondary)',
        ...style
      }
    }, rest), "E");
  }
  const variants = {
    neutral: {
      background: 'var(--fill-tertiary)',
      color: 'var(--text-secondary)'
    },
    accent: {
      background: 'var(--brand-tint)',
      color: 'var(--accent)'
    },
    outline: {
      background: 'transparent',
      color: 'var(--text-secondary)',
      boxShadow: 'inset 0 0 0 1px var(--separator)'
    }
  };
  return /*#__PURE__*/React.createElement("span", _extends({
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 4,
      height: 22,
      padding: '0 9px',
      borderRadius: 'var(--radius-pill)',
      fontFamily: 'var(--font-sans)',
      fontSize: 11,
      fontWeight: 'var(--w-semibold)',
      letterSpacing: '0.02em',
      textTransform: 'uppercase',
      whiteSpace: 'nowrap',
      ...variants[variant],
      ...style
    }
  }, rest), icon && /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: icon,
    size: 12
  }), children);
}
Object.assign(__ds_scope, { Badge });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Badge.jsx", error: String((e && e.message) || e) }); }

// components/core/Button.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * GuoMusic Button — capsule-shaped action button.
 * Icons are rendered as Lucide <i data-lucide> elements; the host page
 * must call lucide.createIcons() after mount.
 */
function Button({
  children,
  variant = 'primary',
  // 'primary' | 'filled' | 'tinted' | 'plain'
  size = 'md',
  // 'sm' | 'md' | 'lg'
  icon,
  // lucide icon name (left)
  iconRight,
  // lucide icon name (right)
  fullWidth = false,
  disabled = false,
  onClick,
  style,
  ...rest
}) {
  const sizes = {
    sm: {
      h: 30,
      px: 14,
      fs: 13,
      gap: 6,
      icon: 15
    },
    md: {
      h: 40,
      px: 20,
      fs: 15,
      gap: 8,
      icon: 18
    },
    lg: {
      h: 50,
      px: 28,
      fs: 17,
      gap: 8,
      icon: 20
    }
  };
  const s = sizes[size] || sizes.md;
  const variants = {
    primary: {
      background: 'var(--accent-gradient)',
      color: 'var(--text-on-accent)',
      boxShadow: '0 6px 20px -8px var(--brand-tint)'
    },
    filled: {
      background: 'var(--fill-secondary)',
      color: 'var(--text-primary)'
    },
    tinted: {
      background: 'var(--brand-tint)',
      color: 'var(--accent)'
    },
    plain: {
      background: 'transparent',
      color: 'var(--accent)'
    }
  };
  return /*#__PURE__*/React.createElement("button", _extends({
    type: "button",
    onClick: onClick,
    disabled: disabled,
    style: {
      display: fullWidth ? 'flex' : 'inline-flex',
      width: fullWidth ? '100%' : undefined,
      alignItems: 'center',
      justifyContent: 'center',
      gap: s.gap,
      height: s.h,
      padding: `0 ${s.px}px`,
      border: 'none',
      borderRadius: 'var(--radius-pill)',
      fontFamily: 'var(--font-sans)',
      fontSize: s.fs,
      fontWeight: 'var(--w-semibold)',
      letterSpacing: '-0.01em',
      lineHeight: 1,
      cursor: disabled ? 'default' : 'pointer',
      opacity: disabled ? 0.4 : 1,
      whiteSpace: 'nowrap',
      transition: 'transform var(--dur-fast) var(--ease-standard), filter var(--dur-fast) var(--ease-standard)',
      ...variants[variant],
      ...style
    },
    onMouseDown: e => {
      if (!disabled) e.currentTarget.style.transform = 'scale(0.96)';
    },
    onMouseUp: e => {
      e.currentTarget.style.transform = 'scale(1)';
    },
    onMouseLeave: e => {
      e.currentTarget.style.transform = 'scale(1)';
    }
  }, rest), icon && /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: icon,
    size: s.icon
  }), children, iconRight && /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: iconRight,
    size: s.icon
  }));
}
Object.assign(__ds_scope, { Button });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Button.jsx", error: String((e && e.message) || e) }); }

// components/core/IconButton.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * GuoMusic IconButton — a single Lucide icon as a tap target.
 * Used for transport controls, more-menus, like/heart, etc.
 * Host page must call lucide.createIcons() after mount.
 */
function IconButton({
  icon,
  size = 'md',
  // 'sm' | 'md' | 'lg' | 'xl'
  variant = 'plain',
  // 'plain' | 'filled' | 'glass' | 'accent'
  active = false,
  fillIcon = false,
  label,
  disabled = false,
  onClick,
  style,
  ...rest
}) {
  const sizes = {
    sm: {
      box: 32,
      icon: 18
    },
    md: {
      box: 40,
      icon: 22
    },
    lg: {
      box: 52,
      icon: 28
    },
    xl: {
      box: 64,
      icon: 34
    }
  };
  const s = sizes[size] || sizes.md;
  const variants = {
    plain: {
      background: 'transparent',
      color: active ? 'var(--accent)' : 'var(--text-primary)'
    },
    filled: {
      background: 'var(--fill-tertiary)',
      color: active ? 'var(--accent)' : 'var(--text-primary)'
    },
    glass: {
      background: 'var(--material-thin)',
      color: 'var(--text-primary)',
      backdropFilter: 'var(--blur-regular)',
      WebkitBackdropFilter: 'var(--blur-regular)'
    },
    accent: {
      background: 'var(--accent-gradient)',
      color: 'var(--text-on-accent)'
    }
  };
  return /*#__PURE__*/React.createElement("button", _extends({
    type: "button",
    "aria-label": label,
    onClick: onClick,
    disabled: disabled,
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      width: s.box,
      height: s.box,
      border: 'none',
      borderRadius: 'var(--radius-pill)',
      cursor: disabled ? 'default' : 'pointer',
      opacity: disabled ? 0.4 : 1,
      transition: 'transform var(--dur-fast) var(--ease-spring), background var(--dur-fast)',
      ...variants[variant],
      ...style
    },
    onMouseDown: e => {
      if (!disabled) e.currentTarget.style.transform = 'scale(0.88)';
    },
    onMouseUp: e => {
      e.currentTarget.style.transform = 'scale(1)';
    },
    onMouseLeave: e => {
      e.currentTarget.style.transform = 'scale(1)';
    }
  }, rest), /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: icon,
    size: s.icon,
    fill: fillIcon ? 'currentColor' : 'none'
  }));
}
Object.assign(__ds_scope, { IconButton });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/IconButton.jsx", error: String((e && e.message) || e) }); }

// components/core/SegmentedControl.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * GuoMusic SegmentedControl — iOS-style pill segments used for
 * in-page filtering (Playlists / Artists / Albums / Songs).
 */
function SegmentedControl({
  segments = [],
  value,
  onChange,
  size = 'md',
  // 'sm' | 'md'
  style,
  ...rest
}) {
  const active = value ?? segments[0];
  const h = size === 'sm' ? 30 : 36;
  const fs = size === 'sm' ? 13 : 14;
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      display: 'inline-flex',
      padding: 2,
      gap: 2,
      background: 'var(--fill-tertiary)',
      borderRadius: 'var(--radius-pill)',
      ...style
    }
  }, rest), segments.map(seg => {
    const on = seg === active;
    return /*#__PURE__*/React.createElement("button", {
      key: seg,
      type: "button",
      onClick: () => onChange && onChange(seg),
      style: {
        height: h,
        padding: '0 16px',
        border: 'none',
        cursor: 'pointer',
        borderRadius: 'var(--radius-pill)',
        background: on ? 'var(--surface-2)' : 'transparent',
        color: on ? 'var(--text-primary)' : 'var(--text-secondary)',
        fontFamily: 'var(--font-sans)',
        fontSize: fs,
        fontWeight: on ? 'var(--w-semibold)' : 'var(--w-medium)',
        boxShadow: on ? 'var(--shadow-sm)' : 'none',
        transition: 'background var(--dur-fast), color var(--dur-fast)'
      }
    }, seg);
  }));
}
Object.assign(__ds_scope, { SegmentedControl });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/SegmentedControl.jsx", error: String((e && e.message) || e) }); }

// components/core/Slider.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * GuoMusic Slider — progress scrubber / volume control.
 * Thin track with a filled accent portion and a small thumb that
 * grows on hover, matching the playback-progress look.
 */
function Slider({
  value = 0,
  // 0..1
  onChange,
  height = 6,
  showThumb = true,
  buffered,
  // optional 0..1 buffered amount
  style,
  ...rest
}) {
  const v = Math.max(0, Math.min(1, value));
  const ref = React.useRef(null);
  const [hover, setHover] = React.useState(false);
  const handle = clientX => {
    const el = ref.current;
    if (!el || !onChange) return;
    const r = el.getBoundingClientRect();
    onChange(Math.max(0, Math.min(1, (clientX - r.left) / r.width)));
  };
  return /*#__PURE__*/React.createElement("div", _extends({
    ref: ref,
    onMouseEnter: () => setHover(true),
    onMouseLeave: () => setHover(false),
    onMouseDown: e => {
      handle(e.clientX);
      const move = ev => handle(ev.clientX);
      const up = () => {
        window.removeEventListener('mousemove', move);
        window.removeEventListener('mouseup', up);
      };
      window.addEventListener('mousemove', move);
      window.addEventListener('mouseup', up);
    },
    style: {
      position: 'relative',
      width: '100%',
      height: Math.max(height, 18),
      display: 'flex',
      alignItems: 'center',
      cursor: 'pointer',
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      width: '100%',
      height: hover ? height + 2 : height,
      borderRadius: 'var(--radius-pill)',
      background: 'var(--fill-tertiary)',
      overflow: 'hidden',
      transition: 'height var(--dur-fast) var(--ease-standard)'
    }
  }, buffered != null && /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      inset: 0,
      width: `${Math.min(1, buffered) * 100}%`,
      background: 'var(--fill-secondary)',
      borderRadius: 'var(--radius-pill)'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      inset: 0,
      width: `${v * 100}%`,
      background: 'var(--accent-gradient)',
      borderRadius: 'var(--radius-pill)'
    }
  })), showThumb && /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      left: `${v * 100}%`,
      top: '50%',
      transform: `translate(-50%, -50%) scale(${hover ? 1 : 0.0})`,
      width: 14,
      height: 14,
      borderRadius: '50%',
      background: '#fff',
      boxShadow: 'var(--shadow-sm)',
      transition: 'transform var(--dur-fast) var(--ease-spring)',
      pointerEvents: 'none'
    }
  }));
}
Object.assign(__ds_scope, { Slider });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Slider.jsx", error: String((e && e.message) || e) }); }

// components/core/Switch.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * GuoMusic Switch — iOS toggle. Defaults to the system green; pass
 * accent to tint it with the brand / active album color.
 */
function Switch({
  checked = false,
  onChange,
  accent = false,
  disabled = false,
  style,
  ...rest
}) {
  return /*#__PURE__*/React.createElement("button", _extends({
    type: "button",
    role: "switch",
    "aria-checked": checked,
    disabled: disabled,
    onClick: () => !disabled && onChange && onChange(!checked),
    style: {
      width: 51,
      height: 31,
      padding: 2,
      border: 'none',
      cursor: disabled ? 'default' : 'pointer',
      borderRadius: 'var(--radius-pill)',
      position: 'relative',
      background: checked ? accent ? 'var(--accent)' : 'var(--positive)' : 'var(--fill-secondary)',
      opacity: disabled ? 0.5 : 1,
      transition: 'background var(--dur-base) var(--ease-standard)',
      display: 'flex',
      alignItems: 'center',
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("span", {
    style: {
      width: 27,
      height: 27,
      borderRadius: '50%',
      background: '#fff',
      boxShadow: '0 2px 6px rgba(0,0,0,0.28)',
      transform: checked ? 'translateX(20px)' : 'translateX(0)',
      transition: 'transform var(--dur-base) var(--ease-spring)'
    }
  }));
}
Object.assign(__ds_scope, { Switch });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Switch.jsx", error: String((e && e.message) || e) }); }

// components/music/Cover.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/* Curated on-brand gradient palettes for placeholder album art.
   Real artwork should be dropped in via the `src` prop. */
const PALETTES = [['#FA2D48', '#FB5C74'], ['#7B2FF7', '#F107A3'], ['#0A84FF', '#30D6E8'], ['#FF8A5B', '#FF2D55'], ['#30D158', '#0A84FF'], ['#FFD60A', '#FF8A5B'], ['#5E5CE6', '#BF5AF2'], ['#FF375F', '#FF8A5B'], ['#1C1C1E', '#3A3A3C'], ['#34C7B5', '#0A84FF'], ['#FF2D55', '#7B2FF7'], ['#FB5C74', '#FFD60A']];
function pick(seed = '') {
  let h = 0;
  for (let i = 0; i < seed.length; i++) h = h * 31 + seed.charCodeAt(i) >>> 0;
  return PALETTES[h % PALETTES.length];
}

/**
 * GuoMusic Cover — square artwork tile. Renders a real image when `src`
 * is given, otherwise a deterministic on-brand gradient derived from `seed`.
 * Optionally exposes its dominant color via onColor(hex) for accent theming.
 */
function Cover({
  src,
  seed = '',
  colors,
  // optional [c1, c2] override
  size = 160,
  radius = 'var(--radius-md)',
  shadow = false,
  label,
  // small glyph/letter centered on gradient covers
  rounded,
  // override: 'circle' for radio/station tiles
  onColor,
  style,
  ...rest
}) {
  const picked = pick(seed || label || '');
  const [c1, c2] = colors && colors.length >= 2 ? colors : picked;
  React.useEffect(() => {
    if (!src && onColor) onColor(c1);
  }, [src, c1]);
  const r = rounded === 'circle' ? '50%' : radius;
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      width: size,
      height: size,
      flexShrink: 0,
      borderRadius: r,
      overflow: 'hidden',
      position: 'relative',
      background: src ? 'var(--surface-2)' : `linear-gradient(145deg, ${c1}, ${c2})`,
      boxShadow: shadow ? 'var(--shadow-art)' : 'none',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      ...style
    }
  }, rest), src ? /*#__PURE__*/React.createElement("img", {
    src: src,
    alt: label || seed,
    style: {
      width: '100%',
      height: '100%',
      objectFit: 'cover'
    }
  }) : label ? /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'rgba(255,255,255,0.92)',
      fontFamily: 'var(--font-sans)',
      fontWeight: 'var(--w-heavy)',
      fontSize: size * 0.34,
      letterSpacing: '-0.02em'
    }
  }, label) : null);
}
Object.assign(__ds_scope, { Cover });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/music/Cover.jsx", error: String((e && e.message) || e) }); }

// components/music/AlbumCard.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * GuoMusic AlbumCard — artwork tile with title + subtitle, used in the
 * album grid and horizontal recommendation shelves. Hover lifts the art
 * and reveals a glassy play button.
 */
function AlbumCard({
  title,
  subtitle,
  src,
  seed,
  colors,
  size = 168,
  rounded,
  // 'circle' for artist/station
  centerText = false,
  // center labels (artists, stations)
  onClick,
  style,
  ...rest
}) {
  const [hover, setHover] = React.useState(false);
  return /*#__PURE__*/React.createElement("div", _extends({
    onClick: onClick,
    onMouseEnter: () => setHover(true),
    onMouseLeave: () => setHover(false),
    style: {
      width: size,
      cursor: 'pointer',
      flexShrink: 0,
      textAlign: centerText ? 'center' : 'left',
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      width: size,
      height: size,
      marginBottom: 10
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Cover, {
    src: src,
    seed: seed || title,
    colors: colors,
    size: size,
    rounded: rounded,
    shadow: true,
    style: {
      transform: hover ? 'translateY(-2px)' : 'none',
      transition: 'transform var(--dur-base) var(--ease-out)'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      right: 10,
      bottom: 10,
      width: 40,
      height: 40,
      borderRadius: '50%',
      background: 'var(--material-thick)',
      backdropFilter: 'var(--blur-regular)',
      WebkitBackdropFilter: 'var(--blur-regular)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      color: 'var(--text-primary)',
      opacity: hover ? 1 : 0,
      transform: hover ? 'translateY(0)' : 'translateY(6px)',
      transition: 'opacity var(--dur-fast), transform var(--dur-base) var(--ease-spring)',
      boxShadow: 'var(--shadow-md)'
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: "play",
    fill: "currentColor",
    size: 20,
    style: {
      marginLeft: 2
    }
  }))), /*#__PURE__*/React.createElement("div", {
    className: "gm-subhead",
    style: {
      fontWeight: 'var(--w-semibold)',
      color: 'var(--text-primary)',
      overflow: 'hidden',
      textOverflow: 'ellipsis',
      whiteSpace: 'nowrap'
    }
  }, title), subtitle && /*#__PURE__*/React.createElement("div", {
    className: "gm-subhead gm-secondary",
    style: {
      overflow: 'hidden',
      textOverflow: 'ellipsis',
      whiteSpace: 'nowrap'
    }
  }, subtitle));
}
Object.assign(__ds_scope, { AlbumCard });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/music/AlbumCard.jsx", error: String((e && e.message) || e) }); }

// components/music/MiniPlayer.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * GuoMusic MiniPlayer — the docked now-playing bar. Glass material with a
 * hairline progress line along the top, artwork, title/artist, and compact
 * transport. Tapping the body expands to the full-screen player (onExpand).
 */
function MiniPlayer({
  title = 'Not Playing',
  artist,
  src,
  seed,
  colors,
  playing = false,
  progress = 0,
  // 0..1
  onPlayPause,
  onNext,
  onExpand,
  desktop = false,
  // wider layout with prev + progress timestamps
  style,
  ...rest
}) {
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      position: 'relative',
      display: 'flex',
      alignItems: 'center',
      gap: 12,
      height: desktop ? 64 : 'var(--miniplayer-h)',
      padding: desktop ? '0 16px' : '0 8px 0 8px',
      background: 'var(--material-chrome)',
      backdropFilter: 'var(--blur-chrome)',
      WebkitBackdropFilter: 'var(--blur-chrome)',
      borderRadius: desktop ? 0 : 'var(--radius-lg)',
      boxShadow: desktop ? 'none' : 'var(--shadow-md)',
      borderTop: desktop ? 'var(--hairline)' : 'none',
      ...style
    }
  }, rest), !desktop && /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      left: 12,
      right: 12,
      bottom: 6,
      height: 3,
      borderRadius: 'var(--radius-pill)',
      background: 'var(--fill-tertiary)',
      overflow: 'hidden'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      height: '100%',
      width: `${Math.min(1, progress) * 100}%`,
      background: 'var(--accent-gradient)',
      borderRadius: 'var(--radius-pill)'
    }
  })), /*#__PURE__*/React.createElement("div", {
    onClick: onExpand,
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 12,
      flex: 1,
      minWidth: 0,
      cursor: 'pointer'
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Cover, {
    src: src,
    seed: seed || title,
    colors: colors,
    size: desktop ? 44 : 44,
    radius: "var(--radius-sm)",
    shadow: true
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "gm-subhead",
    style: {
      fontWeight: 'var(--w-semibold)',
      overflow: 'hidden',
      textOverflow: 'ellipsis',
      whiteSpace: 'nowrap'
    }
  }, title), artist && /*#__PURE__*/React.createElement("div", {
    className: "gm-footnote gm-secondary",
    style: {
      overflow: 'hidden',
      textOverflow: 'ellipsis',
      whiteSpace: 'nowrap'
    }
  }, artist))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: desktop ? 6 : 2,
      flexShrink: 0
    }
  }, desktop && /*#__PURE__*/React.createElement(__ds_scope.IconButton, {
    icon: "skip-back",
    size: "sm",
    style: {
      color: 'var(--text-primary)'
    }
  }), /*#__PURE__*/React.createElement(__ds_scope.IconButton, {
    icon: playing ? 'pause' : 'play',
    size: desktop ? 'md' : 'md',
    fillIcon: true,
    onClick: onPlayPause,
    style: {
      color: 'var(--text-primary)'
    },
    label: "Play/Pause"
  }), /*#__PURE__*/React.createElement(__ds_scope.IconButton, {
    icon: "skip-forward",
    size: desktop ? 'sm' : 'md',
    onClick: onNext,
    style: {
      color: 'var(--text-primary)'
    },
    label: "Next"
  })));
}
Object.assign(__ds_scope, { MiniPlayer });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/music/MiniPlayer.jsx", error: String((e && e.message) || e) }); }

// components/music/PlaybackControls.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * GuoMusic PlaybackControls — the transport cluster: shuffle, previous,
 * play/pause, next, repeat. The play/pause control is the visual anchor.
 */
function PlaybackControls({
  playing = false,
  shuffle = false,
  repeat = 'off',
  // 'off' | 'all' | 'one'
  onPlayPause,
  onPrev,
  onNext,
  onShuffle,
  onRepeat,
  size = 'md',
  // 'sm' | 'md' | 'lg'
  showSecondary = true,
  style,
  ...rest
}) {
  const main = size === 'lg' ? 'xl' : size === 'sm' ? 'md' : 'lg';
  const side = size === 'lg' ? 'lg' : 'md';
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: size === 'lg' ? 22 : 14,
      ...style
    }
  }, rest), showSecondary && /*#__PURE__*/React.createElement(__ds_scope.IconButton, {
    icon: "shuffle",
    size: "md",
    active: shuffle,
    onClick: onShuffle,
    label: "Shuffle"
  }), /*#__PURE__*/React.createElement(__ds_scope.IconButton, {
    icon: "skip-back",
    size: side,
    onClick: onPrev,
    label: "Previous",
    style: {
      color: 'var(--text-primary)'
    }
  }), /*#__PURE__*/React.createElement(__ds_scope.IconButton, {
    icon: playing ? 'pause' : 'play',
    size: main,
    fillIcon: true,
    onClick: onPlayPause,
    label: playing ? 'Pause' : 'Play',
    style: {
      color: 'var(--text-primary)'
    }
  }), /*#__PURE__*/React.createElement(__ds_scope.IconButton, {
    icon: "skip-forward",
    size: side,
    onClick: onNext,
    label: "Next",
    style: {
      color: 'var(--text-primary)'
    }
  }), showSecondary && /*#__PURE__*/React.createElement(__ds_scope.IconButton, {
    icon: repeat === 'one' ? 'repeat-1' : 'repeat',
    size: "md",
    active: repeat !== 'off',
    onClick: onRepeat,
    label: "Repeat"
  }));
}
Object.assign(__ds_scope, { PlaybackControls });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/music/PlaybackControls.jsx", error: String((e && e.message) || e) }); }

// components/music/ShelfHeader.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * GuoMusic ShelfHeader — the title row above a content shelf / section.
 * Large title with optional eyebrow and a trailing "See All" affordance.
 */
function ShelfHeader({
  title,
  eyebrow,
  // small uppercase label above the title
  action = 'See All',
  onAction,
  size = 'md',
  // 'md' | 'lg'
  style,
  ...rest
}) {
  const fs = size === 'lg' ? 'var(--fs-title-1)' : 'var(--fs-title-2)';
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      display: 'flex',
      alignItems: 'flex-end',
      justifyContent: 'space-between',
      gap: 16,
      marginBottom: 14,
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("div", {
    style: {
      minWidth: 0
    }
  }, eyebrow && /*#__PURE__*/React.createElement("div", {
    className: "gm-footnote",
    style: {
      color: 'var(--accent)',
      fontWeight: 'var(--w-semibold)',
      textTransform: 'uppercase',
      letterSpacing: '0.04em',
      marginBottom: 2
    }
  }, eyebrow), /*#__PURE__*/React.createElement("h2", {
    style: {
      margin: 0,
      fontFamily: 'var(--font-sans)',
      fontSize: fs,
      fontWeight: 'var(--w-bold)',
      letterSpacing: '-0.018em',
      color: 'var(--text-primary)'
    }
  }, title)), action && /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: onAction,
    style: {
      flexShrink: 0,
      border: 'none',
      background: 'transparent',
      cursor: 'pointer',
      color: 'var(--accent)',
      fontFamily: 'var(--font-sans)',
      fontSize: 'var(--fs-subhead)',
      fontWeight: 'var(--w-medium)',
      display: 'inline-flex',
      alignItems: 'center',
      gap: 2
    }
  }, action, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: "chevron-right",
    size: 16
  })));
}
Object.assign(__ds_scope, { ShelfHeader });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/music/ShelfHeader.jsx", error: String((e && e.message) || e) }); }

// components/music/TabBar.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const DEFAULT_TABS = [{
  id: 'library',
  label: 'Library',
  icon: 'library-big'
}, {
  id: 'browse',
  label: 'Browse',
  icon: 'square-play'
}, {
  id: 'radio',
  label: 'Radio',
  icon: 'radio'
}, {
  id: 'search',
  label: 'Search',
  icon: 'search'
}];

/**
 * GuoMusic TabBar — bottom navigation. Frosted glass chrome with four
 * destinations; the active tab is tinted with the accent.
 */
function TabBar({
  tabs = DEFAULT_TABS,
  active,
  onChange,
  style,
  ...rest
}) {
  const current = active ?? tabs[0]?.id;
  return /*#__PURE__*/React.createElement("nav", _extends({
    style: {
      display: 'flex',
      alignItems: 'stretch',
      height: 'calc(var(--tabbar-h) + 18px)',
      paddingBottom: 18,
      background: 'var(--material-chrome)',
      backdropFilter: 'var(--blur-chrome)',
      WebkitBackdropFilter: 'var(--blur-chrome)',
      borderTop: 'var(--hairline)',
      ...style
    }
  }, rest), tabs.map(t => {
    const on = t.id === current;
    return /*#__PURE__*/React.createElement("button", {
      key: t.id,
      type: "button",
      onClick: () => onChange && onChange(t.id),
      style: {
        flex: 1,
        border: 'none',
        background: 'transparent',
        cursor: 'pointer',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 4,
        padding: 0,
        color: on ? 'var(--accent)' : 'var(--text-secondary)',
        transition: 'color var(--dur-fast)'
      }
    }, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
      name: t.icon,
      size: 24,
      strokeWidth: on ? 2.4 : 2
    }), /*#__PURE__*/React.createElement("span", {
      style: {
        fontFamily: 'var(--font-sans)',
        fontSize: 10.5,
        fontWeight: on ? 'var(--w-semibold)' : 'var(--w-medium)',
        letterSpacing: '0.01em'
      }
    }, t.label));
  }));
}
Object.assign(__ds_scope, { TabBar });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/music/TabBar.jsx", error: String((e && e.message) || e) }); }

// components/music/TrackRow.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * GuoMusic TrackRow — a single song row in a list. Shows artwork (or a
 * track number), title + artist, optional badges, a duration, and a
 * trailing more / action control. Highlights when it is the now-playing row.
 */
function TrackRow({
  index,
  // track number (when no artwork)
  title,
  artist,
  src,
  seed,
  colors,
  duration,
  // e.g. "3:42"
  explicit = false,
  playing = false,
  active = false,
  // currently selected/playing -> accent title + bars
  trailing,
  // custom trailing node (defaults to ellipsis)
  onClick,
  style,
  ...rest
}) {
  const [hover, setHover] = React.useState(false);
  return /*#__PURE__*/React.createElement("div", _extends({
    onClick: onClick,
    onMouseEnter: () => setHover(true),
    onMouseLeave: () => setHover(false),
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 12,
      height: 56,
      padding: '0 8px',
      borderRadius: 'var(--radius-sm)',
      background: hover ? 'var(--fill-quaternary)' : 'transparent',
      cursor: 'pointer',
      transition: 'background var(--dur-fast)',
      ...style
    }
  }, rest), src !== undefined || seed !== undefined ? /*#__PURE__*/React.createElement(__ds_scope.Cover, {
    src: src,
    seed: seed || title,
    colors: colors,
    size: 44,
    radius: "var(--radius-sm)"
  }) : /*#__PURE__*/React.createElement("div", {
    style: {
      width: 28,
      textAlign: 'center',
      flexShrink: 0,
      fontSize: 16,
      fontVariantNumeric: 'tabular-nums',
      color: active ? 'var(--accent)' : 'var(--text-tertiary)'
    }
  }, active && playing ? /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: "audio-lines",
    size: 16,
    color: "var(--accent)"
  }) : index), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "gm-body",
    style: {
      fontSize: 16,
      fontWeight: 'var(--w-medium)',
      color: active ? 'var(--accent)' : 'var(--text-primary)',
      overflow: 'hidden',
      textOverflow: 'ellipsis',
      whiteSpace: 'nowrap'
    }
  }, title), artist && /*#__PURE__*/React.createElement("div", {
    className: "gm-footnote gm-secondary",
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 5,
      overflow: 'hidden',
      textOverflow: 'ellipsis',
      whiteSpace: 'nowrap'
    }
  }, explicit && /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      width: 15,
      height: 15,
      borderRadius: 3,
      fontSize: 10,
      flexShrink: 0,
      background: 'var(--fill-secondary)',
      color: 'var(--text-secondary)'
    }
  }, "E"), artist)), duration && /*#__PURE__*/React.createElement("div", {
    className: "gm-footnote gm-secondary gm-tnum",
    style: {
      flexShrink: 0
    }
  }, duration), /*#__PURE__*/React.createElement("div", {
    style: {
      flexShrink: 0,
      color: 'var(--text-tertiary)',
      display: 'flex',
      alignItems: 'center',
      opacity: hover ? 1 : 0.0,
      transition: 'opacity var(--dur-fast)'
    }
  }, trailing || /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: "ellipsis",
    size: 20
  })));
}
Object.assign(__ds_scope, { TrackRow });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/music/TrackRow.jsx", error: String((e && e.message) || e) }); }

// ui_kits/desktop/album-view.js
try { (() => {
/* Desktop kit — album detail view */
const {
  Icon,
  Button,
  TrackRow,
  Cover,
  Badge
} = window.GuoMusicDesignSystem_7480e3;
function AlbumView({
  album,
  onPlay,
  currentTrackN,
  playing
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      top: 0,
      left: 0,
      right: 0,
      height: 320,
      zIndex: 0,
      background: `linear-gradient(180deg, ${album.colors[0]}44, transparent)`
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      zIndex: 1,
      padding: '28px 36px 40px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 28,
      alignItems: 'flex-end',
      marginBottom: 30
    }
  }, /*#__PURE__*/React.createElement(Cover, {
    colors: album.colors,
    seed: album.seed,
    size: 216,
    shadow: true
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "gm-footnote",
    style: {
      color: 'var(--accent)',
      fontWeight: 700,
      textTransform: 'uppercase',
      letterSpacing: '0.05em'
    }
  }, "Album"), /*#__PURE__*/React.createElement("h1", {
    className: "gm-hero",
    style: {
      margin: '4px 0 2px'
    }
  }, album.title), /*#__PURE__*/React.createElement("div", {
    className: "gm-title-3",
    style: {
      color: 'var(--accent)',
      fontWeight: 600
    }
  }, album.artist), /*#__PURE__*/React.createElement("div", {
    className: "gm-subhead gm-secondary",
    style: {
      margin: '6px 0 14px'
    }
  }, "Alternative \xB7 ", album.year, " \xB7 ", album.tracks.length, " songs"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 10,
      alignItems: 'center'
    }
  }, /*#__PURE__*/React.createElement(Button, {
    variant: "primary",
    icon: "play",
    fillIcon: true,
    size: "lg",
    onClick: () => onPlay(1)
  }, "Play"), /*#__PURE__*/React.createElement(Button, {
    variant: "filled",
    icon: "shuffle",
    size: "lg",
    onClick: () => onPlay(1)
  }, "Shuffle"), /*#__PURE__*/React.createElement(Badge, {
    variant: "outline",
    icon: "badge-check"
  }, "Lossless"), /*#__PURE__*/React.createElement(Badge, {
    variant: "outline"
  }, "Dolby Atmos")))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 12,
      padding: '0 8px 8px',
      borderBottom: '0.5px solid var(--separator)',
      color: 'var(--text-tertiary)'
    },
    className: "gm-footnote"
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 28,
      textAlign: 'center'
    }
  }, "#"), /*#__PURE__*/React.createElement("span", {
    style: {
      flex: 1
    }
  }, "Title"), /*#__PURE__*/React.createElement(Icon, {
    name: "clock",
    size: 15
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      paddingTop: 4
    }
  }, album.tracks.map(t => /*#__PURE__*/React.createElement(TrackRow, {
    key: t.n,
    index: t.n,
    title: t.title,
    artist: album.artist,
    duration: t.dur,
    explicit: t.explicit,
    active: currentTrackN === t.n,
    playing: playing && currentTrackN === t.n,
    onClick: () => onPlay(t.n)
  })))));
}
Object.assign(window, {
  AlbumView
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/desktop/album-view.js", error: String((e && e.message) || e) }); }

// ui_kits/desktop/app.js
try { (() => {
/* Desktop kit — app shell */
const GMD = window.GuoMusicDesignSystem_7480e3;
const {
  IconButton,
  Avatar
} = GMD;
function DesktopApp() {
  const D = window.GM_DATA;
  const [view, setView] = React.useState('home');
  const [pushed, setPushed] = React.useState(null);
  const [current, setCurrent] = React.useState({
    album: D.albums[0],
    track: D.albums[0].tracks[0]
  });
  const [playing, setPlaying] = React.useState(false);
  const openAlbum = id => setPushed(id);
  const playTrack = (album, n) => {
    const track = album.tracks.find(t => t.n === n) || album.tracks[0];
    setCurrent({
      album,
      track
    });
    setPlaying(true);
  };
  const step = dir => {
    const ts = current.album.tracks;
    if (!ts.length) return;
    const i = ts.findIndex(t => t.n === current.track.n);
    setCurrent({
      album: current.album,
      track: ts[(i + dir + ts.length) % ts.length]
    });
    setPlaying(true);
  };
  const changeView = v => {
    setView(v);
    setPushed(null);
  };
  const album = pushed ? D.byId[pushed] : null;
  const titles = {
    home: 'Listen Now',
    browse: 'Browse',
    radio: 'Radio'
  };
  return /*#__PURE__*/React.createElement("div", {
    className: "winframe"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'var(--sidebar-w) 1fr',
      minHeight: 0
    }
  }, /*#__PURE__*/React.createElement(window.Sidebar, {
    view: view,
    setView: changeView,
    onOpenAlbum: openAlbum
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateRows: 'auto 1fr',
      minHeight: 0,
      background: 'var(--bg)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      height: 56,
      padding: '0 28px',
      position: 'relative',
      zIndex: 5
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 8
    }
  }, /*#__PURE__*/React.createElement(IconButton, {
    icon: "chevron-left",
    variant: "filled",
    size: "sm",
    onClick: () => setPushed(null),
    label: "Back"
  }), /*#__PURE__*/React.createElement(IconButton, {
    icon: "chevron-right",
    variant: "filled",
    size: "sm",
    label: "Forward"
  })), /*#__PURE__*/React.createElement(Avatar, {
    name: "You",
    size: 30
  })), /*#__PURE__*/React.createElement("div", {
    className: "noscroll",
    style: {
      overflowY: 'auto',
      minHeight: 0
    }
  }, album ? /*#__PURE__*/React.createElement(window.AlbumView, {
    album: album,
    onPlay: n => playTrack(album, n),
    currentTrackN: current.album.id === album.id ? current.track.n : null,
    playing: playing
  }) : /*#__PURE__*/React.createElement(window.MainView, {
    title: titles[view],
    onOpenAlbum: openAlbum
  })))), /*#__PURE__*/React.createElement(window.PlayerBar, {
    current: current,
    playing: playing,
    onPlayPause: () => setPlaying(p => !p),
    onPrev: () => step(-1),
    onNext: () => step(1)
  }));
}
ReactDOM.createRoot(document.getElementById('root')).render(/*#__PURE__*/React.createElement(DesktopApp, null));
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/desktop/app.js", error: String((e && e.message) || e) }); }

// ui_kits/desktop/main-view.js
try { (() => {
/* Desktop kit — main browse view (Listen Now / Browse / Radio) */
const {
  AlbumCard,
  ShelfHeader,
  Icon
} = window.GuoMusicDesignSystem_7480e3;
function FeatureCard({
  item,
  tall,
  onClick
}) {
  return /*#__PURE__*/React.createElement("div", {
    onClick: onClick,
    style: {
      position: 'relative',
      flex: 1,
      height: tall ? 260 : 200,
      cursor: 'pointer',
      borderRadius: 'var(--radius-lg)',
      overflow: 'hidden',
      boxShadow: 'var(--shadow-art)',
      background: `linear-gradient(155deg, ${item.colors[0]}, ${item.colors[1]})`
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      inset: 0,
      padding: 22,
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'flex-end',
      color: '#fff'
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "gm-caption",
    style: {
      textTransform: 'uppercase',
      letterSpacing: '0.06em',
      opacity: 0.85,
      fontWeight: 700,
      marginBottom: 6
    }
  }, item.eyebrow), /*#__PURE__*/React.createElement("div", {
    className: "gm-title-1",
    style: {
      fontWeight: 800
    }
  }, item.title), /*#__PURE__*/React.createElement("div", {
    className: "gm-subhead",
    style: {
      opacity: 0.88
    }
  }, item.subtitle)));
}
function MainView({
  title,
  onOpenAlbum
}) {
  const {
    albums,
    playlists
  } = window.GM_DATA;
  const day = new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric'
  });
  return /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '8px 36px 40px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      marginBottom: 22
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "gm-footnote gm-secondary",
    style: {
      fontWeight: 600,
      textTransform: 'uppercase',
      letterSpacing: '0.04em'
    }
  }, day), /*#__PURE__*/React.createElement("h1", {
    className: "gm-large-title",
    style: {
      margin: '2px 0 0'
    }
  }, title)), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 20,
      marginBottom: 34
    }
  }, /*#__PURE__*/React.createElement(FeatureCard, {
    tall: true,
    onClick: () => onOpenAlbum(albums[0].id),
    item: {
      eyebrow: 'Top Pick for You',
      title: albums[0].title,
      subtitle: albums[0].artist,
      colors: albums[0].colors
    }
  }), /*#__PURE__*/React.createElement(FeatureCard, {
    tall: true,
    onClick: () => onOpenAlbum(albums[1].id),
    item: {
      eyebrow: 'Featured Playlist',
      title: playlists[0].title,
      subtitle: playlists[0].subtitle,
      colors: playlists[0].colors
    }
  })), /*#__PURE__*/React.createElement(ShelfHeader, {
    title: "Recently Played"
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 20,
      marginBottom: 34,
      flexWrap: 'wrap'
    }
  }, albums.slice(0, 5).map(a => /*#__PURE__*/React.createElement(AlbumCard, {
    key: a.id,
    title: a.title,
    subtitle: a.artist,
    colors: a.colors,
    seed: a.seed,
    size: 172,
    onClick: () => onOpenAlbum(a.id)
  }))), /*#__PURE__*/React.createElement(ShelfHeader, {
    eyebrow: "Made for You",
    title: "Your Mixes"
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 20,
      marginBottom: 34,
      flexWrap: 'wrap'
    }
  }, playlists.map(p => /*#__PURE__*/React.createElement(AlbumCard, {
    key: p.id,
    title: p.title,
    subtitle: p.subtitle,
    colors: p.colors,
    seed: p.seed,
    size: 172
  }))), /*#__PURE__*/React.createElement(ShelfHeader, {
    title: "New Releases"
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 20,
      flexWrap: 'wrap'
    }
  }, albums.slice(3).map(a => /*#__PURE__*/React.createElement(AlbumCard, {
    key: a.id,
    title: a.title,
    subtitle: a.artist,
    colors: a.colors,
    seed: a.seed,
    size: 172,
    onClick: () => onOpenAlbum(a.id)
  }))));
}
Object.assign(window, {
  MainView
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/desktop/main-view.js", error: String((e && e.message) || e) }); }

// ui_kits/desktop/player-bar.js
try { (() => {
/* Desktop kit — bottom player bar (3-column transport) */
const {
  Icon,
  IconButton,
  PlaybackControls,
  Slider,
  Cover
} = window.GuoMusicDesignSystem_7480e3;
function clockFmt(t) {
  const m = Math.floor(t / 60);
  const s = Math.floor(t % 60);
  return `${m}:${String(s).padStart(2, '0')}`;
}
function PlayerBar({
  current,
  playing,
  onPlayPause,
  onPrev,
  onNext
}) {
  const [pos, setPos] = React.useState(0.36);
  const [vol, setVol] = React.useState(0.7);
  const [shuffle, setShuffle] = React.useState(false);
  const [rep, setRep] = React.useState('off');
  const dur = current ? (() => {
    const [m, s] = current.track.dur.split(':').map(Number);
    return m * 60 + s;
  })() : 222;
  return /*#__PURE__*/React.createElement("div", {
    style: {
      height: '100%',
      display: 'grid',
      gridTemplateColumns: '1fr minmax(380px, 560px) 1fr',
      alignItems: 'center',
      gap: 20,
      padding: '0 22px',
      background: 'var(--material-chrome)',
      backdropFilter: 'var(--blur-chrome)',
      WebkitBackdropFilter: 'var(--blur-chrome)',
      borderTop: '0.5px solid var(--separator)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 12,
      minWidth: 0
    }
  }, current && /*#__PURE__*/React.createElement(Cover, {
    colors: current.album.colors,
    seed: current.album.seed,
    size: 52,
    radius: "var(--radius-sm)",
    shadow: true
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "gm-subhead",
    style: {
      fontWeight: 600,
      overflow: 'hidden',
      textOverflow: 'ellipsis',
      whiteSpace: 'nowrap'
    }
  }, current ? current.track.title : 'Not Playing'), /*#__PURE__*/React.createElement("div", {
    className: "gm-footnote gm-secondary",
    style: {
      overflow: 'hidden',
      textOverflow: 'ellipsis',
      whiteSpace: 'nowrap'
    }
  }, current ? current.album.artist : '—')), current && /*#__PURE__*/React.createElement(IconButton, {
    icon: "heart",
    size: "sm",
    label: "Love"
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
      gap: 6
    }
  }, /*#__PURE__*/React.createElement(PlaybackControls, {
    size: "md",
    playing: playing,
    shuffle: shuffle,
    repeat: rep,
    onPlayPause: onPlayPause,
    onPrev: onPrev,
    onNext: onNext,
    onShuffle: () => setShuffle(s => !s),
    onRepeat: () => setRep(r => r === 'off' ? 'all' : r === 'all' ? 'one' : 'off')
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 10
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "gm-caption gm-secondary gm-tnum",
    style: {
      width: 34,
      textAlign: 'right'
    }
  }, clockFmt(dur * pos)), /*#__PURE__*/React.createElement(Slider, {
    value: pos,
    onChange: setPos,
    buffered: 0.62
  }), /*#__PURE__*/React.createElement("span", {
    className: "gm-caption gm-secondary gm-tnum",
    style: {
      width: 34
    }
  }, clockFmt(dur)))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'flex-end',
      gap: 8,
      color: 'var(--text-secondary)'
    }
  }, /*#__PURE__*/React.createElement(IconButton, {
    icon: "quote",
    size: "sm",
    label: "Lyrics"
  }), /*#__PURE__*/React.createElement(IconButton, {
    icon: "list-music",
    size: "sm",
    label: "Queue"
  }), /*#__PURE__*/React.createElement(Icon, {
    name: "volume-1",
    size: 18
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      width: 96
    }
  }, /*#__PURE__*/React.createElement(Slider, {
    value: vol,
    onChange: setVol,
    height: 4
  })), /*#__PURE__*/React.createElement(IconButton, {
    icon: "airplay",
    size: "sm",
    label: "AirPlay"
  })));
}
Object.assign(window, {
  PlayerBar
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/desktop/player-bar.js", error: String((e && e.message) || e) }); }

// ui_kits/desktop/sidebar.js
try { (() => {
/* Desktop kit — left navigation sidebar */
const {
  Icon
} = window.GuoMusicDesignSystem_7480e3;
function NavItem({
  icon,
  label,
  active,
  onClick
}) {
  return /*#__PURE__*/React.createElement("div", {
    onClick: onClick,
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 12,
      height: 34,
      padding: '0 12px',
      borderRadius: 'var(--radius-sm)',
      cursor: 'pointer',
      background: active ? 'var(--brand-tint)' : 'transparent',
      color: active ? 'var(--accent)' : 'var(--text-primary)'
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: icon,
    size: 19,
    color: active ? 'var(--accent)' : 'var(--text-secondary)'
  }), /*#__PURE__*/React.createElement("span", {
    className: "gm-subhead",
    style: {
      fontWeight: active ? 600 : 500
    }
  }, label));
}
function Sidebar({
  view,
  setView,
  onOpenAlbum
}) {
  const {
    playlists
  } = window.GM_DATA;
  const cap = {
    font: '600 11px var(--font-sans)',
    letterSpacing: '0.06em',
    textTransform: 'uppercase',
    color: 'var(--text-tertiary)',
    margin: '18px 12px 6px'
  };
  return /*#__PURE__*/React.createElement("div", {
    style: {
      height: '100%',
      display: 'flex',
      flexDirection: 'column',
      background: 'var(--material-thick)',
      backdropFilter: 'var(--blur-thick)',
      WebkitBackdropFilter: 'var(--blur-thick)',
      borderRight: '0.5px solid var(--separator)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 8,
      padding: '16px 16px 8px'
    }
  }, ['#FF5F57', '#FEBC2E', '#28C840'].map(c => /*#__PURE__*/React.createElement("span", {
    key: c,
    style: {
      width: 12,
      height: 12,
      borderRadius: '50%',
      background: c
    }
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '6px 12px 4px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 8,
      height: 30,
      padding: '0 10px',
      borderRadius: 'var(--radius-sm)',
      background: 'var(--fill-tertiary)',
      color: 'var(--text-tertiary)'
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "search",
    size: 16
  }), /*#__PURE__*/React.createElement("span", {
    className: "gm-footnote"
  }, "Search"))), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      overflowY: 'auto',
      padding: '4px 8px 16px'
    },
    className: "noscroll"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 8
    }
  }, /*#__PURE__*/React.createElement(NavItem, {
    icon: "circle-play",
    label: "Listen Now",
    active: view === 'home',
    onClick: () => setView('home')
  }), /*#__PURE__*/React.createElement(NavItem, {
    icon: "square-play",
    label: "Browse",
    active: view === 'browse',
    onClick: () => setView('browse')
  }), /*#__PURE__*/React.createElement(NavItem, {
    icon: "radio",
    label: "Radio",
    active: view === 'radio',
    onClick: () => setView('radio')
  })), /*#__PURE__*/React.createElement("div", {
    style: cap
  }, "Library"), /*#__PURE__*/React.createElement(NavItem, {
    icon: "clock",
    label: "Recently Added"
  }), /*#__PURE__*/React.createElement(NavItem, {
    icon: "mic-vocal",
    label: "Artists"
  }), /*#__PURE__*/React.createElement(NavItem, {
    icon: "disc-3",
    label: "Albums"
  }), /*#__PURE__*/React.createElement(NavItem, {
    icon: "music",
    label: "Songs"
  }), /*#__PURE__*/React.createElement("div", {
    style: cap
  }, "Playlists"), playlists.map(p => /*#__PURE__*/React.createElement("div", {
    key: p.id,
    onClick: () => onOpenAlbum(window.GM_DATA.albums[0].id),
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 10,
      height: 32,
      padding: '0 12px',
      borderRadius: 'var(--radius-sm)',
      cursor: 'pointer',
      color: 'var(--text-primary)'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 18,
      height: 18,
      borderRadius: 4,
      flexShrink: 0,
      background: `linear-gradient(135deg, ${p.colors[0]}, ${p.colors[1]})`
    }
  }), /*#__PURE__*/React.createElement("span", {
    className: "gm-footnote",
    style: {
      overflow: 'hidden',
      textOverflow: 'ellipsis',
      whiteSpace: 'nowrap'
    }
  }, p.title)))));
}
Object.assign(window, {
  Sidebar
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/desktop/sidebar.js", error: String((e && e.message) || e) }); }

// ui_kits/ios/album-screen.js
try { (() => {
/* iOS kit — Album detail (pushed view) */
const {
  Icon,
  IconButton,
  Button,
  TrackRow,
  Cover,
  Badge
} = window.GuoMusicDesignSystem_7480e3;
function AlbumScreen({
  album,
  onBack,
  onPlay,
  currentTrackN,
  playing
}) {
  const total = album.tracks.length;
  return /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      top: 0,
      left: 0,
      right: 0,
      height: 360,
      zIndex: 0,
      background: `linear-gradient(180deg, ${album.colors[0]}55, transparent)`
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'sticky',
      top: 0,
      zIndex: 20,
      height: 52,
      display: 'flex',
      alignItems: 'center',
      padding: '0 12px'
    }
  }, /*#__PURE__*/React.createElement(IconButton, {
    icon: "chevron-left",
    variant: "glass",
    size: "sm",
    onClick: onBack,
    label: "Back"
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      zIndex: 1,
      padding: '4px 20px 0',
      textAlign: 'center'
    }
  }, /*#__PURE__*/React.createElement(Cover, {
    colors: album.colors,
    seed: album.seed,
    size: 220,
    shadow: true,
    style: {
      margin: '0 auto 16px'
    }
  }), /*#__PURE__*/React.createElement("div", {
    className: "gm-title-1",
    style: {
      fontWeight: 800
    }
  }, album.title), /*#__PURE__*/React.createElement("div", {
    className: "gm-title-3",
    style: {
      color: 'var(--accent)',
      fontWeight: 600
    }
  }, album.artist), /*#__PURE__*/React.createElement("div", {
    className: "gm-subhead gm-secondary",
    style: {
      marginTop: 4
    }
  }, "Alternative \xB7 ", album.year), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'center',
      gap: 8,
      marginTop: 12
    }
  }, /*#__PURE__*/React.createElement(Badge, {
    variant: "neutral",
    icon: "badge-check"
  }, "Lossless"), /*#__PURE__*/React.createElement(Badge, {
    variant: "neutral"
  }, "Dolby Atmos")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 12,
      marginTop: 18
    }
  }, /*#__PURE__*/React.createElement(Button, {
    variant: "tinted",
    icon: "play",
    fullWidth: true,
    size: "lg",
    onClick: () => onPlay(1)
  }, "Play"), /*#__PURE__*/React.createElement(Button, {
    variant: "tinted",
    icon: "shuffle",
    fullWidth: true,
    size: "lg",
    onClick: () => onPlay(Math.ceil(Math.random() * total))
  }, "Shuffle"))), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      zIndex: 1,
      padding: '20px 16px 8px'
    }
  }, album.tracks.map(t => /*#__PURE__*/React.createElement(TrackRow, {
    key: t.n,
    index: t.n,
    title: t.title,
    duration: t.dur,
    explicit: t.explicit,
    active: currentTrackN === t.n,
    playing: playing && currentTrackN === t.n,
    onClick: () => onPlay(t.n)
  })), /*#__PURE__*/React.createElement("div", {
    className: "gm-footnote gm-secondary",
    style: {
      padding: '14px 8px 4px'
    }
  }, total, " songs \xB7 Released ", album.year)));
}
Object.assign(window, {
  AlbumScreen
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/ios/album-screen.js", error: String((e && e.message) || e) }); }

// ui_kits/ios/app.js
try { (() => {
/* iOS kit — app shell: tab nav, album push, mini player, Now Playing overlay */
const GM = window.GuoMusicDesignSystem_7480e3;
const {
  MiniPlayer,
  TabBar
} = GM;
function App() {
  const D = window.GM_DATA;
  const [tab, setTab] = React.useState('browse');
  const [pushed, setPushed] = React.useState(null); // album id
  const [current, setCurrent] = React.useState(null); // { album, track }
  const [playing, setPlaying] = React.useState(false);
  const [nowOpen, setNowOpen] = React.useState(false);
  const openAlbum = id => {
    setPushed(id);
  };
  const playTrack = (album, n) => {
    const track = album.tracks.find(t => t.n === n) || album.tracks[0];
    setCurrent({
      album,
      track
    });
    setPlaying(true);
  };
  const playStation = st => {
    setCurrent({
      album: {
        ...st,
        artist: 'GuoMusic Radio',
        tracks: []
      },
      track: {
        title: st.title,
        dur: '0:00'
      }
    });
    setPlaying(true);
    setNowOpen(true);
  };
  const step = dir => {
    if (!current || !current.album.tracks.length) return;
    const ts = current.album.tracks;
    const i = ts.findIndex(t => t.n === current.track.n);
    const ni = (i + dir + ts.length) % ts.length;
    setCurrent({
      album: current.album,
      track: ts[ni]
    });
    setPlaying(true);
  };
  const changeTab = t => {
    setTab(t);
    setPushed(null);
  };
  const pushedAlbum = pushed ? D.byId[pushed] : null;
  const accentStyle = current ? {
    '--accent': current.album.colors[0]
  } : {};
  let screen;
  if (pushedAlbum) {
    screen = /*#__PURE__*/React.createElement(window.AlbumScreen, {
      album: pushedAlbum,
      onBack: () => setPushed(null),
      onPlay: n => playTrack(pushedAlbum, n),
      currentTrackN: current && current.album.id === pushedAlbum.id ? current.track.n : null,
      playing: playing
    });
  } else if (tab === 'library') {
    screen = /*#__PURE__*/React.createElement(window.LibraryScreen, {
      onOpenAlbum: openAlbum
    });
  } else if (tab === 'browse') {
    screen = /*#__PURE__*/React.createElement(window.BrowseScreen, {
      onOpenAlbum: openAlbum
    });
  } else if (tab === 'radio') {
    screen = /*#__PURE__*/React.createElement(window.RadioScreen, {
      onPlayStation: playStation
    });
  } else {
    screen = /*#__PURE__*/React.createElement(window.SearchScreen, null);
  }
  return /*#__PURE__*/React.createElement("div", {
    className: "phone",
    style: accentStyle
  }, /*#__PURE__*/React.createElement(window.StatusBar, null), /*#__PURE__*/React.createElement("div", {
    className: "screen noscroll",
    key: pushed ? 'album' : tab,
    style: {
      position: 'absolute',
      inset: 0,
      overflowY: 'auto',
      paddingTop: 52,
      paddingBottom: current ? 144 : 90
    }
  }, screen), current && !nowOpen && /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      left: 8,
      right: 8,
      bottom: 82,
      zIndex: 50
    }
  }, /*#__PURE__*/React.createElement(MiniPlayer, {
    title: current.track.title,
    artist: current.album.artist,
    colors: current.album.colors,
    seed: current.album.seed,
    playing: playing,
    progress: 0.36,
    onPlayPause: () => setPlaying(p => !p),
    onNext: () => step(1),
    onExpand: () => setNowOpen(true)
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      left: 0,
      right: 0,
      bottom: 0,
      zIndex: 45
    }
  }, /*#__PURE__*/React.createElement(TabBar, {
    active: tab,
    onChange: changeTab
  })), /*#__PURE__*/React.createElement(window.NowPlaying, {
    open: nowOpen,
    album: current && current.album,
    track: current && current.track,
    playing: playing,
    onClose: () => setNowOpen(false),
    onPlayPause: () => setPlaying(p => !p),
    onPrev: () => step(-1),
    onNext: () => step(1)
  }));
}
ReactDOM.createRoot(document.getElementById('root')).render(/*#__PURE__*/React.createElement(App, null));
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/ios/app.js", error: String((e && e.message) || e) }); }

// ui_kits/ios/browse-screen.js
try { (() => {
/* iOS kit — Browse tab */
const {
  Icon,
  AlbumCard,
  ShelfHeader,
  Cover
} = window.GuoMusicDesignSystem_7480e3;
function FeatureBanner({
  pl,
  onClick
}) {
  return /*#__PURE__*/React.createElement("div", {
    onClick: onClick,
    style: {
      margin: '0 20px 8px',
      borderRadius: 'var(--radius-lg)',
      overflow: 'hidden',
      position: 'relative',
      height: 200,
      cursor: 'pointer',
      boxShadow: 'var(--shadow-art)',
      background: `linear-gradient(160deg, ${pl.colors[0]}, ${pl.colors[1]})`
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      inset: 0,
      padding: 18,
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'flex-end',
      color: '#fff'
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "gm-caption",
    style: {
      textTransform: 'uppercase',
      letterSpacing: '0.06em',
      opacity: 0.85,
      fontWeight: 600,
      marginBottom: 4
    }
  }, "Featured Playlist"), /*#__PURE__*/React.createElement("div", {
    className: "gm-title-1",
    style: {
      fontWeight: 800
    }
  }, pl.title), /*#__PURE__*/React.createElement("div", {
    className: "gm-subhead",
    style: {
      opacity: 0.85
    }
  }, pl.subtitle)));
}
function BrowseScreen({
  onOpenAlbum
}) {
  const {
    albums,
    playlists
  } = window.GM_DATA;
  return /*#__PURE__*/React.createElement("div", {
    style: {
      paddingBottom: 8
    }
  }, /*#__PURE__*/React.createElement(window.LargeTitleHeader, {
    title: "Browse",
    actions: /*#__PURE__*/React.createElement(window.GuoMusicDesignSystem_7480e3.Avatar, {
      name: "You",
      size: 32
    })
  }), /*#__PURE__*/React.createElement(FeatureBanner, {
    pl: playlists[0],
    onClick: () => onOpenAlbum(albums[0].id)
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 22
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '0 20px'
    }
  }, /*#__PURE__*/React.createElement(ShelfHeader, {
    eyebrow: "Made for You",
    title: "Your Mixes"
  })), /*#__PURE__*/React.createElement(window.HScroll, null, playlists.map(p => /*#__PURE__*/React.createElement(AlbumCard, {
    key: p.id,
    title: p.title,
    subtitle: p.subtitle,
    colors: p.colors,
    seed: p.seed,
    size: 168
  })))), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 26
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '0 20px'
    }
  }, /*#__PURE__*/React.createElement(ShelfHeader, {
    title: "New Releases"
  })), /*#__PURE__*/React.createElement(window.HScroll, null, albums.map(a => /*#__PURE__*/React.createElement(AlbumCard, {
    key: a.id,
    title: a.title,
    subtitle: a.artist,
    colors: a.colors,
    seed: a.seed,
    size: 168,
    onClick: () => onOpenAlbum(a.id)
  })))), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 26
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '0 20px'
    }
  }, /*#__PURE__*/React.createElement(ShelfHeader, {
    title: "Artists"
  })), /*#__PURE__*/React.createElement(window.HScroll, null, window.GM_DATA.artists.map(ar => /*#__PURE__*/React.createElement(AlbumCard, {
    key: ar.id,
    title: ar.name,
    subtitle: "Artist",
    seed: ar.seed,
    size: 140,
    rounded: "circle",
    centerText: true
  })))));
}
Object.assign(window, {
  BrowseScreen
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/ios/browse-screen.js", error: String((e && e.message) || e) }); }

// ui_kits/ios/helpers.js
try { (() => {
/* iOS kit — shared layout helpers. Exports to window for cross-file use. */
const {
  Icon,
  IconButton,
  ShelfHeader,
  AlbumCard,
  Avatar
} = window.GuoMusicDesignSystem_7480e3;
function StatusBar({
  tint = 'var(--text-primary)'
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      top: 0,
      left: 0,
      right: 0,
      height: 52,
      zIndex: 40,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '0 26px 0 32px',
      color: tint,
      pointerEvents: 'none'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-sans)',
      fontWeight: 600,
      fontSize: 15,
      letterSpacing: '-0.01em'
    }
  }, "9:41"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 7
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "signal",
    size: 17,
    strokeWidth: 2.4
  }), /*#__PURE__*/React.createElement(Icon, {
    name: "wifi",
    size: 17,
    strokeWidth: 2.4
  }), /*#__PURE__*/React.createElement(Icon, {
    name: "battery-full",
    size: 22,
    strokeWidth: 2.2
  })));
}
function LargeTitleHeader({
  title,
  actions
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '4px 20px 10px',
      display: 'flex',
      alignItems: 'flex-end',
      justifyContent: 'space-between'
    }
  }, /*#__PURE__*/React.createElement("h1", {
    className: "gm-large-title",
    style: {
      margin: 0
    }
  }, title), actions && /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 4,
      marginBottom: 4
    }
  }, actions));
}
function HScroll({
  children,
  gap = 16
}) {
  return /*#__PURE__*/React.createElement("div", {
    className: "noscroll",
    style: {
      display: 'flex',
      gap,
      overflowX: 'auto',
      padding: '0 20px',
      scrollSnapType: 'x proximity',
      WebkitOverflowScrolling: 'touch'
    }
  }, children, /*#__PURE__*/React.createElement("div", {
    style: {
      flex: '0 0 4px'
    }
  }));
}
Object.assign(window, {
  StatusBar,
  LargeTitleHeader,
  HScroll
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/ios/helpers.js", error: String((e && e.message) || e) }); }

// ui_kits/ios/library-screen.js
try { (() => {
/* iOS kit — Library tab */
const {
  Icon,
  AlbumCard
} = window.GuoMusicDesignSystem_7480e3;
function LibRow({
  icon,
  label,
  last
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 16,
      padding: '14px 0',
      borderBottom: last ? 'none' : '0.5px solid var(--separator)',
      cursor: 'pointer'
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: icon,
    size: 24,
    color: "var(--accent)"
  }), /*#__PURE__*/React.createElement("span", {
    className: "gm-title-3",
    style: {
      flex: 1,
      fontWeight: 600
    }
  }, label), /*#__PURE__*/React.createElement(Icon, {
    name: "chevron-right",
    size: 20,
    color: "var(--text-tertiary)"
  }));
}
function LibraryScreen({
  onOpenAlbum
}) {
  const {
    albums
  } = window.GM_DATA;
  const recent = albums.slice(0, 6);
  return /*#__PURE__*/React.createElement("div", {
    style: {
      paddingBottom: 8
    }
  }, /*#__PURE__*/React.createElement(window.LargeTitleHeader, {
    title: "Library",
    actions: /*#__PURE__*/React.createElement("button", {
      style: {
        border: 'none',
        background: 'transparent',
        color: 'var(--accent)',
        font: '600 17px var(--font-sans)',
        cursor: 'pointer'
      }
    }, "Edit")
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '0 20px'
    }
  }, /*#__PURE__*/React.createElement(LibRow, {
    icon: "list-music",
    label: "Playlists"
  }), /*#__PURE__*/React.createElement(LibRow, {
    icon: "mic-vocal",
    label: "Artists"
  }), /*#__PURE__*/React.createElement(LibRow, {
    icon: "disc-3",
    label: "Albums"
  }), /*#__PURE__*/React.createElement(LibRow, {
    icon: "music",
    label: "Songs"
  }), /*#__PURE__*/React.createElement(LibRow, {
    icon: "sparkles",
    label: "Made for You"
  }), /*#__PURE__*/React.createElement(LibRow, {
    icon: "arrow-down-to-line",
    label: "Downloaded",
    last: true
  })), /*#__PURE__*/React.createElement("h2", {
    className: "gm-title-2",
    style: {
      margin: '26px 20px 16px'
    }
  }, "Recently Added"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: '1fr 1fr',
      gap: '22px 16px',
      padding: '0 20px'
    }
  }, recent.map(a => /*#__PURE__*/React.createElement(AlbumCard, {
    key: a.id,
    title: a.title,
    subtitle: a.artist,
    colors: a.colors,
    seed: a.seed,
    size: 158,
    onClick: () => onOpenAlbum(a.id)
  }))));
}
Object.assign(window, {
  LibraryScreen
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/ios/library-screen.js", error: String((e && e.message) || e) }); }

// ui_kits/ios/now-playing.js
try { (() => {
/* iOS kit — full-screen Now Playing overlay */
const {
  Icon,
  IconButton,
  PlaybackControls,
  Slider,
  Cover
} = window.GuoMusicDesignSystem_7480e3;
function NowPlaying({
  open,
  album,
  track,
  playing,
  onClose,
  onPlayPause,
  onPrev,
  onNext
}) {
  const [pos, setPos] = React.useState(0.32);
  const [vol, setVol] = React.useState(0.7);
  const [shuffle, setShuffle] = React.useState(false);
  const [rep, setRep] = React.useState('off');
  const c = album ? album.colors : ['#FA2D48', '#FB5C74'];
  return /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      inset: 0,
      zIndex: 60,
      transform: open ? 'translateY(0)' : 'translateY(101%)',
      transition: 'transform var(--dur-sheet) var(--ease-out)',
      background: `linear-gradient(165deg, ${c[0]}, ${c[1]} 55%, #0c0c0e)`,
      display: 'flex',
      flexDirection: 'column',
      borderRadius: open ? '0' : 'var(--radius-2xl)',
      // local theming: white accents on the colored backdrop
      '--accent': '#ffffff',
      '--accent-gradient': 'rgba(255,255,255,0.92)',
      color: '#fff'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      inset: 0,
      background: 'linear-gradient(180deg, rgba(0,0,0,0.12), rgba(0,0,0,0.35))',
      pointerEvents: 'none'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      display: 'flex',
      flexDirection: 'column',
      height: '100%',
      padding: '14px 28px 40px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    onClick: onClose,
    style: {
      display: 'flex',
      justifyContent: 'center',
      padding: '8px 0 4px',
      cursor: 'pointer'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 40,
      height: 5,
      borderRadius: 3,
      background: 'rgba(255,255,255,0.5)'
    }
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    }
  }, /*#__PURE__*/React.createElement(Cover, {
    colors: c,
    seed: album && album.seed,
    shadow: true,
    size: playing ? 300 : 250,
    style: {
      transition: 'width var(--dur-slow) var(--ease-spring), height var(--dur-slow) var(--ease-spring)',
      boxShadow: '0 24px 70px rgba(0,0,0,0.5)'
    }
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      gap: 12,
      marginTop: 8
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "gm-title-2",
    style: {
      fontWeight: 800,
      overflow: 'hidden',
      textOverflow: 'ellipsis',
      whiteSpace: 'nowrap'
    }
  }, track ? track.title : 'Not Playing'), /*#__PURE__*/React.createElement("div", {
    className: "gm-title-3",
    style: {
      opacity: 0.78,
      overflow: 'hidden',
      textOverflow: 'ellipsis',
      whiteSpace: 'nowrap'
    }
  }, album ? album.artist : '')), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 4
    }
  }, /*#__PURE__*/React.createElement(IconButton, {
    icon: "heart",
    variant: "glass",
    size: "sm",
    label: "Love"
  }), /*#__PURE__*/React.createElement(IconButton, {
    icon: "ellipsis",
    variant: "glass",
    size: "sm",
    label: "More"
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 16
    }
  }, /*#__PURE__*/React.createElement(Slider, {
    value: pos,
    onChange: setPos
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'space-between',
      marginTop: 4,
      opacity: 0.75
    },
    className: "gm-caption gm-tnum"
  }, /*#__PURE__*/React.createElement("span", null, fmt(pos, track)), /*#__PURE__*/React.createElement("span", null, "-", fmtRem(pos, track)))), /*#__PURE__*/React.createElement("div", {
    style: {
      margin: '14px 0 6px'
    }
  }, /*#__PURE__*/React.createElement(PlaybackControls, {
    size: "lg",
    playing: playing,
    shuffle: shuffle,
    repeat: rep,
    onPlayPause: onPlayPause,
    onPrev: onPrev,
    onNext: onNext,
    onShuffle: () => setShuffle(s => !s),
    onRepeat: () => setRep(r => r === 'off' ? 'all' : r === 'all' ? 'one' : 'off')
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 12,
      marginTop: 10,
      opacity: 0.92
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "volume-1",
    size: 18
  }), /*#__PURE__*/React.createElement(Slider, {
    value: vol,
    onChange: setVol,
    height: 4
  }), /*#__PURE__*/React.createElement(Icon, {
    name: "volume-2",
    size: 18
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'center',
      gap: 48,
      marginTop: 18,
      opacity: 0.9
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "quote",
    size: 22
  }), /*#__PURE__*/React.createElement(Icon, {
    name: "airplay",
    size: 22
  }), /*#__PURE__*/React.createElement(Icon, {
    name: "list-music",
    size: 22
  }))));
}
function secs(track) {
  if (!track) return 222;
  const [m, s] = track.dur.split(':').map(Number);
  return m * 60 + s;
}
function clock(t) {
  const m = Math.floor(t / 60);
  const s = Math.floor(t % 60);
  return `${m}:${String(s).padStart(2, '0')}`;
}
function fmt(pos, track) {
  return clock(secs(track) * pos);
}
function fmtRem(pos, track) {
  return clock(secs(track) * (1 - pos));
}
Object.assign(window, {
  NowPlaying
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/ios/now-playing.js", error: String((e && e.message) || e) }); }

// ui_kits/ios/radio-screen.js
try { (() => {
/* iOS kit — Radio tab */
const {
  Icon,
  AlbumCard,
  ShelfHeader
} = window.GuoMusicDesignSystem_7480e3;
function RadioScreen({
  onPlayStation
}) {
  const {
    stations
  } = window.GM_DATA;
  const hero = stations[0];
  return /*#__PURE__*/React.createElement("div", {
    style: {
      paddingBottom: 8
    }
  }, /*#__PURE__*/React.createElement(window.LargeTitleHeader, {
    title: "Radio"
  }), /*#__PURE__*/React.createElement("div", {
    onClick: () => onPlayStation(hero),
    style: {
      margin: '0 20px 22px',
      borderRadius: 'var(--radius-lg)',
      overflow: 'hidden',
      position: 'relative',
      height: 220,
      cursor: 'pointer',
      boxShadow: 'var(--shadow-art)',
      background: `linear-gradient(160deg, ${hero.colors[0]}, ${hero.colors[1]})`
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      inset: 0,
      padding: 18,
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'space-between',
      color: '#fff'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 7
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "radio",
    size: 18
  }), /*#__PURE__*/React.createElement("span", {
    className: "gm-caption",
    style: {
      textTransform: 'uppercase',
      letterSpacing: '0.06em',
      fontWeight: 700
    }
  }, "Live Now")), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "gm-title-1",
    style: {
      fontWeight: 800
    }
  }, hero.title), /*#__PURE__*/React.createElement("div", {
    className: "gm-subhead",
    style: {
      opacity: 0.9
    }
  }, hero.subtitle))), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      right: 16,
      bottom: 16,
      width: 52,
      height: 52,
      borderRadius: '50%',
      background: 'var(--material-thick)',
      backdropFilter: 'var(--blur-regular)',
      WebkitBackdropFilter: 'var(--blur-regular)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      color: '#fff'
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "play",
    fill: "currentColor",
    size: 24,
    style: {
      marginLeft: 2
    }
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '0 20px'
    }
  }, /*#__PURE__*/React.createElement(ShelfHeader, {
    title: "Stations for You"
  })), /*#__PURE__*/React.createElement(window.HScroll, null, stations.map(s => /*#__PURE__*/React.createElement(AlbumCard, {
    key: s.id,
    title: s.title,
    subtitle: s.subtitle,
    colors: s.colors,
    seed: s.seed,
    size: 168,
    onClick: () => onPlayStation(s)
  }))));
}
Object.assign(window, {
  RadioScreen
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/ios/radio-screen.js", error: String((e && e.message) || e) }); }

// ui_kits/ios/search-screen.js
try { (() => {
/* iOS kit — Search tab */
const {
  Icon
} = window.GuoMusicDesignSystem_7480e3;
const CATS = [['Pop', '#FA2D48', '#FB5C74'], ['Hip-Hop', '#7B2FF7', '#F107A3'], ['Electronic', '#0A84FF', '#30D6E8'], ['R&B', '#FF8A5B', '#FF2D55'], ['Rock', '#FF375F', '#FF8A5B'], ['Chill', '#34C7B5', '#0A84FF'], ['Focus', '#5E5CE6', '#BF5AF2'], ['Decades', '#30D158', '#0A84FF']];
function SearchScreen() {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      paddingBottom: 8
    }
  }, /*#__PURE__*/React.createElement(window.LargeTitleHeader, {
    title: "Search"
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '0 20px 8px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 8,
      height: 38,
      padding: '0 12px',
      borderRadius: 'var(--radius-md)',
      background: 'var(--fill-tertiary)',
      color: 'var(--text-secondary)'
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "search",
    size: 18
  }), /*#__PURE__*/React.createElement("span", {
    className: "gm-callout",
    style: {
      color: 'var(--text-tertiary)'
    }
  }, "Artists, Songs, Lyrics, and More"))), /*#__PURE__*/React.createElement("h2", {
    className: "gm-title-2",
    style: {
      margin: '18px 20px 16px'
    }
  }, "Browse Categories"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: '1fr 1fr',
      gap: 12,
      padding: '0 20px'
    }
  }, CATS.map(([name, c1, c2]) => /*#__PURE__*/React.createElement("div", {
    key: name,
    style: {
      position: 'relative',
      height: 84,
      borderRadius: 'var(--radius-md)',
      overflow: 'hidden',
      background: `linear-gradient(135deg, ${c1}, ${c2})`,
      cursor: 'pointer'
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "gm-headline",
    style: {
      position: 'absolute',
      left: 14,
      top: 12,
      color: '#fff',
      fontWeight: 700
    }
  }, name), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      right: -14,
      bottom: -14,
      width: 56,
      height: 56,
      borderRadius: 6,
      background: 'rgba(0,0,0,0.22)',
      transform: 'rotate(25deg)',
      boxShadow: '0 6px 16px rgba(0,0,0,0.3)'
    }
  })))));
}
Object.assign(window, {
  SearchScreen
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/ios/search-screen.js", error: String((e && e.message) || e) }); }

__ds_ns.Avatar = __ds_scope.Avatar;

__ds_ns.Badge = __ds_scope.Badge;

__ds_ns.Button = __ds_scope.Button;

__ds_ns.Icon = __ds_scope.Icon;

__ds_ns.IconButton = __ds_scope.IconButton;

__ds_ns.SegmentedControl = __ds_scope.SegmentedControl;

__ds_ns.Slider = __ds_scope.Slider;

__ds_ns.Switch = __ds_scope.Switch;

__ds_ns.AlbumCard = __ds_scope.AlbumCard;

__ds_ns.Cover = __ds_scope.Cover;

__ds_ns.MiniPlayer = __ds_scope.MiniPlayer;

__ds_ns.PlaybackControls = __ds_scope.PlaybackControls;

__ds_ns.ShelfHeader = __ds_scope.ShelfHeader;

__ds_ns.TabBar = __ds_scope.TabBar;

__ds_ns.TrackRow = __ds_scope.TrackRow;

})();
