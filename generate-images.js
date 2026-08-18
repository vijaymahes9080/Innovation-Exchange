import { createCanvas } from "canvas";
import fs from "fs";
import path from "path";

const OUT = path.join("docs", "assets");
fs.mkdirSync(OUT, { recursive: true });

function save(canvas, name) {
  const buf = canvas.toBuffer("image/png");
  fs.writeFileSync(path.join(OUT, name), buf);
  console.log(`  -> ${name} (${(buf.length / 1024).toFixed(0)} KB)`);
}

function gradient(ctx, w, h, c1, c2, vertical = true) {
  const g = vertical
    ? ctx.createLinearGradient(0, 0, 0, h)
    : ctx.createLinearGradient(0, 0, w, 0);
  g.addColorStop(0, c1);
  g.addColorStop(1, c2);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, w, h);
}

function roundRect(ctx, x, y, w, h, r, fill, stroke) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
  if (fill) { ctx.fillStyle = fill; ctx.fill(); }
  if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = 2; ctx.stroke(); }
}

function glowCircle(ctx, cx, cy, r, color) {
  const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, r);
  g.addColorStop(0, color);
  g.addColorStop(0.5, color + "60");
  g.addColorStop(1, color + "00");
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.fill();
}

function drawDashedLine(ctx, x1, y1, x2, y2, color, width = 2) {
  ctx.beginPath();
  ctx.setLineDash([8, 6]);
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.stroke();
  ctx.setLineDash([]);
}

function drawArrow(ctx, x1, y1, x2, y2, color, width = 2) {
  const angle = Math.atan2(y2 - y1, x2 - x1);
  const len = 10;
  ctx.beginPath();
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.stroke();
  ctx.beginPath();
  ctx.fillStyle = color;
  ctx.moveTo(x2, y2);
  ctx.lineTo(x2 - len * Math.cos(angle - 0.4), y2 - len * Math.sin(angle - 0.4));
  ctx.lineTo(x2 - len * Math.cos(angle + 0.4), y2 - len * Math.sin(angle + 0.4));
  ctx.closePath();
  ctx.fill();
}

function drawNode(ctx, cx, cy, label, icon, bgColor, textColor, radius = 44) {
  ctx.save();
  ctx.shadowColor = bgColor + "80";
  ctx.shadowBlur = 20;
  roundRect(ctx, cx - radius, cy - radius, radius * 2, radius * 2, 16, bgColor, null);
  ctx.shadowBlur = 0;
  ctx.font = "bold 22px sans-serif";
  ctx.fillStyle = textColor;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(icon, cx, cy - 8);
  ctx.font = "bold 11px sans-serif";
  ctx.fillText(label, cx, cy + 18);
  ctx.restore();
}

function drawParticles(ctx, w, h, count, color) {
  for (let i = 0; i < count; i++) {
    const x = Math.random() * w;
    const y = Math.random() * h;
    const r = Math.random() * 2 + 0.5;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fillStyle = color + Math.floor(Math.random() * 80 + 40).toString(16).padStart(2, "0");
    ctx.fill();
  }
}

function drawGridLines(ctx, w, h, color, spacing = 60) {
  ctx.strokeStyle = color;
  ctx.lineWidth = 0.5;
  for (let x = 0; x <= w; x += spacing) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, h);
    ctx.stroke();
  }
  for (let y = 0; y <= h; y += spacing) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(w, y);
    ctx.stroke();
  }
}

function drawHexagon(ctx, cx, cy, size, fill, stroke) {
  ctx.beginPath();
  for (let i = 0; i < 6; i++) {
    const angle = (Math.PI / 3) * i - Math.PI / 6;
    const x = cx + size * Math.cos(angle);
    const y = cy + size * Math.sin(angle);
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.closePath();
  if (fill) { ctx.fillStyle = fill; ctx.fill(); }
  if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = 2; ctx.stroke(); }
}

function wrapText(ctx, text, x, y, maxW, lineH) {
  const words = text.split(" ");
  let line = "";
  let ly = y;
  for (const w of words) {
    const test = line + w + " ";
    if (ctx.measureText(test).width > maxW && line) {
      ctx.fillText(line.trim(), x, ly);
      line = w + " ";
      ly += lineH;
    } else {
      line = test;
    }
  }
  ctx.fillText(line.trim(), x, ly);
  return ly + lineH;
}

