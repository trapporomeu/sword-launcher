/* Takes the card pictures of every build (images/builds/<id>.webp) with the site's own 3D viewer.
   Needs Playwright:  PLAYWRIGHT=<folder that has node_modules/playwright> npm run construcoes:fotos [id id ...] */
import {readFileSync, writeFileSync, mkdirSync, readdirSync} from "node:fs";
import {createRequire} from "node:module";
import {fileURLToPath} from "node:url";
import {dirname, join} from "node:path";
const RAIZ = join(dirname(fileURLToPath(import.meta.url)), ".."), {chromium} = createRequire(join(process.env.PLAYWRIGHT || RAIZ, "x.js"))("playwright");
const OUT = process.env.OUT || join(RAIZ, "images", "builds"), W = 640, H = 440, YAW = Number(process.env.YAW || NaN); mkdirSync(OUT, {recursive: true});
const ids = process.argv.slice(2).length ? process.argv.slice(2) : readdirSync(join(RAIZ, "data", "builds")).map(f => f.replace(".json", ""));
const b = await chromium.launch(), p = await b.newPage({viewport: {width: W, height: H}});
p.on("pageerror", e => console.log("ERROR", e.message));
await p.setContent(`<body style="margin:0"><canvas id="c" style="width:${W}px;height:${H}px;display:block"></canvas>`);
for (const f of ["builds-blocks.js", "builds-view.js"]) await p.addScriptTag({path: join(RAIZ, "js", f)});
for (const id of ids) {
  const url = await p.evaluate(async ([d, yaw]) => {
    const old = document.getElementById("c"), cv = old.cloneNode(); old.replaceWith(cv);
    const v = new BuildView(cv, d, {shot: true}); if (yaw === yaw && yaw !== null) v.yaw = yaw; v.draw(performance.now());
    const u = cv.toDataURL("image/webp", .86); v.destroy(); return u;
  }, [JSON.parse(readFileSync(join(RAIZ, "data", "builds", id + ".json"))), YAW]);
  writeFileSync(join(OUT, id + ".webp"), Buffer.from(url.split(",")[1], "base64"));
}
await b.close(); console.log(ids.length, "pictures");
