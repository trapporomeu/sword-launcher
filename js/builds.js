/* Builds: the list (builds.html) and one build with its 3D guide (build.html?b=<id>).
   Data: js/builds-list.js and data/builds/<id>.json, both made by scripts/gerar-construcoes.mjs.
   Saved: eag.builds {id: step} (how far you got) and eag.buildfavs [id]; both follow your account. */
(function () {
const {$, $$, esc, toast, store, buildSlug} = window.L, LIST = window.BUILDS, I = window.I18N || {lang: "en", t: s => s};
const li = Math.max(0, ["en", "pt", "es"].indexOf(I.lang)), tri = a => a[li] || a[0], t = s => I.t(s);
const read = (k, d) => { try { const x = JSON.parse(store.get(k)); return x && typeof x === "object" && Array.isArray(x) === Array.isArray(d) ? x : d; } catch (e) { return d; } };
const favs = () => read("eag.buildfavs", []), prog = () => read("eag.builds", {});
const toggleFav = id => { const f = favs(), on = !f.includes(id); store.set("eag.buildfavs", JSON.stringify(on ? [id, ...f].slice(0, 200) : f.filter(x => x !== id))); return on; };
const setProg = (id, n) => { const p = prog(); if (n) p[id] = n; else delete p[id]; store.set("eag.builds", JSON.stringify(p)); };
const TYPES = {house: "Houses", castle: "Castles", tower: "Towers", farm: "Farms", portal: "Nether portals", outdoor: "Outdoors", statue: "Statues"};
const STYLES = {rustic: "Rustic", medieval: "Medieval", modern: "Modern", fantasy: "Fantasy", natural: "Natural", japanese: "Japanese", desert: "Desert style", ruined: "Ruined", nether: "Nether style"};
const BIOMES = {plains: "Plains", forest: "Forest", desert: "Desert", snow: "Snow", water: "Water", nether: "Nether"};
const DIFF = {1: "Easy", 2: "Medium", 3: "Hard"}, WORKS = {"1.05": "1.5.2", "1.08": "1.8.8", "1.12": "1.12.2", "1.16": "New versions (1.16+)"};
const since = v => v <= 1.05 ? "1.5.2" : v <= 1.08 ? "1.8.8" : v <= 1.12 ? "1.12.2" : v <= 1.13 ? "1.13" : v <= 1.14 ? "1.14" : "1.16";
const HEART = '<svg viewBox="0 0 24 24"><path d="M12 20.5 4.2 12.7a5 5 0 0 1 7.1-7l.7.7.7-.7a5 5 0 0 1 7.1 7z"/></svg>';
const card = b => {
  const p = prog()[b.id] || 0, f = favs().includes(b.id);
  return `<article class="bcard" data-b="${b.id}"><span class="pic"><img src="images/builds/${b.id}.webp" width="640" height="440" alt="" loading="lazy" decoding="async"></span>
    <button class="bfav" type="button" data-bfav="${b.id}" aria-pressed="${f}" aria-label="${f ? "Remove from saved builds" : "Save this build"}">${HEART}</button>
    <div class="tx"><h3><a href="build?b=${b.id}" translate="no">${esc(tri(b.n))}</a></h3>
    <div class="bmeta"><span class="d${b.diff}">${DIFF[b.diff]}</span><span>${b.min} min</span><span class="opt">${b.blocks} blocks</span><span class="opt" translate="no">${since(b.since)}+</span></div>
    ${p ? `<div class="bprog" role="img" aria-label="Step ${p} of ${b.steps}"><i style="width:${Math.round(p / b.steps * 100)}%"></i></div>` : ""}</div></article>`;
};
/* hearts work the same on both pages */
document.addEventListener("click", e => {
  const b = e.target.closest("[data-bfav]"); if (!b) return;
  e.preventDefault(); const on = toggleFav(b.dataset.bfav);
  $$(`[data-bfav="${b.dataset.bfav}"]`).forEach(x => { x.setAttribute("aria-pressed", on); if (x.classList.contains("bfav")) x.setAttribute("aria-label", on ? "Remove from saved builds" : "Save this build"); else x.textContent = on ? "Saved" : "Save"; });
  toast(on ? "Build saved" : "Build removed from saved"); document.dispatchEvent(new Event("bfav"));
});

/* ---------- the list ---------- */
if ($("#bGrid")) {
  const F = {type: "", q: "", style: "", biome: "", diff: "", ver: "", sort: ""}, u = new URLSearchParams(location.search);
  Object.keys(F).forEach(k => { F[k] = u.get(k) || ""; });
  const chips = Object.entries({"": "All", ...TYPES, saved: "Saved"});
  $("#bTypes").innerHTML = chips.map(([k, n]) => `<button type="button" data-type="${k}">${n}</button>`).join("");
  const opts = (id, all, o) => { const s = $("#" + id); s.innerHTML = `<option value="">${all}</option>` + Object.entries(o).map(([k, n]) => `<option value="${k}">${n}</option>`).join(""); };
  opts("bStyle", "Any style", STYLES); opts("bBiome", "Any place", BIOMES); opts("bDiff", "Any difficulty", DIFF); opts("bVer", "Any version", WORKS);
  const PICK = {bStyle: "style", bBiome: "biome", bDiff: "diff", bVer: "ver", bSort: "sort"}, norm = s => String(s).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  const words = b => norm([...b.n, ...b.d, TYPES[b.type], t(TYPES[b.type]), STYLES[b.style], t(STYLES[b.style]), BIOMES[b.biome], t(BIOMES[b.biome])].join(" "));
  function draw() {
    const fv = favs(), pg = prog(), q = norm(F.q).split(/\s+/).filter(Boolean);
    let r = LIST.filter(b => (!F.type || (F.type === "saved" ? fv.includes(b.id) || pg[b.id] : b.type === F.type)) && (!F.style || b.style === F.style) && (!F.biome || b.biome === F.biome) && (!F.diff || b.diff === +F.diff) && (!F.ver || b.since <= +F.ver) && (!q.length || q.every(w => words(b).includes(w))));
    if (F.sort === "easy") r = r.slice().sort((a, b) => a.blocks - b.blocks);
    if (F.sort === "big") r = r.slice().sort((a, b) => b.blocks - a.blocks);
    if (F.sort === "name") r = r.slice().sort((a, b) => tri(a.n).localeCompare(tri(b.n)));
    $("#bGrid").innerHTML = r.map(card).join("") || `<p class="bempty">${F.type === "saved" && !fv.length && !Object.keys(pg).length ? "No saved builds yet. Tap the heart on a build, or start one, and it shows up here." : "No builds match. Try another word or clear the filters."}</p>`;
    $("#bCount").textContent = r.length === 1 ? "1 build" : `${r.length} builds`;
    $("#bClear").hidden = !Object.keys(F).some(k => k !== "sort" && F[k]);
    $$("#bTypes button").forEach(b => b.setAttribute("aria-pressed", b.dataset.type === F.type));
    const s = new URLSearchParams(Object.entries(F).filter(x => x[1])).toString(); history.replaceState(null, "", location.pathname + (s ? "?" + s : "") + location.hash);
  }
  const sync = () => { $("#bQ").value = F.q; Object.entries(PICK).forEach(([id, k]) => { const s = $("#" + id); s.value = F[k]; if (s.value !== F[k]) { s.value = ""; F[k] = ""; } }); };
  $("#bTypes").addEventListener("click", e => { const b = e.target.closest("[data-type]"); if (b) { F.type = b.dataset.type; draw(); } });
  $("#bQ").addEventListener("input", e => { F.q = e.target.value.trim(); draw(); });
  Object.entries(PICK).forEach(([id, k]) => $("#" + id).addEventListener("change", e => { F[k] = e.target.value; draw(); }));
  $("#bClear").addEventListener("click", () => { Object.keys(F).forEach(k => { if (k !== "sort") F[k] = ""; }); sync(); Object.keys(PICK).forEach(id => $("#" + id).dispatchEvent(new Event("change"))); $("#bQ").focus(); });
  document.addEventListener("bfav", () => { if (F.type === "saved") draw(); });
  /* coming back with the browser's Back button shows fresh progress */
  addEventListener("pageshow", e => { if (e.persisted) draw(); });
  if (!chips.some(c => c[0] === F.type)) F.type = "";
  sync(); draw(); return;
}

/* ---------- one build ---------- */
const id = new URLSearchParams(location.search).get("b") || location.hash.slice(1), b = LIST.find(x => x.id === id), BB = window.BB;
if (!b) { $("#bPage").innerHTML = `<div class="lost"><h1 class="h">Build not found</h1><p class="lead">This build doesn't exist or the link is wrong.</p><a class="btn play" href="builds">See all builds</a></div>`; return; }
const STAGE = {foundation: "Foundation", floor: "Floor", frame: "Wooden frame", walls: "Walls", roof: "Roof", windows: "Windows", door: "Door", doors: "Doors", chimney: "Chimney", furniture: "Furniture", garden: "Garden", groundfloor: "Ground floor", upperfloor: "Upper floor", details: "Details", stairs: "Stairs and ladders", deck: "Deck", railing: "Railing", pool: "Pool", pillars: "Pillars", terrace: "Terrace", beams: "Beams", canopy: "Awning", trunk: "Tree trunk", platform: "Platform", leaves: "Leaves", steps: "Front steps", trees: "Trees", ceiling: "Ceiling", hill: "Hill", front: "Front", stilts: "Stilts", pier: "Pier", boat: "Rowing boat", porch: "Porch", porchroof: "Porch roof",
  towers: "Towers", gate: "Gate", battlements: "Battlements", flags: "Flags", courtyard: "Courtyard", lights: "Lights", moat: "Moat", arch: "Arch", bridge: "Bridge", buttresses: "Supports", ring: "Stone ring", balcony: "Balcony", upperroom: "Top room", vines: "Vines", rocks: "Rocks", lightroom: "Lamp room", sails: "Sails", border: "Border", water: "Water", soil: "Soil", crops: "Crops", fence: "Fence", scarecrow: "Scarecrow", storage: "Storage", loft: "Hay loft", stalls: "Stalls", hay: "Hay", portal: "Portal frame", "light-portal": "Light the portal", horns: "Horns", lava: "Lava", posts: "Posts", supports: "Supports", path: "Path", basin: "Lower basin", column: "Column", upperbasin: "Upper basin", benches: "Benches", bench: "Bench", counter: "Counter", awning: "Awning", goods: "Goods",
  hull: "Hull", mast: "Mast", sail: "Sail", cargo: "Cargo", blade: "Blade", guard: "Guard", handle: "Handle", paws: "Paws", body: "Body", head: "Head", snout: "Snout", eyes: "Eyes", ears: "Ears", tail: "Tail", legs: "Legs", neck: "Neck", wings: "Wings", treasure: "Treasure"};
document.title = `${tri(b.n)} · ${t("Builds")} · SwordLauncher`;
$("#bName").textContent = tri(b.n); $("#bDesc").textContent = tri(b.d);
$("#bFacts").innerHTML = [["Type", TYPES[b.type]], ["Style", STYLES[b.style]], ["Difficulty", DIFF[b.diff]], ["Time", `About ${b.min} min`], ["Size", `<span translate="no">${b.size[0]} × ${b.size[2]} × ${b.size[1]}</span>`], ["Blocks", b.blocks], ["Works in", `${since(b.since)} and newer`], ["Goes well in", BIOMES[b.biome]]].map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join("");
const fb = $("#bFav"); fb.dataset.bfav = b.id; fb.setAttribute("aria-pressed", favs().includes(b.id)); fb.textContent = favs().includes(b.id) ? "Saved" : "Save";
/* the oldest version on the site that has every block of this build */
const GAME = b.since <= 1.08 ? ["l-eaglercraft-1-8-8", "1.8.8"] : b.since <= 1.12 ? ["l-eaglercraft-1-12-2-wasm-gc", "1.12.2"] : ["26-4", "26.4"];
for (const v of window.VERSIONS) for (const x of v.builds) if (x.gid === GAME[0]) { $("#bPlay").href = "play#" + buildSlug(v, x); $("#bPlay").textContent = `Open ${GAME[1]}`; }
$("#bMore").innerHTML = LIST.filter(x => x.id !== b.id).map(x => [x, (x.type === b.type) * 2 + (x.style === b.style) + (x.biome === b.biome) * .5]).sort((x, y) => y[1] - x[1]).slice(0, 4).map(x => card(x[0])).join("");

/* what to bring: doors and beds are two blocks but one item, wall torches are torches, lit portals are free */
function count(steps, pal) {
  const n = {};
  steps.forEach(s => { for (let i = 0; i < s.b.length; i += 4) { const q = BB.parse(pal[s.b[i]]), d = BB.B[q.id]; if (d.free || q.p.part === "head" || d.s === "door" && q.p.half === "upper") continue; const k = d.as || q.id; n[k] = (n[k] || 0) + 1; } });
  return Object.entries(n).sort((x, y) => y[1] - x[1]);
}
function fillMat(el, rows, stacks) {
  el.innerHTML = rows.map(([k, n]) => `<li><canvas data-i="${k}"></canvas><span translate="no">${esc(tri(BB.B[k].n))}</span><b>${n}${stacks && n > 64 ? `<small translate="no">${Math.floor(n / 64)}×64${n % 64 ? " + " + n % 64 : ""}</small>` : ""}</b></li>`).join("");
  el.querySelectorAll("canvas").forEach(c => window.BuildIcon && window.BuildIcon(c.dataset.i, c));
}
let data = null, view = null, step = 0, last = 0;   /* step 0: looking at the finished build */
function show(n, quiet) {
  const N = data.steps.length, was = step; step = Math.max(0, Math.min(N, n)); const on = step > 0;
  $("#bIntro").hidden = on; $("#bGuide").hidden = !on;
  if (on) {
    const s = data.steps[step - 1];
    $("#bStepT").textContent = STAGE[s.s] || s.s;
    $("#bStepS").textContent = `Step ${step} of ${N}` + (s.of ? ` · Part ${s.l} of ${s.of}` : "");
    $("#bRange").value = step; $("#bRange").setAttribute("aria-valuetext", t(`Step ${step} of ${N}`));
    $("#bPrev").disabled = step === 1; $("#bNext").textContent = step === N ? "Finish" : "Next step";
    fillMat($("#bStepM"), count([s], data.palette));
    if (!$("#bStepM").children.length) $("#bStepM").innerHTML = "<li><span></span><span>Use flint and steel inside the frame</span><b></b></li>";
    setProg(b.id, step); last = step;
  } else {
    $("#bGo").textContent = last > 1 ? `Continue from step ${last}` : "Start building"; $("#bRestart").hidden = last < 2;
  }
  if (!view) return;
  if (on && !was) { setSpin(false); setGhost(true); } if (!on) { setSpin(!calm()); setGhost(false); }
  view.setStep(on ? step : N, quiet || !on);
}
const calm = () => matchMedia("(prefers-reduced-motion:reduce)").matches || document.documentElement.classList.contains("lite");
const setSpin = on => { $("#bSpin").setAttribute("aria-pressed", on); if (view) view.setSpin(on); };
const setGhost = on => { $("#bGhost").setAttribute("aria-pressed", on); if (view) view.setGhost(on); };
$("#bSpin").addEventListener("click", () => setSpin($("#bSpin").getAttribute("aria-pressed") !== "true"));
$("#bGhost").addEventListener("click", () => setGhost($("#bGhost").getAttribute("aria-pressed") !== "true"));
$("#bHome").addEventListener("click", () => view && view.home());
$("#bIn").addEventListener("click", () => view && view.zoomBy(1.25)); $("#bOut").addEventListener("click", () => view && view.zoomBy(.8));
$("#bGo").addEventListener("click", () => data && show(last || 1));
$("#bRestart").addEventListener("click", () => data && show(1));
$("#bPrev").addEventListener("click", () => show(step - 1));
const next = () => { if (step < data.steps.length) return show(step + 1); last = 0; setProg(b.id, 0); show(0); toast("Build finished! Great job."); };
$("#bNext").addEventListener("click", next);
$("#bDone").addEventListener("click", () => show(0));
$("#bRange").addEventListener("input", e => show(+e.target.value, true));
addEventListener("keydown", e => {
  if (!data || !step || e.ctrlKey || e.metaKey || e.altKey || /^(INPUT|TEXTAREA|SELECT|CANVAS)$/.test(e.target.nodeName) || document.querySelector("dialog[open]")) return;
  if (e.key === "ArrowRight" && step < data.steps.length) show(step + 1); else if (e.key === "ArrowLeft" && step > 1) show(step - 1); else return; e.preventDefault();
});

/* the same build as a WorldEdit schematic (Sponge format 2, for Java 1.16 or newer with WorldEdit) */
async function schem() {
  const [w, h, l] = data.size, pal = {"minecraft:air": 0}, cells = new Int32Array(w * h * l);
  data.steps.forEach(s => { for (let i = 0; i < s.b.length; i += 4) {
    const q = BB.parse(data.palette[s.b[i]]), p = Object.entries(q.p).filter(([k]) => !(q.id === "vine" && k === "facing")), k = "minecraft:" + q.id + (p.length ? `[${p.map(x => x.join("=")).join(",")}]` : "");
    if (!(k in pal)) pal[k] = Object.keys(pal).length; cells[s.b[i + 1] + s.b[i + 3] * w + s.b[i + 2] * w * l] = pal[k]; } });
  const out = [], enc = new TextEncoder(), u8 = v => out.push(v & 255), i16 = v => { u8(v >> 8); u8(v); }, i32 = v => { i16(v >> 16); i16(v); }, str = s => { const x = enc.encode(s); i16(x.length); x.forEach(u8); };
  const tag = (type, name) => { u8(type); str(name); }, int = (n, v) => { tag(3, n); i32(v); }, short = (n, v) => { tag(2, n); i16(v); };
  tag(10, "Schematic"); int("Version", 2); int("DataVersion", 2586); short("Width", w); short("Height", h); short("Length", l); int("PaletteMax", Object.keys(pal).length);
  tag(10, "Palette"); Object.entries(pal).forEach(([k, v]) => int(k, v)); u8(0);
  const v = []; cells.forEach(c => { while (c > 127) { v.push(c & 127 | 128); c >>>= 7; } v.push(c); }); tag(7, "BlockData"); i32(v.length); v.forEach(u8);
  tag(9, "BlockEntities"); u8(10); i32(0); u8(0);
  return new Response(new Blob([new Uint8Array(out)]).stream().pipeThrough(new CompressionStream("gzip"))).blob();
}
$("#bSchem").addEventListener("click", async () => {
  if (!data) return;
  if (!window.CompressionStream) { toast("This browser is too old to make the file"); return; }
  try { const url = URL.createObjectURL(await schem()), a = Object.assign(document.createElement("a"), {href: url, download: b.id + ".schem"}); document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(url), 30000); toast("Schematic downloaded"); }
  catch (e) { toast("Couldn't make the file"); }
});

const flat = why => { $("#bMsg").innerHTML = `<img src="images/builds/${b.id}.webp" alt=""><span>${why}</span>`; $("#bMsg").hidden = false; $(".btools").hidden = $("#bHint").hidden = true; $("#bCv").hidden = true; };
(async () => {
  try { const r = await fetch(`data/builds/${b.id}.json`); if (!r.ok) throw 0; data = await r.json(); }
  catch (e) { flat("Couldn't load this build. Check your connection and try again."); $("#bGo").disabled = $("#bSchem").disabled = true; return; }
  $("#bRange").max = data.steps.length; last = Math.min(data.steps.length, Math.max(0, parseInt(prog()[b.id], 10) || 0));
  fillMat($("#bAll"), count(data.steps, data.palette), true);
  try { view = new window.BuildView($("#bCv"), data, {}); $("#bMsg").hidden = true; }
  catch (e) { flat("This browser can't show 3D. The step list and materials still work."); }
  $("#bGo").disabled = false; show(0, true); window.B_VIEW = view;
})();
})();