// =========================
// 1. HERO BANNER
// =========================
function heroBanner() {
  const W = 1280, H = 640;
  const c = createCanvas(W, H);
  const ctx = c.getContext("2d");

  gradient(ctx, W, H, "#0f0c29", "#302b63");
  gradient(ctx, W, H, "#24243e", "#0f0c29", false);
  drawGridLines(ctx, W, H, "#ffffff08", 80);
  drawParticles(ctx, W, H, 200, "#ffffff");

  glowCircle(ctx, 200, 300, 250, "#6c5ce7");
  glowCircle(ctx, 900, 200, 200, "#00cec9");
  glowCircle(ctx, 640, 500, 180, "#fd79a8");
  glowCircle(ctx, 1100, 450, 150, "#fdcb6e");

  ctx.save();
  ctx.shadowColor = "#6c5ce7";
  ctx.shadowBlur = 40;
  roundRect(ctx, 80, 80, 1120, 480, 30, "#ffffff0a", "#ffffff20");
  ctx.shadowBlur = 0;

  ctx.font = "bold 56px sans-serif";
  ctx.fillStyle = "#ffffff";
  ctx.textAlign = "center";
  ctx.fillText("Innovation Exchange", 640, 200);

  ctx.font = "22px sans-serif";
  ctx.fillStyle = "#b2bec3";
  ctx.fillText("National Innovation Infrastructure Platform", 640, 250);

  const tags = ["Students", "Companies", "Investors", "Colleges"];
  const colors = ["#6c5ce7", "#00cec9", "#fdcb6e", "#fd79a8"];
  tags.forEach((tag, i) => {
    const tx = 250 + i * 210;
    roundRect(ctx, tx, 310, 170, 50, 25, colors[i] + "30", colors[i]);
    ctx.font = "bold 16px sans-serif";
    ctx.fillStyle = colors[i];
    ctx.textAlign = "center";
    ctx.fillText(tag, tx + 85, 340);
  });

  ctx.font = "bold 18px sans-serif";
  ctx.fillStyle = "#dfe6e9";
  ctx.fillText("Where Ideas Meet Opportunity", 640, 430);

  ctx.font = "14px sans-serif";
  ctx.fillStyle = "#636e72";
  ctx.fillText("Students Build  •  Companies Discover  •  Investors Fund  •  Colleges Collaborate", 640, 480);
  ctx.restore();

  save(c, "hero_banner.png");
}

// =========================
// 2. ARCHITECTURE DIAGRAM
// =========================
function architectureDiagram() {
  const W = 1280, H = 720;
  const c = createCanvas(W, H);
  const ctx = c.getContext("2d");

  gradient(ctx, W, H, "#0a0a23", "#1a1a3e");
  drawParticles(ctx, W, H, 100, "#ffffff");

  ctx.font = "bold 30px sans-serif";
  ctx.fillStyle = "#ffffff";
  ctx.textAlign = "center";
  ctx.fillText("Ecosystem Architecture", 640, 55);

  const actors = [
    { label: "Students", icon: "🎓", color: "#6c5ce7" },
    { label: "Colleges", icon: "🏛", color: "#00cec9" },
    { label: "Companies", icon: "🏢", color: "#fdcb6e" },
    { label: "Investors", icon: "💰", color: "#fd79a8" },
  ];

  const ax = [160, 430, 700, 970];
  actors.forEach((a, i) => {
    drawNode(ctx, ax[i], 150, a.label, a.icon, a.color + "30", a.color);
  });

  roundRect(ctx, 340, 300, 600, 100, 20, "#ffffff10", "#ffffff30");
  ctx.font = "bold 20px sans-serif";
  ctx.fillStyle = "#00cec9";
  ctx.textAlign = "center";
  ctx.fillText("⚙ AI Matching & Scoring Engine", 640, 340);
  ctx.font = "13px sans-serif";
  ctx.fillStyle = "#b2bec3";
  ctx.fillText("Vector Search  •  RAG Pipelines  •  Knowledge Graph  •  NLP Discovery", 640, 370);

  actors.forEach((a, i) => {
    drawArrow(ctx, ax[i], 194, 540, 300, a.color + "cc", 2);
  });

  const outputs = [
    { label: "Verified Talent", icon: "✓", color: "#00b894", x: 160 },
    { label: "Pilot Contracts", icon: "📄", color: "#0984e3", x: 430 },
    { label: "Research Map", icon: "🔬", color: "#6c5ce7", x: 700 },
    { label: "Grant Funding", icon: "💎", color: "#e17055", x: 970 },
  ];

  outputs.forEach((o) => {
    drawArrow(ctx, 540, 400, o.x, 490, o.color + "cc", 2);
    drawNode(ctx, o.x, 560, o.label, o.icon, o.color + "25", o.color, 52);
  });

  ctx.font = "13px sans-serif";
  ctx.fillStyle = "#636e72";
  ctx.textAlign = "center";
  ctx.fillText("Multi-vector AI scoring with transparent explainability for every match", 640, 670);

  save(c, "architecture.png");
}

