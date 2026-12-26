// Writes the props file for a preview sheet of a project's own cast.
import fs from "node:fs";
import path from "node:path";
import { castFile } from "../src/schema/cast";

const [dir, program = "sheet.cast"] = process.argv.slice(2);
if (!dir) { console.error("Uso: tsx scripts/sheet-props.ts projects/<name> [sheet.cast|sheet.faces|sheet.clips]"); process.exit(1); }
const r = castFile.safeParse(JSON.parse(fs.readFileSync(path.join(dir, "cast.json"), "utf8")));
if (!r.success) {
  for (const i of r.error.issues) console.error(`cast.json: ${i.path.join(".") || "(raiz)"}: ${i.message}`);
  process.exit(1);
}
if (!["sheet.cast", "sheet.faces", "sheet.clips"].includes(program)) throw new Error("Ficha desconhecida");
const output = path.join(dir, program + ".json");
fs.writeFileSync(output, JSON.stringify({ program, props: { cast: r.data } }), { flag: "wx" });
console.log(`Ficha salva em ${output}`);
