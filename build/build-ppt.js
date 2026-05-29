const pptxgen = require("pptxgenjs");
const React = require("react");
const ReactDOMServer = require("react-dom/server");
const sharp = require("sharp");
const C = require("./content.js");

const COL = { dark: "1A1A2E", primary: "065A82", teal: "1C7293", accent: "02C39A",
  lightBg: "F0F7F4", white: "FFFFFF", text: "2D3436", muted: "636E72",
  amber: "F9A825", red: "E74C3C", green: "27AE60", tableBg: "EBF5FB" };

const mkShadow = () => ({ type: "outer", color: "000000", blur: 4, offset: 2, angle: 135, opacity: 0.10 });

function renderIconSvg(IconComponent, color, size = 256) {
  return ReactDOMServer.renderToStaticMarkup(React.createElement(IconComponent, { color, size: String(size) }));
}
async function iconToBase64Png(IconComponent, color, size = 256) {
  const svg = renderIconSvg(IconComponent, color, size);
  const buf = await sharp(Buffer.from(svg)).png().toBuffer();
  return "image/png;base64," + buf.toString("base64");
}

async function build() {
  const pres = new pptxgen();
  pres.layout = "LAYOUT_16x9";
  pres.author = "NEFT Team";
  pres.title = C.cover.main;

  const { FaRoute, FaTruck, FaBolt, FaBrain, FaChartBar, FaLightbulb, FaBalanceScale, FaSearch, FaLayerGroup, FaClock, FaEye, FaCogs } = require("react-icons/fa");
  const icons = {
    route: await iconToBase64Png(FaRoute, "#FFFFFF"), truck: await iconToBase64Png(FaTruck, "#FFFFFF"),
    bolt: await iconToBase64Png(FaBolt, "#FFFFFF"), brain: await iconToBase64Png(FaBrain, COL.primary),
    chart: await iconToBase64Png(FaChartBar, COL.primary), bulb: await iconToBase64Png(FaLightbulb, COL.amber),
    balance: await iconToBase64Png(FaBalanceScale, COL.teal), search: await iconToBase64Png(FaSearch, COL.teal),
    layer: await iconToBase64Png(FaLayerGroup, "#FFFFFF"), clock: await iconToBase64Png(FaClock, "#FFFFFF"),
    eye: await iconToBase64Png(FaEye, "#FFFFFF"), cogs: await iconToBase64Png(FaCogs, "#FFFFFF"),
  };

  const hdr = (s, t) => { s.addShape(pres.shapes.RECTANGLE, { x: 0, y: 0, w: 10, h: 0.04, fill: { color: COL.accent } });
    s.addText(t, { x: 0.7, y: 0.25, w: 8.6, h: 0.55, fontSize: 24, fontFace: "Arial Black", color: COL.dark, bold: true, margin: 0 });
    s.addShape(pres.shapes.RECTANGLE, { x: 0.7, y: 0.8, w: 1.2, h: 0.03, fill: { color: COL.accent } }); };

  // ===== S1: Cover =====
  {
    const s = pres.addSlide(); s.background = { color: COL.dark };
    s.addShape(pres.shapes.RECTANGLE, { x: 0, y: 0, w: 10, h: 0.04, fill: { color: COL.accent } });
    s.addImage({ data: icons.route, x: 0.7, y: 1.0, w: 0.6, h: 0.6 });
    s.addImage({ data: icons.truck, x: 1.4, y: 1.0, w: 0.6, h: 0.6 });
    s.addImage({ data: icons.bolt, x: 2.1, y: 1.0, w: 0.6, h: 0.6 });
    s.addText(C.cover.main, { x: 0.7, y: 1.8, w: 8.6, h: 0.8, fontSize: 44, fontFace: "Arial Black", color: COL.white, bold: true, margin: 0 });
    s.addText(C.cover.subtitle, { x: 0.7, y: 2.5, w: 8.6, h: 0.6, fontSize: 28, fontFace: "Microsoft YaHei", color: COL.accent, margin: 0 });
    s.addText(C.cover.desc, { x: 0.7, y: 3.2, w: 8.6, h: 0.5, fontSize: 16, color: COL.muted, margin: 0 });
    s.addShape(pres.shapes.RECTANGLE, { x: 0, y: 4.6, w: 10, h: 1.025, fill: { color: "222244" } });
    s.addText([{ text: "小组成员：" + C.cover.members, options: { breakLine: true, fontSize: 13, color: COL.muted } },
      { text: "指导老师：" + C.cover.advisor, options: { fontSize: 13, color: COL.muted } }],
      { x: 0.7, y: 4.7, w: 8.6, h: 0.8, fontFace: "Calibri", margin: 0 });
  }

  // ===== S2: Problem =====
  {
    const s = pres.addSlide(); s.background = { color: COL.white };
    hdr(s, C.problem.header);
    s.addText(C.problem.core, { x: 0.7, y: 0.95, w: 8.6, h: 0.4, fontSize: 14, color: COL.muted, italic: true, margin: 0 });
    const ly = C.problem.layers, cw = 2.7, ch = 3.3;
    for (let i = 0; i < ly.length; i++) {
      const cx = 0.7 + i * 3.0, cy = 1.5;
      s.addShape(pres.shapes.RECTANGLE, { x: cx, y: cy, w: cw, h: ch, fill: { color: COL.lightBg }, shadow: mkShadow() });
      s.addShape(pres.shapes.RECTANGLE, { x: cx, y: cy, w: cw, h: 0.04, fill: { color: i === 0 ? COL.primary : i === 1 ? COL.teal : COL.accent } });
      const ik = [icons.route, icons.bolt, icons.brain][i];
      s.addImage({ data: ik, x: cx + 0.15, y: cy + 0.2, w: 0.35, h: 0.35 });
      s.addText(ly[i].title, { x: cx + 0.6, y: cy + 0.2, w: cw - 0.8, h: 0.35, fontSize: 15, fontFace: "Arial Black", color: COL.dark, bold: true, valign: "middle", margin: 0 });
      s.addText(ly[i].desc, { x: cx + 0.2, y: cy + 0.7, w: cw - 0.4, h: ch - 0.9, fontSize: 12, color: COL.text, margin: 0 });
    }
  }

  // ===== S3: Architecture (4 layers) =====
  {
    const s = pres.addSlide(); s.background = { color: COL.white };
    hdr(s, C.architecture.header);
    const arch = C.architecture.layers;
    const layH = 0.95, gap = 0.15, startY = 1.1;
    const iconMap = [icons.eye, icons.clock, icons.cogs, icons.route];
    const colors = [COL.accent, COL.teal, COL.primary, COL.dark];
    for (let i = 0; i < arch.length; i++) {
      const y = startY + i * (layH + gap);
      s.addShape(pres.shapes.RECTANGLE, { x: 0.5, y, w: 9.0, h: layH, fill: { color: i % 2 === 0 ? COL.lightBg : COL.white }, shadow: mkShadow() });
      s.addShape(pres.shapes.RECTANGLE, { x: 0.5, y, w: 0.06, h: layH, fill: { color: colors[i] } });
      s.addImage({ data: iconMap[i], x: 0.7, y: y + 0.2, w: 0.35, h: 0.35 });
      s.addText(arch[i].name, { x: 1.2, y: y + 0.1, w: 2.0, h: 0.35, fontSize: 14, fontFace: "Arial Black", color: colors[i], bold: true, margin: 0 });
      s.addText(arch[i].desc, { x: 1.2, y: y + 0.45, w: 8.0, h: 0.4, fontSize: 11, color: COL.text, margin: 0 });
    }
    s.addText("完整闭环：世界模型 → 决策引擎 → 仿真引擎驱动 → 可视化展示", {
      x: 0.7, y: 5.0, w: 8.6, h: 0.35, fontSize: 12, color: COL.teal, italic: true, align: "center", margin: 0 });
  }

  // ===== S4: Design + Strategy Framework =====
  {
    const s = pres.addSlide(); s.background = { color: COL.white };
    hdr(s, C.design.header);
    s.addText(C.design.core, { x: 0.7, y: 0.95, w: 8.6, h: 0.4, fontSize: 12, color: COL.muted, italic: true, margin: 0 });
    const cats = C.design.categories;
    const pos = [{ x: 0.5, y: 1.5 }, { x: 5.4, y: 1.5 }, { x: 0.5, y: 3.5 }, { x: 5.4, y: 3.5 }];
    for (let i = 0; i < 4; i++) {
      const px = pos[i].x, py = pos[i].y, cw = 4.1, ch = 1.8;
      s.addShape(pres.shapes.RECTANGLE, { x: px, y: py, w: cw, h: ch, fill: { color: COL.lightBg }, shadow: mkShadow() });
      s.addShape(pres.shapes.RECTANGLE, { x: px, y: py, w: 0.06, h: ch, fill: { color: cats[i].color } });
      s.addText(cats[i].title, { x: px + 0.2, y: py + 0.1, w: cw - 0.4, h: 0.35, fontSize: 14, fontFace: "Arial Black", color: cats[i].color, bold: true, margin: 0 });
      const items = cats[i].items.map((it, j) => ({ text: it, options: { bullet: true, breakLine: j < cats[i].items.length - 1, fontSize: 11, fontFace: "Consolas", color: COL.text } }));
      s.addText(items, { x: px + 0.2, y: py + 0.5, w: cw - 0.4, h: 0.85, margin: 0, paraSpaceAfter: 2 });
      s.addText(cats[i].note, { x: px + 0.2, y: py + 1.4, w: cw - 0.4, h: 0.3, fontSize: 10, color: COL.muted, italic: true, margin: 0 });
    }
  }

  // ===== S5: Results Compare =====
  {
    const s = pres.addSlide(); s.background = { color: COL.white };
    hdr(s, C.resultsCompare.header);
    s.addText(C.resultsCompare.sub, { x: 0.7, y: 0.95, w: 8.6, h: 0.3, fontSize: 12, color: COL.muted, italic: true, margin: 0 });
    const hdrStyle = { fill: { color: COL.primary }, color: COL.white, bold: true, fontSize: 12, fontFace: "Calibri", align: "center", valign: "middle" };
    const cell = { fontSize: 12, fontFace: "Calibri", color: COL.text, align: "center", valign: "middle" };
    const bestCell = { fontSize: 12, fontFace: "Calibri", color: COL.teal, bold: true, align: "center", valign: "middle" };
    const rows = [
      C.resultsCompare.headers.map(h => ({ text: h, options: { ...hdrStyle, align: h === "策略" ? "left" : "center" } })),
      ...C.resultsCompare.rows.map((r, i) => [
        { text: r[0], options: { ...cell, align: "left", bold: i === 0 } },
        { text: r[1], options: i === 0 ? bestCell : i === 4 ? { ...cell, color: COL.red } : cell },
        { text: r[2], options: i === 0 ? bestCell : cell },
      ]),
    ];
    s.addTable(rows, { x: 0.5, y: 1.4, w: 9.0, colW: [3.6, 2.7, 2.7], border: { pt: 0.5, color: "D5D8DC" } });
    s.addShape(pres.shapes.RECTANGLE, { x: 0.7, y: 4.1, w: 8.6, h: 0.55, fill: { color: COL.accent, transparency: 85 } });
    s.addText(C.resultsCompare.insight, { x: 0.7, y: 4.1, w: 8.6, h: 0.55, fontSize: 11, color: COL.teal, italic: true, align: "center", valign: "middle", margin: 0 });
  }

  // ===== S6: Scale Comparison =====
  {
    const s = pres.addSlide(); s.background = { color: COL.white };
    hdr(s, C.resultsScale.header);
    s.addText(C.resultsScale.sub, { x: 0.7, y: 0.95, w: 8.6, h: 0.3, fontSize: 12, color: COL.muted, italic: true, margin: 0 });
    const sc = C.resultsScale.scales;
    for (let i = 0; i < 3; i++) {
      const cx = 0.5 + i * 3.1, cy = 1.4, sw = 2.8, sh = 2.8;
      const bar = [COL.primary, COL.teal, COL.accent][i];
      s.addShape(pres.shapes.RECTANGLE, { x: cx, y: cy, w: sw, h: sh, fill: { color: COL.lightBg }, shadow: mkShadow() });
      s.addShape(pres.shapes.RECTANGLE, { x: cx, y: cy, w: sw, h: 0.04, fill: { color: bar } });
      s.addText(sc[i].label, { x: cx + 0.2, y: cy + 0.15, w: sw - 0.4, h: 0.35, fontSize: 18, fontFace: "Arial Black", color: COL.dark, bold: true, margin: 0 });
      s.addText(sc[i].config, { x: cx + 0.2, y: cy + 0.55, w: sw - 0.4, h: 0.3, fontSize: 11, color: COL.muted, margin: 0 });
      s.addShape(pres.shapes.RECTANGLE, { x: cx + 0.2, y: cy + 0.9, w: sw - 0.4, h: 0.01, fill: { color: "D5D8DC" } });
      s.addText("最佳策略", { x: cx + 0.2, y: cy + 1.05, w: sw - 0.4, h: 0.25, fontSize: 10, color: COL.muted, margin: 0 });
      s.addText(sc[i].best, { x: cx + 0.2, y: cy + 1.3, w: sw - 0.4, h: 0.35, fontSize: 16, fontFace: "Consolas", color: bar, bold: true, margin: 0 });
      s.addText("总分 " + sc[i].score, { x: cx + 0.2, y: cy + 1.65, w: sw - 0.4, h: 0.3, fontSize: 13, fontFace: "Arial Black", color: COL.dark, margin: 0 });
      s.addText(sc[i].insight, { x: cx + 0.2, y: cy + 2.0, w: sw - 0.4, h: 0.6, fontSize: 11, color: COL.text, margin: 0 });
    }
    s.addShape(pres.shapes.RECTANGLE, { x: 0.7, y: 4.6, w: 8.6, h: 0.45, fill: { color: COL.accent, transparency: 85 } });
    s.addText(C.resultsScale.insight, { x: 0.7, y: 4.6, w: 8.6, h: 0.45, fontSize: 11, color: COL.teal, italic: true, align: "center", valign: "middle", margin: 0 });
  }

  // ===== S7: Gurobi =====
  {
    const s = pres.addSlide(); s.background = { color: COL.white };
    hdr(s, C.resultsGurobi.header);
    s.addText(C.resultsGurobi.sub, { x: 0.7, y: 0.95, w: 8.6, h: 0.3, fontSize: 12, color: COL.muted, italic: true, margin: 0 });
    const hdrStyle = { fill: { color: COL.primary }, color: COL.white, bold: true, fontSize: 12, fontFace: "Calibri", align: "center", valign: "middle" };
    const cell = { fontSize: 12, fontFace: "Calibri", color: COL.text, align: "center", valign: "middle" };
    const rows = [
      C.resultsGurobi.headers.map(h => ({ text: h, options: hdrStyle })),
      ...C.resultsGurobi.rows.map((r, i) => [
        { text: r[0], options: { ...cell, bold: true } },
        { text: r[1], options: cell },
        { text: r[2], options: { ...cell, color: COL.teal, bold: true } },
        { text: r[3], options: r[3].includes("✅") ? { ...cell, color: COL.green, bold: true } : { ...cell, color: COL.muted } },
      ]),
    ];
    s.addTable(rows, { x: 0.5, y: 1.4, w: 9.0, colW: [2.0, 2.0, 2.5, 2.5], border: { pt: 0.5, color: "D5D8DC" } });
    s.addShape(pres.shapes.RECTANGLE, { x: 0.5, y: 3.6, w: 9.0, h: 0.65, fill: { color: COL.accent, transparency: 85 } });
    s.addText(C.resultsGurobi.insight, { x: 0.7, y: 3.65, w: 8.6, h: 0.55, fontSize: 12, color: COL.teal, italic: true, align: "center", valign: "middle", margin: 0 });
  }

  // ===== S8: Demo placeholder =====
  // (演示环节不用 PPT 页，直接浏览器跑)

  // ===== S9: Reflections =====
  {
    const s = pres.addSlide(); s.background = { color: COL.white };
    hdr(s, C.reflections.header);
    const items = C.reflections.items;
    const iconMap = [icons.balance, icons.search, icons.bulb];
    for (let i = 0; i < items.length; i++) {
      const cx = 0.5 + i * 3.0, cy = 1.3, rw = 2.7, rh = 2.8;
      s.addShape(pres.shapes.RECTANGLE, { x: cx, y: cy, w: rw, h: rh, fill: { color: COL.lightBg }, shadow: mkShadow() });
      s.addImage({ data: iconMap[i], x: cx + 0.2, y: cy + 0.2, w: 0.4, h: 0.4 });
      s.addText(items[i].title, { x: cx + 0.2, y: cy + 0.7, w: rw - 0.4, h: 0.4, fontSize: 14, fontFace: "Arial Black", color: COL.dark, bold: true, margin: 0 });
      s.addText(items[i].body, { x: cx + 0.2, y: cy + 1.15, w: rw - 0.4, h: 1.4, fontSize: 11, color: COL.text, margin: 0 });
    }
  }

  // ===== S10: Summary =====
  {
    const s = pres.addSlide(); s.background = { color: COL.dark };
    s.addShape(pres.shapes.RECTANGLE, { x: 0, y: 0, w: 10, h: 0.04, fill: { color: COL.accent } });
    s.addText(C.ending.thanks, { x: 0.7, y: 1.0, w: 8.6, h: 0.9, fontSize: 48, fontFace: "Microsoft YaHei", color: COL.white, bold: true, align: "center", margin: 0 });
    s.addText(C.ending.qa, { x: 0.7, y: 1.8, w: 8.6, h: 0.5, fontSize: 20, color: COL.accent, align: "center", margin: 0 });

    s.addShape(pres.shapes.RECTANGLE, { x: 0.7, y: 2.6, w: 8.6, h: 1.8, fill: { color: "222244" } });
    const lines = C.ending.items.map((t, i) => ({ text: t, options: { color: COL.muted, fontSize: 14, breakLine: i < C.ending.items.length - 1 } }));
    s.addText(lines, { x: 1.0, y: 2.8, w: 8.0, h: 1.4, fontFace: "Calibri", margin: 0, paraSpaceAfter: 8 });
  }

  const outPath = "E:\\Ufolder\\Current\\ActionSys\\Hgclass\\DF_TSem\\PPT\\NEFT_Defense_v3.pptx";
  await pres.writeFile({ fileName: outPath });
  console.log("OK -> " + outPath);
}
build().catch(e => { console.error(e); process.exit(1); });