// =========================
// 3. KNOWLEDGE GRAPH
// =========================
function knowledgeGraph() {
  const W = 1280, H = 720;
  const c = createCanvas(W, H);
  const ctx = c.getContext("2d");

  gradient(ctx, W, H, "#0c0c1d", "#1b1464");
  drawParticles(ctx, W, H, 150, "#6c5ce7");

  ctx.font = "bold 28px sans-serif";
  ctx.fillStyle = "#ffffff";
  ctx.textAlign = "center";
  ctx.fillText("Innovation Knowledge Graph", 640, 50);

  const nodes = [
    { x: 640, y: 360, label: "AI Crop\nDisease", icon: "🌾", color: "#00b894", r: 55 },
    { x: 200, y: 180, label: "Student", icon: "👨‍🎓", color: "#6c5ce7", r: 44 },
    { x: 1080, y: 180, label: "College", icon: "🏛", color: "#00cec9", r: 44 },
    { x: 200, y: 540, label: "Company", icon: "🏢", color: "#fdcb6e", r: 44 },
    { x: 1080, y: 540, label: "Investor", icon: "💰", color: "#fd79a8", r: 44 },
    { x: 420, y: 200, label: "Research\nPaper", icon: "📄", color: "#e17055", r: 40 },
    { x: 860, y: 200, label: "Challenge", icon: "⚡", color: "#0984e3", r: 40 },
    { x: 420, y: 520, label: "Patent", icon: "📜", color: "#a29bfe", r: 40 },
    { x: 860, y: 520, label: "Funding", icon: "💎", color: "#ffeaa7", r: 40 },
  ];

  const edges = [
    [0, 1, "#6c5ce7"], [0, 2, "#00cec9"], [0, 3, "#fdcb6e"], [0, 4, "#fd79a8"],
    [0, 5, "#e17055"], [0, 6, "#0984e3"], [0, 7, "#a29bfe"], [0, 8, "#ffeaa7"],
    [1, 5, "#6c5ce780"], [2, 6, "#00cec980"], [3, 7, "#fdcb6e80"], [4, 8, "#fd79a880"],
  ];

  edges.forEach(([a, b, color]) => {
    ctx.beginPath();
    ctx.strokeStyle = color;
    ctx.lineWidth = 1.5;
    ctx.moveTo(nodes[a].x, nodes[a].y);
    ctx.lineTo(nodes[b].x, nodes[b].y);
    ctx.stroke();
  });

  nodes.forEach((n) => {
    ctx.save();
    ctx.shadowColor = n.color;
    ctx.shadowBlur = 25;
    drawHexagon(ctx, n.x, n.y, n.r, n.color + "20", n.color);
    ctx.shadowBlur = 0;
    ctx.font = `${n.r > 44 ? 26 : 22}px sans-serif`;
    ctx.fillStyle = "#ffffff";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(n.icon, n.x, n.y - 8);
    const lines = n.label.split("\n");
    ctx.font = `bold ${n.r > 44 ? 12 : 10}px sans-serif`;
    ctx.fillStyle = n.color;
    lines.forEach((line, i) => {
      ctx.fillText(line, n.x, n.y + 14 + i * 14);
    });
    ctx.restore();
  });

  ctx.font = "13px sans-serif";
  ctx.fillStyle = "#636e72";
  ctx.textAlign = "center";
  ctx.fillText("Ideas ↔ Students ↔ Colleges ↔ Companies ↔ Challenges ↔ Research ↔ Investors", 640, 680);

  save(c, "knowledge_graph.png");
}

