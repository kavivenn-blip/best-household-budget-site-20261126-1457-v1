// render-helpers.js — small shared helpers for the Puspita budget site:
// rupiah formatting and tiny DOM builders. No network, no dependencies.

export function formatRupiah(amount) {
  const sign = amount < 0 ? '−' : '';
  const digits = String(Math.abs(Math.round(amount))).replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  return `${sign}Rp${digits}`;
}

export function formatShort(amount) {
  if (amount >= 1000000) {
    const jt = amount / 1000000;
    return `Rp${Number.isInteger(jt) ? jt : jt.toFixed(1)} jt`;
  }
  if (amount >= 1000) return `Rp${Math.round(amount / 1000)} rb`;
  return formatRupiah(amount);
}

export function formatDateLong(isoDate) {
  const [year, month, day] = isoDate.split('-').map(Number);
  const names = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  return `${day} ${names[month - 1]} ${year}`;
}

export function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined && text !== null) node.textContent = text;
  return node;
}

export function pillarDot(colour) {
  const dot = el('span', 'pillar-dot');
  dot.style.backgroundColor = colour;
  dot.setAttribute('aria-hidden', 'true');
  return dot;
}

// Prepares a canvas for crisp drawing at the device pixel ratio and
// returns its 2d context sized to the CSS box. Callers draw in CSS pixels.
export function fitCanvas(canvas) {
  const ratio = window.devicePixelRatio || 1;
  const box = canvas.getBoundingClientRect();
  const width = Math.max(1, Math.round(box.width));
  const height = Math.max(1, Math.round(box.height));
  canvas.width = Math.round(width * ratio);
  canvas.height = Math.round(height * ratio);
  const ctx = canvas.getContext('2d');
  ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
  return { ctx, width, height };
}
