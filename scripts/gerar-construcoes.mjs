/* Makes the data for the Builds page out of scripts/construcoes/obras.mjs:
     js/builds-list.js      the cards (window.BUILDS)
     data/builds/<id>.json  every block of one build, step by step
   Run with: npm run construcoes   (pictures: npm run construcoes:fotos) */
import {mkdirSync, writeFileSync, readdirSync, rmSync} from "node:fs";
import {fileURLToPath} from "node:url";
import {dirname, join} from "node:path";
import {Obra} from "./construcoes/base.mjs";
import {OBRAS} from "./construcoes/obras.mjs";

const RAIZ = join(dirname(fileURLToPath(import.meta.url)), ".."), DIR = join(RAIZ, "data", "builds");
mkdirSync(DIR, {recursive: true});
const tri = s => s.split("¦").map(x => x.trim()), list = [];
for (const ob of OBRAS) {
  const o = new Obra(); ob.make(o); const r = o.finish();
  const n = tri(ob.n), d = tri(ob.d); if (n.length !== 3 || d.length !== 3) throw new Error("missing a language: " + ob.id);
  const diff = r.count < 260 ? 1 : r.count < 800 ? 2 : 3, min = Math.max(5, Math.round((r.count / 22 + r.steps.length * .4) / 5) * 5);
  writeFileSync(join(DIR, ob.id + ".json"), JSON.stringify({id: ob.id, size: r.size, ground: ob.ground || "grass", palette: r.palette, steps: r.steps}));
  list.push({id: ob.id, n, d, type: ob.type, style: ob.style, biome: ob.biome, diff, min, size: r.size, blocks: r.count, steps: r.steps.length, since: r.since});
  console.log(ob.id.padEnd(24), r.size.join("x").padEnd(10), String(r.count).padStart(5), "blocks", String(r.steps.length).padStart(3), "steps", "since", r.since);
}
for (const f of readdirSync(DIR)) if (!list.some(b => b.id + ".json" === f)) rmSync(join(DIR, f));
writeFileSync(join(RAIZ, "js", "builds-list.js"), "/* Made by scripts/gerar-construcoes.mjs: don't edit by hand. n and d: English, Português, Español. */\nwindow.BUILDS = [\n" + list.map(b => "  " + JSON.stringify(b)).join(",\n") + "\n];\n");
console.log(list.length, "builds");