// =========================
// 4. RAG PIPELINE
// =========================
function ragPipeline() {
  const W = 1280, H = 720;
  const c = createCanvas(W, H);
  const ctx = c.getContext("2d");

  gradient(ctx, W, H, "#0d1117", "#161b22");
  drawGridLines(ctx, W, H, "#ffffff05", 40);

  ctx.font = "bold 28px sans-serif";
  ctx.fillStyle = "#ffffff";
  ctx.textAlign = "center";
  ctx.fillText("RAG Matching Pipeline", 640, 50);

  const steps = [
    { icon: "📥", label: "Ingest", desc: "Resumes, Code,\nPatents, Papers", color: "#6c5ce7" },
    { icon: "🧬", label: "Embed", desc: "Vector\nEncoding", color: "#0984e3" },
    { icon: "🔍", label: "Search", desc: "Semantic\nRetrieval", color: "#00cec9" },
    { icon: "🧠", label: "RAG", desc: "Context\nGeneration", color: "#fdcb6e" },
    { icon: "📊", label: "Score", desc: "Multi-vector\nAnalysis", color: "#e17055" },
    { icon: "✅", label: "Match", desc: "Transparent\nExplainability", color: "#00b894" },
  ];

  steps.forEach((s, i) => {
    const sx = 90 + i * 200;
    const sy = 200;
    ctx.save();
    ctx.shadowColor = s.color;
    ctx.shadowBlur = 30;
    roundRect(ctx, sx, sy, 160, 180, 16, s.color + "15", s.color + "60");
    ctx.shadowBlur = 0;
    ctx.font = "36px sans-serif";
    ctx.textAlign = "center";
    ctx.fillStyle = "#ffffff";
    ctx.fillText(s.icon, sx + 80, sy + 55);
    ctx.font = "bold 18px sans-serif";
    ctx.fillStyle = s.color;
    ctx.fillText(s.label, sx + 80, sy + 100);
    ctx.font = "12px sans-serif";
    ctx.fillStyle = "#b2bec3";
    const lines = s.desc.split("\n");
    lines.forEach((l, li) => ctx.fillText(l, sx + 80, sy + 130 + li * 16));
    ctx.restore();

    if (i < steps.length - 1) {
      drawArrow(ctx, sx + 170, sy + 90, sx + 200, sy + 90, s.color + "80", 2);
    }
  });

  roundRect(ctx, 120, 450, 1040, 200, 16, "#ffffff08", "#ffffff15");
  ctx.font = "bold 16px sans-serif";
  ctx.fillStyle = "#fdcb6e";
  ctx.textAlign = "center";
  ctx.fillText("Example Match Explanation", 640, 485);

  ctx.font = "14px sans-serif";
  ctx.fillStyle = "#dfe6e9";
  ctx.textAlign = "left";
  wrapText(ctx, "\"High technical score due to sub-50ms YOLOv8 quantization on low-cost Jetson hardware combined with dual-spectrum foliage imagery for precision agriculture drone deployment.\"", 160, 520, 960, 22);

  ctx.font = "12px sans-serif";
  ctx.fillStyle = "#636e72";
  ctx.textAlign = "center";
  ctx.fillText("Every AI decision comes with a human-readable explanation — full transparency, zero black boxes", 640, 620);

  save(c, "rag_pipeline.png");
}

// =========================
// 5. TIMELINE
// =========================
function timeline() {
  const W = 1280, H = 560;
  const c = createCanvas(W, H);
  const ctx = c.getContext("2d");

  gradient(ctx, W, H, "#0f0f23", "#1a1a3e");
  drawParticles(ctx, W, H, 80, "#fdcb6e");

  ctx.font = "bold 28px sans-serif";
  ctx.fillStyle = "#ffffff";
  ctx.textAlign = "center";
  ctx.fillText("Innovation Journey Timeline", 640, 50);

  const phases = [
    { icon: "💡", label: "Ideate", desc: "Student submits\nproject idea", color: "#6c5ce7", x: 130 },
    { icon: "🔧", label: "Build", desc: "Code, prototype,\nresearch papers", color: "#0984e3", x: 330 },
    { icon: "📊", label: "Score", desc: "AI evaluates\nmulti-vector", color: "#00cec9", x: 530 },
    { icon: "🤝", label: "Connect", desc: "Matched with\ncompanies", color: "#fdcb6e", x: 730 },
    { icon: "🚀", label: "Scale", desc: "Funding, pilots,\npartnerships", color: "#e17055", x: 930 },
    { icon: "🌍", label: "Impact", desc: "Real-world\ndeployment", color: "#00b894", x: 1130 },
  ];

  ctx.strokeStyle = "#ffffff15";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(80, 250);
  ctx.lineTo(1200, 250);
  ctx.stroke();

  phases.forEach((p, i) => {
    const isTop = i % 2 === 0;
    const py = isTop ? 130 : 360;

    ctx.beginPath();
    ctx.arc(p.x, 250, 8, 0, Math.PI * 2);
    ctx.fillStyle = p.color;
    ctx.fill();

    drawArrow(ctx, p.x, isTop ? py + 60 : py - 50, p.x, isTop ? 242 : 258, p.color + "80", 1.5);

    ctx.save();
    ctx.shadowColor = p.color;
    ctx.shadowBlur = 20;
    roundRect(ctx, p.x - 65, py - 45, 130, 90, 12, p.color + "15", p.color + "50");
    ctx.shadowBlur = 0;
    ctx.font = "24px sans-serif";
    ctx.textAlign = "center";
    ctx.fillStyle = "#ffffff";
    ctx.fillText(p.icon, p.x, py - 12);
    ctx.font = "bold 14px sans-serif";
    ctx.fillStyle = p.color;
    ctx.fillText(p.label, p.x, py + 14);
    ctx.font = "10px sans-serif";
    ctx.fillStyle = "#b2bec3";
    p.desc.split("\n").forEach((l, li) => ctx.fillText(l, p.x, py + 30 + li * 14));
    ctx.restore();
  });

  ctx.font = "13px sans-serif";
  ctx.fillStyle = "#636e72";
  ctx.textAlign = "center";
  ctx.fillText("From ideation to real-world impact — every step tracked, scored, and connected", 640, 520);

  save(c, "timeline.png");
}

