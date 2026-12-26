// Storyboard + beat table for a project, before the full render.
// Reads   projects/<name>/final.json (from build-video.ts) and words.json
// Writes  projects/<name>/storyboard.json   render input: ONE frame per shot (its middle frame, captions included)
//         projects/<name>/board_labels.json what each storyboard frame shows
//         projects/<name>/beats.md          the beat table: time, words, set, look, who does what, camera, sound
//         python scripts/board_sheet.py projects/<name> out/<name>_board out/<name>_storyboard.jpg
import fs from "node:fs";
import path from "node:path";

const dir = process.argv[2];
if (!dir) { console.error("Uso: tsx scripts/storyboard.ts projects/<name>"); process.exit(1); }
const fin = JSON.parse(fs.readFileSync(path.join(dir, "final.json"), "utf8"));
const { words } = JSON.parse(fs.readFileSync(path.join(dir, "words.json"), "utf8")) as { words: { w: string; t: number }[] };
const sounds: { t: number; type: string }[] = fs.existsSync(path.join(dir, "sounds.json")) ? JSON.parse(fs.readFileSync(path.join(dir, "sounds.json"), "utf8")) : [];
const FPS = 30, shots: any[] = fin.shots.shots;

let start = 0;
const rows: string[] = [], labels: any[] = [], boardShots: any[] = [], boardCaps: any[] = [];
const dist = (a: number[], b: number[]) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
const describeCamera = (s: any) => {
  const k = s.camera.keys, a = k[0], z = k[k.length - 1];
  const d0 = dist(a.pos, a.target), d1 = dist(z.pos, z.target), turn = dist(a.target, z.target);
  const size = Math.min(d0, d1) < 8 ? "primeiro plano" : Math.min(d0, d1) < 16 ? "plano médio" : Math.min(d0, d1) < 40 ? "plano geral" : "grande plano geral";
  const parts = [size];
  if (a.f < 0) parts.push("entrada com panorâmica rápida");
  if (d1 < d0 * 0.97) parts.push(`aproximação ${Math.round((1 - d1 / d0) * 100)} %`); else if (d1 > d0 * 1.2) parts.push(`afastamento x${(d1 / d0).toFixed(1)}`);
  if (turn > 4 && a.f >= 0) parts.push("panorâmica rápida");
  if (z.pos[1] - a.pos[1] > 3) parts.push("subida");
  if (s.camera.shake?.length) parts.push("tremor");
  return parts.join(", ");
};
shots.forEach((s, i) => {
  const end = start + s.frames, mid = Math.floor(s.frames / 2);
  const line = words.filter((w) => { const f = Math.round(w.t * FPS); return f >= start && f < end; }).map((w) => w.w).join(" ");
  const who = (s.actors ?? []).map((a: any) => {
    const faces = (a.faces ?? []).map((f: any) => f.v).join(" → "), clips = (a.clips ?? []).map((c: any) => c.clip).join(", ");
    return `${a.character}${faces ? ` [${faces}]` : ""}${clips ? ` (${clips})` : ""}`;
  }).join("; ") || "—";
  const extras = [...(s.crowds ?? []).map((c: any) => `${c.count} figurantes (${c.palette})`), ...(s.vfx ?? []).map((v: any) => v.type)].join(", ");
  const snd = sounds.filter((x) => Math.round(x.t * FPS) === start).map((x) => x.type).join(", ");
  rows.push(`| ${i + 1} | ${(start / FPS).toFixed(2)} | ${(s.frames / FPS).toFixed(2)} | ${line || "(sem fala)"} | ${s.set} | ${s.look} | ${who} | ${extras || "—"} | ${describeCamera(s)} | ${snd || "—"} |`);
  // the storyboard frame: this shot reduced to one frame, showing its middle
  const { frames, ...rest } = s;
  boardShots.push({ ...rest, frames: 1, startAt: mid, motionBlur: "off" });
  let cap = "";
  for (const c of fin.captions) if (c.f <= start + mid) cap = c.w; else break;
  boardCaps.push({ w: cap, f: i });
  labels.push({ n: i + 1, id: s.id, t: +(start / FPS).toFixed(2), dur: +(s.frames / FPS).toFixed(2), line, look: s.look, set: s.set, camera: describeCamera(s) });
  start = end;
});
const lens = shots.map((s) => s.frames / FPS), mean = lens.reduce((a, b) => a + b, 0) / lens.length, sorted = [...lens].sort((a, b) => a - b);
const md = [
  `# Tabela de planos — ${path.basename(dir)}`, "",
  `${shots.length} planos, ${(start / FPS).toFixed(2)} s, ${words.length} palavras. Duração média de ${mean.toFixed(2)} s e mediana de ${sorted[Math.floor(sorted.length / 2)].toFixed(2)} s.`, "",
  "| # | Início (s) | Duração (s) | Fala | Cenário | Luz | Elenco e gestos | Figurantes e efeitos | Câmera | Som |", "|---|---|---|---|---|---|---|---|---|---|", ...rows, "",
].join("\n");
fs.writeFileSync(path.join(dir, "beats.md"), md);
fs.writeFileSync(path.join(dir, "board_labels.json"), JSON.stringify(labels, null, 1));
fs.writeFileSync(path.join(dir, "storyboard.json"), JSON.stringify({ shots: { ...fin.shots, shots: boardShots }, captions: boardCaps }));
console.log(`${shots.length} quadros do storyboard -> ${path.join(dir, "storyboard.json")}. Tabela de planos -> ${path.join(dir, "beats.md")}`);
