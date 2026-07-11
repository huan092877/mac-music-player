/* Cookie Music — 封面取色与动态渐变（ES 模块版） */

const TARGET_SAMPLE_COUNT = 2400;
const MAX_DIMENSION = 96;
const paletteCache = new Map();

function clamp(value, min, max) {
  return Math.min(Math.max(value, min), max);
}

function componentToHex(value) {
  return clamp(Math.round(value), 0, 255).toString(16).padStart(2, '0');
}

function rgbToHex({ r, g, b }) {
  return `#${componentToHex(r)}${componentToHex(g)}${componentToHex(b)}`;
}

function rgbToHsl(r, g, b) {
  const rn = clamp(r / 255, 0, 1);
  const gn = clamp(g / 255, 0, 1);
  const bn = clamp(b / 255, 0, 1);
  const max = Math.max(rn, gn, bn);
  const min = Math.min(rn, gn, bn);
  const delta = max - min;
  let h = 0;
  if (delta !== 0) {
    if (max === rn) h = ((gn - bn) / delta) % 6;
    else if (max === gn) h = (bn - rn) / delta + 2;
    else h = (rn - gn) / delta + 4;
    h *= 60;
    if (h < 0) h += 360;
  }
  const l = (max + min) / 2;
  const s = delta === 0 ? 0 : delta / (1 - Math.abs(2 * l - 1));
  return { h, s, l };
}

function hueToRgb(p, q, t) {
  if (t < 0) t += 1;
  if (t > 1) t -= 1;
  if (t < 1 / 6) return p + (q - p) * 6 * t;
  if (t < 1 / 2) return q;
  if (t < 2 / 3) return p + (q - p) * (2 / 3 - t) * 6;
  return p;
}

function hslToRgb(h, s, l) {
  const saturation = clamp(s, 0, 1);
  const lightness = clamp(l, 0, 1);
  const hue = (((h % 360) + 360) % 360) / 360;
  if (saturation === 0) {
    const value = lightness * 255;
    return { r: value, g: value, b: value };
  }
  const q = lightness < 0.5
    ? lightness * (1 + saturation)
    : lightness + saturation - lightness * saturation;
  const p = 2 * lightness - q;
  return {
    r: hueToRgb(p, q, hue + 1 / 3) * 255,
    g: hueToRgb(p, q, hue) * 255,
    b: hueToRgb(p, q, hue - 1 / 3) * 255,
  };
}

function hslToHex(color) {
  return rgbToHex(hslToRgb(color.h, color.s, color.l));
}

function adjustSaturation(base, factor, offset = 0) {
  return clamp(base * factor + offset, 0, 1);
}

function adjustLightness(base, offset, factor = 1) {
  return clamp(base * factor + offset, 0, 1);
}

function analyzeImageData(imageData) {
  const data = imageData.data;
  const totalPixels = data.length / 4;
  const step = Math.max(1, Math.floor(totalPixels / TARGET_SAMPLE_COUNT));
  let totalR = 0;
  let totalG = 0;
  let totalB = 0;
  let count = 0;
  let accent = null;

  for (let index = 0; index < data.length; index += step * 4) {
    const alpha = data[index + 3];
    if (alpha < 48) continue;

    const r = data[index];
    const g = data[index + 1];
    const b = data[index + 2];
    totalR += r;
    totalG += g;
    totalB += b;
    count += 1;

    const hsl = rgbToHsl(r, g, b);
    const score = hsl.s * 0.65 + (1 - Math.abs(hsl.l - 0.5)) * 0.35;
    if (!accent || score > accent.score) accent = { color: hsl, score };
  }

  if (!count) throw new Error('No opaque pixels available');
  const average = rgbToHsl(totalR / count, totalG / count, totalB / count);
  return { average, accent: accent ? accent.color : average };
}