// =========================
// 6. DISCOVERY PORTAL
// =========================
function discoveryPortal() {
  const W = 1280, H = 720;
  const c = createCanvas(W, H);
  const ctx = c.getContext("2d");

  gradient(ctx, W, H, "#0a0a23", "#0f3460");
  drawGridLines(ctx, W, H, "#ffffff06", 50);

  ctx.font = "bold 28px sans-serif";
  ctx.fillStyle = "#ffffff";
  ctx.textAlign = "center";
  ctx.fillText("Enterprise Discovery Portal", 640, 50);

  roundRect(ctx, 240, 80, 800, 60, 30, "#ffffff10", "#ffffff20");
  ctx.font = "16px sans-serif";
  ctx.fillStyle = "#636e72";
  ctx.textAlign = "left";
  ctx.fillText("🔍  \"Find students working on computer vision for precision agriculture...\"", 275, 117);

  const cards = [
    { name: "Vijay Mahes", score: 86, skills: "YOLOv8 • IoT • AI/ML", badge: "🎓 Student", color: "#6c5ce7" },
    { name: "Priya Sharma", score: 91, skills: "NLP • React • Cloud", badge: "🎓 Student", color: "#00cec9" },
    { name: "Arjun Patel", score: 78, skills: "Blockchain • Solidity", badge: "🎓 Student", color: "#fdcb6e" },
    { name: "Neha Gupta", score: 94, skills: "Deep Learning • PyTorch", badge: "🎓 Student", color: "#fd79a8" },
  ];

  cards.forEach((card, i) => {
    const cx = 100 + i * 290;
    const cy = 200;
    ctx.save();
    ctx.shadowColor = card.color;
    ctx.shadowBlur = 25;
    roundRect(ctx, cx, cy, 260, 280, 16, "#ffffff0a", card.color + "40");
    ctx.shadowBlur = 0;

    ctx.font = "40px sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("👤", cx + 130, cy + 55);

    ctx.font = "bold 18px sans-serif";
    ctx.fillStyle = "#ffffff";
    ctx.fillText(card.name, cx + 130, cy + 100);

    ctx.font = "12px sans-serif";
    ctx.fillStyle = card.color;
    ctx.fillText(card.badge, cx + 130, cy + 125);

    roundRect(ctx, cx + 30, cy + 145, 200, 36, 18, card.color + "20", card.color + "50");
    ctx.font = "bold 22px sans-serif";
    ctx.fillStyle = card.color;
    ctx.fillText(`${card.score}/100`, cx + 130, cy + 170);

    ctx.font = "11px sans-serif";
    ctx.fillStyle = "#b2bec3";
    ctx.fillText(card.skills, cx + 130, cy + 210);

    const actions = ["Hire", "Sponsor", "License IP"];
    actions.forEach((a, ai) => {
      const ax = cx + 20 + ai * 80;
      const ay = cy + 235;
      roundRect(ctx, ax, ay, 72, 30, 15, card.color + "25", card.color + "60");
      ctx.font = "bold 10px sans-serif";
      ctx.fillStyle = card.color;
      ctx.textAlign = "center";
      ctx.fillText(a, ax + 36, ay + 19);
    });
    ctx.restore();
  });

  roundRect(ctx, 100, 530, 1080, 150, 16, "#ffffff05", "#ffffff10");
  ctx.font = "bold 16px sans-serif";
  ctx.fillStyle = "#00cec9";
  ctx.textAlign = "center";
  ctx.fillText("Natural Language Discovery", 640, 565);

  const filters = [
    "Agriculture AI", "Healthcare IoT", "Climate Tech",
    "EdTech", "Fintech", "Cybersecurity"
  ];
  filters.forEach((f, i) => {
    const fx = 160 + i * 170;
    roundRect(ctx, fx, 585, 150, 36, 18, "#00cec915", "#00cec940");
    ctx.font = "12px sans-serif";
    ctx.fillStyle = "#00cec9";
    ctx.textAlign = "center";
    ctx.fillText(f, fx + 75, 608);
  });

  ctx.font = "12px sans-serif";
  ctx.fillStyle = "#636e72";
  ctx.textAlign = "center";
  ctx.fillText("Hire Builder  •  Sponsor Pilot  •  Share Dataset / API  •  Offer Internship  •  Acquire / License IP", 640, 670);

  save(c, "discovery_portal.png");
}

