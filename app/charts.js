// charts.js — semua grafik digambar sendiri sebagai SVG, tanpa library eksternal.
// Tiga pembangun: barChart, lineChart, dan horizontalBarChart. Warna mengikuti palet NusaData.
const EMERALD = "#0b6e4f";
const EMERALD_DEEP = "#084d37";
const GOLD = "#c98a1b";
const RED = "#a33b2e";
const GRID = "#e3dcc4";
const MUTED = "#5c6b62";

function esc(text) {
  return String(text).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

function niceTicks(max, count = 4) {
  const step = max / count;
  const ticks = [];
  for (let i = 0; i <= count; i++) ticks.push(step * i);
  return ticks;
}

function axisLabels(labels, x0, width, y, step, centered = true) {
  const offset = centered ? step / 2 : 0;
  return labels.map((label, i) => `<text x="${(x0 + step * i + offset).toFixed(1)}" y="${y}" text-anchor="middle" font-size="11" fill="${MUTED}">${esc(label)}</text>`).join("");
}

export function barChart({ labels, values, height = 260, width = 640, unit = "", highlightLast = true, format = (v) => v.toLocaleString("id-ID") }) {
  const padL = 52, padR = 12, padT = 18, padB = 30;
  const innerW = width - padL - padR;
  const innerH = height - padT - padB;
  const max = Math.max(...values.map(Math.abs)) * 1.12;
  const min = Math.min(0, ...values);
  const span = max - min;
  const yFor = (v) => padT + innerH - ((v - min) / span) * innerH;
  const slot = innerW / values.length;
  const barW = Math.min(52, slot * 0.62);
  const ticks = niceTicks(max, 4);
  let svg = `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="Diagram batang">`;
  ticks.forEach((t) => {
    const y = yFor(t);
    svg += `<line x1="${padL}" y1="${y.toFixed(1)}" x2="${width - padR}" y2="${y.toFixed(1)}" stroke="${GRID}" stroke-width="1"/>`;
    svg += `<text x="${padL - 8}" y="${(y + 4).toFixed(1)}" text-anchor="end" font-size="11" fill="${MUTED}">${format(t)}</text>`;
  });
  svg += `<line x1="${padL}" y1="${yFor(0).toFixed(1)}" x2="${width - padR}" y2="${yFor(0).toFixed(1)}" stroke="${MUTED}" stroke-width="1.2"/>`;
  values.forEach((v, i) => {
    const x = padL + slot * i + (slot - barW) / 2;
    const y = yFor(Math.max(v, 0));
    const h = Math.abs(yFor(v) - yFor(0));
    const fill = v < 0 ? RED : highlightLast && i === values.length - 1 ? GOLD : EMERALD;
    svg += `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${barW.toFixed(1)}" height="${Math.max(h, 2).toFixed(1)}" rx="4" fill="${fill}"><title>${esc(labels[i])}: ${format(v)}${unit ? " " + unit : ""}</title></rect>`;
    svg += `<text x="${(x + barW / 2).toFixed(1)}" y="${(y - 6).toFixed(1)}" text-anchor="middle" font-size="11.5" font-weight="700" fill="${EMERALD_DEEP}">${format(v)}</text>`;
  });
  svg += axisLabels(labels, padL, innerW, height - 8, slot);
  svg += "</svg>";
  return svg;
}

export function lineChart({ labels, values, height = 260, width = 640, unit = "", format = (v) => v.toLocaleString("id-ID") }) {
  const padL = 52, padR = 16, padT = 20, padB = 30;
  const innerW = width - padL - padR;
  const innerH = height - padT - padB;
  const max = Math.max(...values) * 1.15;
  const min = Math.min(0, ...values) - Math.max(...values) * 0.08;
  const span = max - min || 1;
  const xFor = (i) => padL + (innerW * i) / (values.length - 1);
  const yFor = (v) => padT + innerH - ((v - min) / span) * innerH;
  const ticks = niceTicks(max, 4);
  const points = values.map((v, i) => `${xFor(i).toFixed(1)},${yFor(v).toFixed(1)}`).join(" ");
  let svg = `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="Diagram garis">`;
  ticks.forEach((t) => {
    const y = yFor(t);
    svg += `<line x1="${padL}" y1="${y.toFixed(1)}" x2="${width - padR}" y2="${y.toFixed(1)}" stroke="${GRID}" stroke-width="1"/>`;
    svg += `<text x="${padL - 8}" y="${(y + 4).toFixed(1)}" text-anchor="end" font-size="11" fill="${MUTED}">${format(t)}</text>`;
  });
  svg += `<polyline points="${points}" fill="none" stroke="${EMERALD}" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/>`;
  values.forEach((v, i) => {
    svg += `<circle cx="${xFor(i).toFixed(1)}" cy="${yFor(v).toFixed(1)}" r="4.5" fill="#fff" stroke="${EMERALD_DEEP}" stroke-width="2"><title>${esc(labels[i])}: ${format(v)}${unit ? " " + unit : ""}</title></circle>`;
    svg += `<text x="${xFor(i).toFixed(1)}" y="${(yFor(v) - 10).toFixed(1)}" text-anchor="middle" font-size="11.5" font-weight="700" fill="${EMERALD_DEEP}">${format(v)}</text>`;
  });
  svg += axisLabels(labels, padL, innerW, height - 8, innerW / (values.length - 1), false);
  svg += "</svg>";
  return svg;
}

export function horizontalBarChart({ rows, height = 300, width = 640, unit = "", format = (v) => v.toLocaleString("id-ID") }) {
  const padL = 168, padR = 64, padT = 10, padB = 10;
  const innerW = width - padL - padR;
  const innerH = height - padT - padB;
  const max = Math.max(...rows.map((r) => r.value)) * 1.08;
  const slot = innerH / rows.length;
  const barH = Math.min(22, slot * 0.55);
  let svg = `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="Diagram batang horizontal">`;
  rows.forEach((row, i) => {
    const y = padT + slot * i + (slot - barH) / 2;
    const w = (row.value / max) * innerW;
    svg += `<text x="${padL - 10}" y="${(y + barH / 2 + 4).toFixed(1)}" text-anchor="end" font-size="12.5" fill="#16211b">${esc(row.label)}</text>`;
    svg += `<rect x="${padL}" y="${y.toFixed(1)}" width="${Math.max(w, 2).toFixed(1)}" height="${barH}" rx="4" fill="${i === 0 ? GOLD : EMERALD}"><title>${esc(row.label)}: ${format(row.value)}${unit ? " " + unit : ""}</title></rect>`;
    svg += `<text x="${(padL + w + 8).toFixed(1)}" y="${(y + barH / 2 + 4).toFixed(1)}" font-size="12.5" font-weight="700" fill="${EMERALD_DEEP}">${format(row.value)}</text>`;
  });
  svg += "</svg>";
  return svg;
}
