/**
 * Renderizador ligero de gráficos SVG responsivos y accesibles para ClarasFin.
 * Cero dependencias externas, nitidez vectorial perfecta en retina e impresión PDF.
 */

function escapeXml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

/**
 * Gráfico de barras apiladas con línea opcional (ej. Capital + Intereses + Poder Adquisitivo Real).
 */
export function renderStackedBarChart(container, {
  title,
  ariaDesc,
  data, // [{ label, partA, partB, lineValue? }]
  labelA = "Aportado",
  labelB = "Intereses",
  labelLine = null,
  formatVal = (v) => String(v)
}) {
  if (!container || !data || data.length === 0) return;

  // Reducir densidad si hay demasiados puntos para mantener legibilidad
  const maxBars = 20;
  let points = data;
  if (data.length > maxBars) {
    const step = Math.ceil(data.length / maxBars);
    points = data.filter((_, i) => i % step === 0 || i === data.length - 1);
  }

  const width = 680;
  const height = 290;
  const pad = { top: 24, right: 20, bottom: 38, left: 74 };
  const plotW = width - pad.left - pad.right;
  const plotH = height - pad.top - pad.bottom;

  const maxY = Math.max(
    1,
    ...points.map((d) => Math.max((d.partA || 0) + (d.partB || 0), d.lineValue || 0))
  ) * 1.08;

  const yTicks = 4;
  const gridLines = [];
  for (let i = 0; i <= yTicks; i++) {
    const val = (maxY / yTicks) * i;
    const y = pad.top + plotH - (val / maxY) * plotH;
    gridLines.push(`
      <line x1="${pad.left}" y1="${y.toFixed(1)}" x2="${width - pad.right}" y2="${y.toFixed(1)}" class="chart-grid" />
      <text x="${pad.left - 8}" y="${(y + 4).toFixed(1)}" text-anchor="end" class="chart-axis-label">${escapeXml(formatVal(val))}</text>
    `);
  }

  const slotW = plotW / points.length;
  const barW = Math.max(6, Math.min(30, slotW * 0.64));

  const bars = [];
  const xLabels = [];
  const lineCoords = [];

  points.forEach((d, idx) => {
    const cx = pad.left + slotW * idx + slotW / 2;
    const x = cx - barW / 2;

    const hA = ((d.partA || 0) / maxY) * plotH;
    const hB = ((d.partB || 0) / maxY) * plotH;
    const yA = pad.top + plotH - hA;
    const yB = yA - hB;

    const tooltip = `${d.label}: ${labelA} ${formatVal(d.partA || 0)} · ${labelB} ${formatVal(d.partB || 0)}` +
      (labelLine && d.lineValue != null ? ` · ${labelLine} ${formatVal(d.lineValue)}` : "");

    bars.push(`
      <g class="chart-bar-group">
        <title>${escapeXml(tooltip)}</title>
        <rect x="${x.toFixed(1)}" y="${yA.toFixed(1)}" width="${barW.toFixed(1)}" height="${Math.max(0, hA).toFixed(1)}" rx="2" class="chart-series-a" />
        <rect x="${x.toFixed(1)}" y="${yB.toFixed(1)}" width="${barW.toFixed(1)}" height="${Math.max(0, hB).toFixed(1)}" rx="2" class="chart-series-b" />
      </g>
    `);

    if (labelLine && d.lineValue != null) {
      const ly = pad.top + plotH - (d.lineValue / maxY) * plotH;
      lineCoords.push(`${cx.toFixed(1)},${ly.toFixed(1)}`);
    }

    // Mostrar etiquetas X sin solapamiento
    const labelEvery = points.length > 12 ? 2 : 1;
    if (idx % labelEvery === 0 || idx === points.length - 1) {
      xLabels.push(`<text x="${cx.toFixed(1)}" y="${height - 12}" text-anchor="middle" class="chart-axis-label">${escapeXml(d.label)}</text>`);
    }
  });

  const lineSvg = lineCoords.length > 1
    ? `<polyline fill="none" points="${lineCoords.join(" ")}" class="chart-series-line" />`
    : "";

  const legendItems = [
    `<span class="legend-item"><span class="legend-swatch swatch-a"></span>${escapeXml(labelA)}</span>`,
    `<span class="legend-item"><span class="legend-swatch swatch-b"></span>${escapeXml(labelB)}</span>`
  ];
  if (labelLine) {
    legendItems.push(`<span class="legend-item"><span class="legend-swatch swatch-line"></span>${escapeXml(labelLine)}</span>`);
  }

  container.innerHTML = `
    <div class="chart-header">
      <span class="chart-title">${escapeXml(title)}</span>
      <div class="chart-legend">${legendItems.join("")}</div>
    </div>
    <svg viewBox="0 0 ${width} ${height}" class="chart-svg" role="img" aria-label="${escapeXml(title)}">
      <title>${escapeXml(title)}</title>
      <desc>${escapeXml(ariaDesc || title)}</desc>
      ${gridLines.join("")}
      ${bars.join("")}
      ${lineSvg}
      ${xLabels.join("")}
    </svg>
  `;
}

/**
 * Barra horizontal segmentada proporcional (ideal para Presupuesto 50/30/20, Margen/Costos, Desglose Tarifa).
 */
export function renderBreakdownBar(container, { title, segments, formatVal = (v) => String(v) }) {
  if (!container || !segments || segments.length === 0) return;
  const total = segments.reduce((acc, s) => acc + Math.max(0, s.value), 0) || 1;

  const barHtml = segments
    .filter((s) => s.value > 0)
    .map((s) => {
      const pct = (s.value / total) * 100;
      return `<div class="breakdown-seg ${s.toneClass || "tone-primary"}" style="flex-basis: ${pct.toFixed(2)}%" title="${escapeXml(s.label)}: ${escapeXml(formatVal(s.value))} (${pct.toFixed(1)}%)"></div>`;
    })
    .join("");

  const legendHtml = segments
    .map((s) => {
      const pct = total > 0 ? (Math.max(0, s.value) / total) * 100 : 0;
      return `
        <div class="breakdown-row">
          <span class="breakdown-label"><span class="legend-swatch ${s.toneClass || "tone-primary"}"></span>${escapeXml(s.label)}</span>
          <span class="breakdown-val"><strong>${escapeXml(formatVal(s.value))}</strong> <span class="muted">(${pct.toFixed(1)}%)</span></span>
        </div>
      `;
    })
    .join("");

  container.innerHTML = `
    <div class="chart-header">
      <span class="chart-title">${escapeXml(title)}</span>
    </div>
    <div class="breakdown-track" role="img" aria-label="${escapeXml(title)}">${barHtml}</div>
    <div class="breakdown-list">${legendHtml}</div>
  `;
}