// =========================
// 7. TECH STACK
// =========================
function techStack() {
  const W = 1280, H = 640;
  const c = createCanvas(W, H);
  const ctx = c.getContext("2d");

  gradient(ctx, W, H, "#0d1117", "#161b22");
  drawGridLines(ctx, W, H, "#ffffff04", 40);

  ctx.font = "bold 28px sans-serif";
  ctx.fillStyle = "#ffffff";
  ctx.textAlign = "center";
  ctx.fillText("Technology Stack & How It Works", 640, 50);

  const layers = [
    { label: "Frontend", items: ["React 18", "TypeScript 5", "Vite 6", "Tailwind CSS"], color: "#61dafb", y: 120 },
    { label: "Engine", items: ["Vector Search", "RAG Pipeline", "NLP Discovery", "AI Scoring"], color: "#fdcb6e", y: 260 },
    { label: "Data", items: ["Knowledge Graph", "Innovation Passport", "Skill Vectors", "Match Scores"], color: "#00cec9", y: 400 },
    { label: "Output", items: ["Talent Matches", "Pilot Contracts", "Grant Funding", "Research Maps"], color: "#00b894", y: 530 },
  ];

  layers.forEach((layer) => {
    roundRect(ctx, 60, layer.y, 200, 90, 12, layer.color + "15", layer.color + "50");
    ctx.font = "bold 16px sans-serif";
    ctx.fillStyle = layer.color;
    ctx.textAlign = "center";
    ctx.fillText(layer.label, 160, layer.y + 35);

    layer.items.forEach((item, i) => {
      const ix = 320 + i * 235;
      ctx.save();
      ctx.shadowColor = layer.color;
      ctx.shadowBlur = 15;
      roundRect(ctx, ix, layer.y + 5, 210, 80, 12, "#ffffff08", layer.color + "30");
      ctx.shadowBlur = 0;
      ctx.font = "14px sans-serif";
      ctx.fillStyle = "#ffffff";
      ctx.textAlign = "center";
      ctx.fillText(item, ix + 105, layer.y + 50);
      ctx.restore();
    });

    if (layer.y < 530) {
      drawArrow(ctx, 160, layer.y + 90, 160, layer.y + 140, "#ffffff30", 2);
      for (let i = 0; i < 4; i++) {
        drawArrow(ctx, 425 + i * 235, layer.y + 85, 425 + i * 235, layer.y + 140, layer.color + "30", 1);
      }
    }
  });

  save(c, "tech_stack.png");
}

// =========================
// 8. INVESTOR DASHBOARD
// =========================
function investorDashboard() {
  const W = 1280, H = 640;
  const c = createCanvas(W, H);
  const ctx = c.getContext("2d");

  gradient(ctx, W, H, "#0a0a23", "#1a1a3e");
  drawParticles(ctx, W, H, 100, "#fdcb6e");

  ctx.font = "bold 28px sans-serif";
  ctx.fillStyle = "#ffffff";
  ctx.textAlign = "center";
  ctx.fillText("Investor Opportunity Dashboard", 640, 50);

  const metrics = [
    { label: "Total Projects", value: "2,847", icon: "📊", color: "#6c5ce7" },
    { label: "Funded", value: "₹4.2Cr", icon: "💰", color: "#00b894" },
    { label: "Active Deals", value: "156", icon: "🤝", color: "#fdcb6e" },
    { label: "Avg Score", value: "87/100", icon: "⭐", color: "#fd79a8" },
  ];

  metrics.forEach((m, i) => {
    const mx = 80 + i * 305;
    roundRect(ctx, mx, 80, 275, 100, 12, m.color + "10", m.color + "30");
    ctx.font = "28px sans-serif";
    ctx.textAlign = "left";
    ctx.fillText(m.icon, mx + 20, 145);
    ctx.font = "bold 24px sans-serif";
    ctx.fillStyle = m.color;
    ctx.fillText(m.value, mx + 65, 130);
    ctx.font = "12px sans-serif";
    ctx.fillStyle = "#b2bec3";
    ctx.fillText(m.label, mx + 65, 155);
  });

  const deals = [
    { name: "AI Crop Health", sector: "AgriTech", stage: "MVP", amt: "₹15L", score: 91, color: "#00b894" },
    { name: "IoT Patient Monitor", sector: "HealthTech", stage: "Pilot", amt: "₹25L", score: 88, color: "#0984e3" },
    { name: "Carbon Tracker", sector: "ClimateTech", stage: "Prototype", amt: "₹40L", score: 94, color: "#6c5ce7" },
    { name: "Learning Platform", sector: "EdTech", stage: "MVP", amt: "₹10L", score: 82, color: "#fdcb6e" },
  ];

  roundRect(ctx, 80, 210, 1120, 30, 8, "#ffffff08", "#ffffff15");
  ctx.font = "bold 12px sans-serif";
  ctx.fillStyle = "#636e72";
  ctx.textAlign = "left";
  ctx.fillText("PROJECT", 100, 230);
  ctx.fillText("SECTOR", 340, 230);
  ctx.fillText("STAGE", 540, 230);
  ctx.fillText("ASKING", 700, 230);
  ctx.fillText("AI SCORE", 880, 230);

  deals.forEach((d, i) => {
    const dy = 260 + i * 80;
    ctx.save();
    ctx.shadowColor = d.color;
    ctx.shadowBlur = 10;
    roundRect(ctx, 80, dy, 1120, 65, 10, "#ffffff05", d.color + "20");
    ctx.shadowBlur = 0;

    ctx.font = "bold 16px sans-serif";
    ctx.fillStyle = "#ffffff";
    ctx.textAlign = "left";
    ctx.fillText(d.name, 100, dy + 38);

    ctx.font = "13px sans-serif";
    ctx.fillStyle = "#b2bec3";
    ctx.fillText(d.sector, 340, dy + 38);

    roundRect(ctx, 540, dy + 18, 80, 28, 14, d.color + "20", d.color + "50");
    ctx.font = "bold 11px sans-serif";
    ctx.fillStyle = d.color;
    ctx.textAlign = "center";
    ctx.fillText(d.stage, 580, dy + 37);

    ctx.textAlign = "left";
    ctx.font = "bold 16px sans-serif";
    ctx.fillStyle = "#fdcb6e";
    ctx.fillText(d.amt, 700, dy + 38);

    const barW = 120;
    roundRect(ctx, 880, dy + 25, barW, 14, 7, "#ffffff10", null);
    roundRect(ctx, 880, dy + 25, barW * (d.score / 100), 14, 7, d.color, null);
    ctx.font = "bold 11px sans-serif";
    ctx.fillStyle = "#ffffff";
    ctx.textAlign = "center";
    ctx.fillText(`${d.score}`, 880 + barW + 25, dy + 38);
    ctx.restore();
  });

  save(c, "investor_dashboard.png");
}

