// chart-pillar-bars.js — draws planned vs spent bars, one pair per pillar.
// Planned is the pale bar behind; spent is the pillar-coloured bar in front.
// An over-plan bar is marked with a terracotta tick and the word "over".
import { fitCanvas, formatShort } from './render-helpers.js';

export function drawPillarBars(canvas, pillars) {
  const { ctx, width, height } = fitCanvas(canvas);
  const padLeft = 92;
  const padRight = 84;
  const padTop = 8;
  const padBottom = 26;
  const plotWidth = width - padLeft - padRight;
  const plotHeight = height - padTop - padBottom;
  const maxValue = Math.max(...pillars.map((p) => Math.max(p.planned, p.spent)));
  const rowHeight = plotHeight / pillars.length;
  const barHeight = 13;
  ctx.clearRect(0, 0, width, height);
  ctx.font = '13px system-ui, -apple-system, "Segoe UI", sans-serif';
  ctx.textBaseline = 'middle';
  pillars.forEach((pillar, i) => {
    const y = padTop + i * rowHeight;
    const centre = y + rowHeight / 2;
    // Pillar name.
    ctx.fillStyle = '#1e2b22';
    ctx.textAlign = 'right';
    ctx.fillText(pillar.name, padLeft - 10, centre);
    // Planned bar (pale).
    const plannedWidth = (pillar.planned / maxValue) * plotWidth;
    ctx.fillStyle = '#e7dcc4';
    ctx.fillRect(padLeft, centre - barHeight - 2, plannedWidth, barHeight);
    // Spent bar (pillar colour).
    const spentWidth = (pillar.spent / maxValue) * plotWidth;
    ctx.fillStyle = pillar.colour;
    ctx.fillRect(padLeft, centre + 2, spentWidth, barHeight);
    // Values at the bar ends.
    ctx.fillStyle = '#5c6656';
    ctx.textAlign = 'left';
    ctx.font = '12px system-ui, -apple-system, "Segoe UI", sans-serif';
    ctx.fillText(`plan ${formatShort(pillar.planned)}`, padLeft + plannedWidth + 6, centre - 8);
    const over = pillar.spent > pillar.planned;
    ctx.fillStyle = over ? '#b3401f' : '#1e2b22';
    ctx.font = '600 12px system-ui, -apple-system, "Segoe UI", sans-serif';
    ctx.fillText(`spent ${formatShort(pillar.spent)}${over ? ' — over' : ''}`, padLeft + spentWidth + 6, centre + 8);
    ctx.font = '13px system-ui, -apple-system, "Segoe UI", sans-serif';
  });
  // Legend.
  ctx.fillStyle = '#5c6656';
  ctx.textAlign = 'left';
  ctx.font = '12px system-ui, -apple-system, "Segoe UI", sans-serif';
  ctx.fillText('Pale bar = planned · coloured bar = spent', padLeft, height - 8);
}
