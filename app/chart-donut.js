// chart-donut.js — draws the "where the money went" donut on a canvas:
// one slice per pillar, sized by what the household spent or moved that
// month (spending + savings transfers). Labels sit outside the slices with
// leader lines, so nothing overlaps at the 1280 px cover size.
import { fitCanvas, formatShort } from './render-helpers.js';

export function drawPillarDonut(canvas, pillars) {
  const { ctx, width, height } = fitCanvas(canvas);
  const total = pillars.reduce((s, p) => s + p.spent, 0);
  const cx = width / 2;
  const cy = height / 2;
  const outer = Math.min(width, height) / 2 - 64;
  const inner = outer * 0.66;
  let angle = -Math.PI / 2;
  ctx.clearRect(0, 0, width, height);
  ctx.font = '600 13px system-ui, -apple-system, "Segoe UI", sans-serif';
  ctx.textBaseline = 'middle';
  for (const pillar of pillars) {
    if (pillar.spent <= 0) continue;
    const sweep = (pillar.spent / total) * Math.PI * 2;
    const mid = angle + sweep / 2;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.arc(cx, cy, outer, angle, angle + sweep);
    ctx.closePath();
    ctx.fillStyle = pillar.colour;
    ctx.fill();
    // Label outside the slice, with a short leader line.
    const labelRadius = outer + 18;
    const lx = cx + Math.cos(mid) * labelRadius;
    const ly = cy + Math.sin(mid) * labelRadius;
    const anchorLeft = Math.cos(mid) < 0;
    ctx.strokeStyle = '#b8ab8d';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(cx + Math.cos(mid) * (outer + 4), cy + Math.sin(mid) * (outer + 4));
    ctx.lineTo(lx, ly);
    ctx.stroke();
    ctx.fillStyle = '#1e2b22';
    ctx.textAlign = anchorLeft ? 'right' : 'left';
    const share = Math.round((pillar.spent / total) * 100);
    ctx.fillText(`${pillar.name} ${share}%`, lx + (anchorLeft ? -4 : 4), ly - 8);
    ctx.fillStyle = '#5c6656';
    ctx.fillText(formatShort(pillar.spent), lx + (anchorLeft ? -4 : 4), ly + 8);
    angle += sweep;
  }
  // Inner hole + centre total.
  ctx.beginPath();
  ctx.arc(cx, cy, inner, 0, Math.PI * 2);
  ctx.fillStyle = '#fffdf7';
  ctx.fill();
  ctx.fillStyle = '#1e2b22';
  ctx.textAlign = 'center';
  ctx.font = '700 20px Georgia, "Times New Roman", serif';
  ctx.fillText(formatShort(total), cx, cy - 4);
  ctx.font = '11px system-ui, -apple-system, "Segoe UI", sans-serif';
  ctx.fillStyle = '#5c6656';
  ctx.fillText('spent + saved', cx, cy + 14);
}