// =========================
// 9. STUDENT PASSPORT
// =========================
function studentPassport() {
  const W = 1280, H = 560;
  const c = createCanvas(W, H);
  const ctx = c.getContext("2d");

  gradient(ctx, W, H, "#0f0c29", "#302b63");
  drawGridLines(ctx, W, H, "#ffffff05", 60);

  ctx.font = "bold 28px sans-serif";
  ctx.fillStyle = "#ffffff";
  ctx.textAlign = "center";
  ctx.fillText("Student Innovation Passport", 640, 45);

  roundRect(ctx, 80, 80, 440, 440, 20, "#ffffff0a", "#6c5ce740");
  ctx.font = "60px sans-serif";
  ctx.textAlign = "center";
  ctx.fillText("👨‍🎓", 300, 190);
  ctx.font = "bold 24px sans-serif";
  ctx.fillStyle = "#ffffff";
  ctx.fillText("Vijay Mahes", 300, 240);
  ctx.font = "14px sans-serif";
  ctx.fillStyle = "#6c5ce7";
  ctx.fillText("PASS-IN-2026-9080", 300, 270);
  ctx.font = "12px sans-serif";
  ctx.fillStyle = "#b2bec3";
  ctx.fillText("National Institute of Technology", 300, 300);

  const stats = [
    { icon: "📁", label: "Projects", value: "8" },
    { icon: "💡", label: "Innovations", value: "5" },
    { icon: "📄", label: "Papers", value: "2" },
    { icon: "💻", label: "Repos", value: "12" },
    { icon: "📜", label: "Patents", value: "1" },
    { icon: "🏆", label: "Hackathons", value: "6" },
  ];

  stats.forEach((s, i) => {
    const col = i % 3;
    const row = Math.floor(i / 3);
    const sx = 140 + col * 130;
    const sy = 350 + row * 70;
    ctx.font = "20px sans-serif";
    ctx.textAlign = "center";
    ctx.fillText(s.icon, sx, sy);
    ctx.font = "bold 18px sans-serif";
    ctx.fillStyle = "#ffffff";
    ctx.fillText(s.value, sx, sy + 25);
    ctx.font = "10px sans-serif";
    ctx.fillStyle = "#636e72";
    ctx.fillText(s.label, sx, sy + 40);
  });

  const rightX = 580;
  ctx.font = "bold 18px sans-serif";
  ctx.fillStyle = "#00cec9";
  ctx.textAlign = "left";
  ctx.fillText("Skills & Badges", rightX, 115);

  const skills = ["AI/ML", "YOLOv8", "IoT", "RAG Pipelines", "MERN Stack", "Python", "React", "Node.js"];
  skills.forEach((sk, i) => {
    const col = i % 4;
    const row = Math.floor(i / 4);
    const sx = rightX + col * 165;
    const sy = 140 + row * 45;
    roundRect(ctx, sx, sy, 150, 35, 17, "#00cec910", "#00cec930");
    ctx.font = "12px sans-serif";
    ctx.fillStyle = "#00cec9";
    ctx.textAlign = "center";
    ctx.fillText(sk, sx + 75, sy + 22);
  });

  const badges = [
    { icon: "✓", label: "Student", color: "#6c5ce7" },
    { icon: "✓", label: "College", color: "#00cec9" },
    { icon: "✓", label: "GitHub", color: "#00b894" },
    { icon: "✓", label: "Patent", color: "#fdcb6e" },
    { icon: "✓", label: "Research", color: "#fd79a8" },
  ];

  ctx.font = "bold 18px sans-serif";
  ctx.fillStyle = "#fdcb6e";
  ctx.textAlign = "left";
  ctx.fillText("Verified Badges", rightX, 275);

  badges.forEach((b, i) => {
    const bx = rightX + i * 135;
    const by = 295;
    roundRect(ctx, bx, by, 120, 40, 20, b.color + "15", b.color + "40");
    ctx.font = "14px sans-serif";
    ctx.fillStyle = b.color;
    ctx.textAlign = "center";
    ctx.fillText(`${b.icon} ${b.label}`, bx + 60, by + 26);
  });

  ctx.font = "bold 18px sans-serif";
  ctx.fillStyle = "#fd79a8";
  ctx.textAlign = "left";
  ctx.fillText("AI Innovation Score", rightX, 400);

  const vectors = [
    { label: "Technical", score: 86, color: "#6c5ce7" },
    { label: "Market", score: 91, color: "#00cec9" },
    { label: "Impact", score: 88, color: "#00b894" },
    { label: "Scale", score: 82, color: "#fdcb6e" },
  ];

  vectors.forEach((v, i) => {
    const vy = 425 + i * 30;
    ctx.font = "11px sans-serif";
    ctx.fillStyle = "#b2bec3";
    ctx.textAlign = "left";
    ctx.fillText(v.label, rightX, vy + 12);
    roundRect(ctx, rightX + 80, vy, 350, 16, 8, "#ffffff08", null);
    roundRect(ctx, rightX + 80, vy, 350 * (v.score / 100), 16, 8, v.color, null);
    ctx.font = "bold 11px sans-serif";
    ctx.fillStyle = v.color;
    ctx.fillText(`${v.score}/100`, rightX + 440, vy + 12);
  });

  save(c, "student_passport.png");
}

