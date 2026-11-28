// chart-savings-line.js — draws the total-savings line, January–November
// 2026: the month-end total across all four goals. Points are labelled at
// January, June and November so the growth reads at a glance.
import { fitCanvas, formatShort } from './render-helpers.js';

export function drawSavingsLine(canvas, points) {
  const { ctx, width, height } = fitCanvas(canvas);
  const padLeft = 64;
  const padRight = 16;
  const padTop = 26;
  const padBottom = 30;
  const plotWidth = width - padLeft - padRight;
  const plotHeight = height - padTop - padBottom;
  const min = 0;
  const max = Math.max(...points.map((p) => p.total)) * 1.08;
  const x = (i) => padLeft + (i / (points.length - 1)) * plotWidth;
  const y = (v) => padTop + plotHeight - ((v - min) / (max - min)) * plotHeight;
  ctx.clearRect(0, 0, width, height);
  ctx.font = '12px system-ui, -apple-system, "Segoe UI", sans-serif';
  ctx.textBaseline = 'middle';
  // Gridlines + y labels.
  ctx.strokeStyle = '#e7dcc4';
  ctx.fillStyle = '#5c6656';
  ctx.lineWidth = 1;
  for (let step = 0; step <= 4; step++) {
    const value = (max / 4) * step;
    const gy = y(value);
    ctx.beginPath();
    ctx.moveTo(padLeft, gy);
    ctx.lineTo(width - padRight, gy);
    ctx.stroke();
    ctx.textAlign = 'right';
    ctx.fillText(formatShort(value), padLeft - 8, gy);
  }
  // Area + line.
  ctx.beginPath();
  points.forEach((p, i) => { if (i === 0) ctx.moveTo(x(i), y(p.total)); else ctx.lineTo(x(i), y(p.total)); });
  ctx.strokeStyle = '#b98a1d';
  ctx.lineWidth = 3;
  ctx.lineJoin = 'round';
  ctx.stroke();
  ctx.lineTo(x(points.length - 1), y(min));
  ctx.lineTo(x(0), y(min));
  ctx.closePath();
  ctx.fillStyle = 'rgba(185, 138, 29, 0.12)';
  ctx.fill();
  // Points + month labels.
  ctx.textAlign = 'center';
  points.forEach((p, i) => {
    ctx.beginPath();
    ctx.arc(x(i), y(p.total), 4, 0, Math.PI * 2);
    ctx.fillStyle = '#fffdf7';
    ctx.fill();
    ctx.strokeStyle = '#b98a1d';
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.fillStyle = '#5c6656';
    ctx.fillText(p.month, x(i), height - 12);
  });
  // Value labels at Jan, Jun, Nov.
  ctx.font = '600 13px system-ui, -apple-system, "Segoe UI", sans-serif';
  ctx.fillStyle = '#1e2b22';
  [0, 5, points.length - 1].forEach((i) => {
    const label = formatShort(points[i].total);
    const lx = i === 0 ? x(i) + 8 : i === points.length - 1 ? x(i) - 8 : x(i);
    ctx.textAlign = i === 0 ? 'left' : i === points.length - 1 ? 'right' : 'center';
    ctx.fillText(label, lx, y(points[i].total) - 14);
  });
}
