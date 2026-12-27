/* The app's own blob, drawn as SVG (same shape, colours and face as in Pause). */
const BLOB_COLORS = {
  sage: ['#D9F2C9', '#9BD48A', '#5FAE63'],
  sky: ['#CDE7FF', '#7DB8F2', '#3D86D6'],
  peach: ['#FFE2CC', '#FFB38A', '#F08458'],
  lilac: ['#E8DEFF', '#B79CFF', '#8466E8'],
  butter: ['#FFF2C2', '#FFD66B', '#F2B33D'],
};
const INK = '#1E2A44';

function blobPath(phase = 0) {
  let path = '';
  for (let i = 0; i <= 360; i++) {
    const angle = (i / 360) * Math.PI * 2;
    const r = 70 * (1 + 0.075 * Math.cos(6 * (angle + phase)));
    path += `${i ? 'L' : 'M'}${(100 + r * Math.cos(angle)).toFixed(1)} ${(104 + r * Math.sin(angle)).toFixed(1)} `;
  }
  return `${path}Z`;
}

const CHEEKS = '<g opacity="0.35" fill="#FF7FA0"><ellipse cx="72" cy="112" rx="7" ry="4"/><ellipse cx="128" cy="112" rx="7" ry="4"/></g>';
const line = (d, width) => `<path d="${d}" stroke="${INK}" stroke-width="${width}" stroke-linecap="round" fill="none"/>`;
const FACES = {
  calm: `<g class="eyes" fill="${INK}"><ellipse cx="84" cy="98" rx="6" ry="8"/><ellipse cx="116" cy="98" rx="6" ry="8"/></g>${line('M92 116 q8 7 16 0', 3.2)}${CHEEKS}`,
  happy: `${line('M77 100 q7 -9 14 0', 3.6)}${line('M109 100 q7 -9 14 0', 3.6)}<path d="M88 112 q12 16 24 0 z" fill="${INK}"/>${CHEEKS}`,
  sleepy: `${line('M77 100 q7 6 14 0', 3.4)}${line('M109 100 q7 6 14 0', 3.4)}${line('M95 116 h10', 3)}`,
};

let blobCount = 0;
function drawBlob(host, color = host.dataset.blob, mood = host.dataset.mood || 'calm') {
  const [light, mid, deep] = BLOB_COLORS[color];
  const id = `blob-${blobCount++}`;
  host.innerHTML = `<svg viewBox="22 26 156 156" aria-hidden="true"><defs><radialGradient id="${id}" cx="0.38" cy="0.32" r="0.8"><stop offset="0" stop-color="${light}"/><stop offset="0.55" stop-color="${mid}"/><stop offset="1" stop-color="${deep}"/></radialGradient></defs><path d="${blobPath()}" fill="url(#${id})"/><ellipse cx="78" cy="68" rx="18" ry="9" fill="#fff" opacity="0.35" transform="rotate(-30 78 68)"/>${FACES[mood]}</svg>`;
}
document.querySelectorAll('[data-blob]').forEach(host => drawBlob(host));