// =========================
// 10. FEATURE GRID (BONUS)
// =========================
function featureGrid() {
  const W = 1280, H = 480;
  const c = createCanvas(W, H);
  const ctx = c.getContext("2d");

  gradient(ctx, W, H, "#0c0c1d", "#1b1464");

  const features = [
    { icon: "🎓", label: "Innovation\nPassport", color: "#6c5ce7" },
    { icon: "⚙", label: "AI Scoring\nEngine", color: "#00cec9" },
    { icon: "🕸", label: "Knowledge\nGraph", color: "#fdcb6e" },
    { icon: "📊", label: "RAG\nPipeline", color: "#fd79a8" },
    { icon: "🔍", label: "NLP\nDiscovery", color: "#00b894" },
    { icon: "📈", label: "Investor\nDashboard", color: "#e17055" },
  ];

  features.forEach((f, i) => {
    const col = i % 3;
    const row = Math.floor(i / 3);
    const fx = 160 + col * 340;
    const fy = 60 + row * 210;
    ctx.save();
    ctx.shadowColor = f.color;
    ctx.shadowBlur = 30;
    roundRect(ctx, fx, fy, 280, 180, 20, f.color + "08", f.color + "30");
    ctx.shadowBlur = 0;
    ctx.font = "44px sans-serif";
    ctx.textAlign = "center";
    ctx.fillText(f.icon, fx + 140, fy + 75);
    ctx.font = "bold 18px sans-serif";
    ctx.fillStyle = f.color;
    const lines = f.label.split("\n");
    lines.forEach((l, li) => ctx.fillText(l, fx + 140, fy + 115 + li * 22));
    ctx.restore();
  });

  save(c, "feature_grid.png");
}

// =========================
// RUN ALL
// =========================
console.log("Generating images...\n");
heroBanner();
architectureDiagram();
knowledgeGraph();
ragPipeline();
timeline();
discoveryPortal();
techStack();
investorDashboard();
studentPassport();
featureGrid();
console.log("\nDone! All images saved to docs/assets/");
