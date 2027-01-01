/** Generated SVG artwork — geometric Pixel tiles, no photos. */

function hash(str) {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function rng(seed) {
  let s = seed || 1;
  return () => {
    s = (Math.imul(s, 1664525) + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

const PALETTES = [
  ["#6C4DFF", "#FFB020", "#2EE6A6", "#1B1433"],
  ["#E23D6A", "#FFB4C4", "#3D348B", "#1A1024"],
  ["#0E9F8E", "#F4EFFF", "#F0A202", "#0C2422"],
  ["#1F6FEB", "#9AD0FF", "#FF6B8A", "#0B1730"],
  ["#C9842A", "#FFE3B0", "#6C4DFF", "#24180C"],
  ["#2A9D8F", "#E9C46A", "#E76F51", "#102422"],
  ["#3D348B", "#F25F5C", "#FFE66D", "#16122B"],
  ["#FF6B8A", "#6C4DFF", "#2EE6A6", "#201018"],
];

export function coverSvg(id, title = "", size = 320) {
  const h = hash(id + title);
  const rand = rng(h);
  const pal = PALETTES[h % PALETTES.length];
  const [a, b, c, ink] = pal;
  const tiles = [];
  const n = 4 + (h % 3);
  for (let i = 0; i < n; i++) {
    const x = Math.floor(rand() * 8) * (size / 8);
    const y = Math.floor(rand() * 8) * (size / 8);
    const w = (1 + Math.floor(rand() * 3)) * (size / 8);
    const ht = (1 + Math.floor(rand() * 3)) * (size / 8);
    const fill = [a, b, c][i % 3];
    const rx = 8 + rand() * 18;
    tiles.push(`<rect x="${x}" y="${y}" width="${w}" height="${ht}" rx="${rx}" fill="${fill}" opacity="${0.55 + rand() * 0.4}"/>`);
  }
  const cx = size * (0.3 + rand() * 0.4);
  const cy = size * (0.3 + rand() * 0.4);
  const r = size * (0.16 + rand() * 0.18);
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${size} ${size}" width="100%" height="100%" preserveAspectRatio="xMidYMid slice">
    <rect width="${size}" height="${size}" fill="${ink}"/>
    <circle cx="${cx}" cy="${cy}" r="${r}" fill="${b}" opacity="0.85"/>
    <circle cx="${size - cx}" cy="${size - cy * 0.7}" r="${r * 0.7}" fill="${c}" opacity="0.7"/>
    ${tiles.join("")}
    <rect x="${size * 0.08}" y="${size * 0.78}" width="${size * 0.42}" height="${size * 0.08}" rx="8" fill="${a}" opacity="0.9"/>
  </svg>`;
}

export function avatarSvg(id, size = 160) {
  const h = hash(id);
  const pal = PALETTES[h % PALETTES.length];
  const rand = rng(h);
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${size} ${size}">
    <rect width="${size}" height="${size}" fill="${pal[3]}"/>
    <circle cx="${size / 2}" cy="${size * 0.42}" r="${size * 0.22}" fill="${pal[1]}"/>
    <ellipse cx="${size / 2}" cy="${size * 0.92}" rx="${size * 0.34}" ry="${size * 0.24}" fill="${pal[0]}"/>
    <rect x="${size * 0.18}" y="${size * 0.18}" width="${size * 0.16}" height="${size * 0.16}" rx="6" fill="${pal[2]}" opacity="${0.6 + rand() * 0.3}"/>
  </svg>`;
}

export function coverUrl(id, title) {
  return `data:image/svg+xml;utf8,${encodeURIComponent(coverSvg(id, title))}`;
}

export function avatarUrl(id) {
  return `data:image/svg+xml;utf8,${encodeURIComponent(avatarSvg(id))}`;
}

export function splashMark() {
  return coverSvg("pixel-splash", "Pixel", 180);
}