function buildPalette(accent, average, mode = 'dark') {
  if (mode === 'light') {
    const lightColors = [
      hslToHex({ h: accent.h, s: adjustSaturation(accent.s, 0.35, 0.08), l: adjustLightness(accent.l, 0.42, 0.55) }),
      hslToHex({ h: accent.h, s: adjustSaturation(accent.s, 0.28, 0.06), l: adjustLightness(accent.l, 0.48, 0.62) }),
      hslToHex({ h: average.h, s: adjustSaturation(average.s, 0.18, 0.04), l: adjustLightness(average.l, 0.52, 0.7) }),
    ];
    return {
      baseColor: hslToHex(accent),
      averageColor: hslToHex(average),
      gradient: `linear-gradient(135deg, ${lightColors[0]} 0%, ${lightColors[1]} 50%, ${lightColors[2]} 100%)`,
      primaryColor: hslToHex({ h: accent.h, s: adjustSaturation(accent.s, 0.72, 0.08), l: adjustLightness(accent.l, 0.08, 0.42) }),
      primaryColorDark: hslToHex({ h: accent.h, s: adjustSaturation(accent.s, 0.78), l: adjustLightness(accent.l, -0.02, 0.34) }),
    };
  }

  const darkColors = [
    hslToHex({ h: accent.h, s: adjustSaturation(accent.s, 0.55, 0.04), l: adjustLightness(accent.l, 0.14, 0.38) }),
    hslToHex({ h: accent.h, s: adjustSaturation(accent.s, 0.62, 0.02), l: adjustLightness(accent.l, 0.04, 0.3) }),
    hslToHex({ h: accent.h, s: adjustSaturation(accent.s, 0.72), l: adjustLightness(accent.l, -0.04, 0.22) }),
  ];
  return {
    baseColor: hslToHex(accent),
    averageColor: hslToHex(average),
    gradient: `linear-gradient(135deg, ${darkColors[0]} 0%, ${darkColors[1]} 55%, ${darkColors[2]} 100%)`,
    primaryColor: hslToHex({ h: accent.h, s: adjustSaturation(accent.s, 0.58, 0.04), l: adjustLightness(accent.l, 0.16, 0.42) }),
    primaryColorDark: hslToHex({ h: accent.h, s: adjustSaturation(accent.s, 0.68), l: adjustLightness(accent.l, 0.02, 0.32) }),
  };
}

function currentMode() {
  return document.documentElement.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
}

export function fallbackPalette(colors, mode = currentMode()) {
  const base = colors && colors[0] ? colors[0] : '#1abc9c';
  const pair = colors && colors[1] ? colors[1] : '#12836d';
  if (mode === 'light') {
    return {
      baseColor: base,
      averageColor: pair,
      gradient: `linear-gradient(135deg, ${base}33 0%, ${pair}28 45%, #f4f1f6 100%)`,
      primaryColor: base,
      primaryColorDark: pair,
    };
  }
  return {
    baseColor: base,
    averageColor: pair,
    gradient: `linear-gradient(135deg, ${base}55 0%, ${pair}66 55%, #071211 100%)`,
    primaryColor: base,
    primaryColorDark: pair,
  };
}

async function extractFromImage(imageUrl, mode = currentMode()) {
  if (!imageUrl) return null;
  const cacheKey = `${mode}::${imageUrl}`;
  if (paletteCache.has(cacheKey)) return paletteCache.get(cacheKey);
  const palette = await new Promise((resolve, reject) => {
    const image = new Image();
    image.crossOrigin = 'anonymous';
    image.onload = () => {
      try {
        const canvas = document.createElement('canvas');
        const context = canvas.getContext('2d');
        const maxSide = Math.max(image.width, image.height);
        const scale = Math.min(1, MAX_DIMENSION / maxSide);
        canvas.width = Math.max(1, Math.round(image.width * scale));
        canvas.height = Math.max(1, Math.round(image.height * scale));
        context.drawImage(image, 0, 0, canvas.width, canvas.height);
        const analyzed = analyzeImageData(context.getImageData(0, 0, canvas.width, canvas.height));
        resolve(buildPalette(analyzed.accent, analyzed.average, mode));
      } catch (e) {
        reject(e);
      }
    };
    image.onerror = () => reject(new Error('Failed to load artwork'));
    image.src = imageUrl;
  });
  paletteCache.set(cacheKey, palette);
  return palette;
}

function applyPalette(palette) {
  const rootStyle = document.documentElement.style;
  rootStyle.setProperty('--dyn-gradient', palette.gradient);
  rootStyle.setProperty('--dyn-primary', palette.primaryColor);
  rootStyle.setProperty('--dyn-primary-dark', palette.primaryColorDark);
}

export async function paletteForTrack(trackItem) {
  const album = trackItem?.album || {};
  const track = trackItem?.track || {};
  const artwork = track.artwork || album.artwork || '';
  const mode = currentMode();
  let palette = null;
  try {
    palette = artwork ? await extractFromImage(artwork, mode) : null;
  } catch (e) {
    palette = null;
  }
  return palette || fallbackPalette(album.colors, mode);
}

/** 根据当前歌曲封面（或专辑主题色）刷新全局动态配色 */
export async function applyForTrack(trackItem) {
  applyPalette(await paletteForTrack(trackItem));
}
