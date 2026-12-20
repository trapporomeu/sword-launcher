/* Checks every build against the game's own rules, so nothing in a guide is impossible to place.
   Run with: npm run construcoes:testar */
import {readFileSync, readdirSync, existsSync} from "node:fs";
import {fileURLToPath} from "node:url";
import {dirname, join} from "node:path";
import "../js/builds-blocks.js";
const {B, T, parse, boxes, solid, VEC} = globalThis.BB, RAIZ = join(dirname(fileURLToPath(import.meta.url)), "..");
globalThis.window = globalThis; await import("../js/builds-list.js");
const OPP = {north: "south", south: "north", east: "west", west: "east"}, SOIL = ["grass_block", "dirt", "farmland"];
const NEAR = []; for (const a of [-1, 0, 1]) for (const e of [-1, 0, 1]) for (const c of [-1, 0, 1]) if (a * a + e * e + c * c < 3) NEAR.push([a, e, c]); /* touching by a face or an edge: roofs of stairs only share edges */
let bad = 0; const names = new Set();
for (const b of globalThis.BUILDS) {
  const err = [], say = (q, m) => err.push(`${q ? `${q.id} @${q.x},${q.y},${q.z}: ` : ""}${m}`);
  const d = JSON.parse(readFileSync(join(RAIZ, "data/builds", b.id + ".json"))), [w, h, dp] = d.size, m = new Map(), K = (x, y, z) => `${x},${y},${z}`;
  if (names.has(b.n[0])) say(0, "repeated name"); names.add(b.n[0]);
  for (const l of [b.n, b.d]) if (l.length !== 3 || l.some(x => !x)) say(0, "missing a language");
  if (!existsSync(join(RAIZ, "images/builds", b.id + ".webp"))) say(0, "no picture");
  let count = 0;
  d.steps.forEach((s, si) => { if (!s.b.length || s.b.length % 4) say(0, "bad step " + si); for (let i = 0; i < s.b.length; i += 4) {
    const [p, x, y, z] = s.b.slice(i, i + 4), n = d.palette[p]; count++; if (!n || !B[parse(n).id]) { say(0, "unknown block " + n); continue; }
    if (m.has(K(x, y, z))) say(0, "two blocks at " + K(x, y, z)); if (x < 0 || y < 0 || z < 0 || x >= w || y >= h || z >= dp) say(0, "outside at " + K(x, y, z));
    m.set(K(x, y, z), {x, y, z, n, s: si, ...parse(n)});
    if (boxes(n).some(b => b.slice(0, 6).some(v => !(v >= 0 && v <= 16)))) say(0, "bad shape " + n);
  } });
  if (count !== b.blocks) say(0, `count ${count} != ${b.blocks}`); if (d.steps.length !== b.steps) say(0, "steps differ");
  const at = (x, y, z) => m.get(K(x, y, z)), side = (q, f) => at(q.x + VEC[f][0], q.y, q.z + VEC[f][1]), kind = q => q && B[q.id].s;
  const full = q => !!q && (solid(q.n) || q.id === "glass"), hard = q => full(q) && !B[q.id].leaf && q.id !== "glass";
  /* a block whose top can carry something: full, top slab, upside-down stairs, farmland */
  const top = q => hard(q) || kind(q) === "slab" && q.p.type === "top" || kind(q) === "stairs" && q.p.half === "top";
  for (const q of m.values()) {
    const under = at(q.x, q.y - 1, q.z), ground = q.y === 0, s = kind(q), back = q.p.facing && side(q, OPP[q.p.facing]);
    const before = o => { if (o && o.s > q.s) say(q, `needs ${o.id}, which comes in a later step`); };
    if (s === "walltorch") { if (!hard(back)) say(q, "no wall behind, has " + (back && back.n)); else before(back); }
    if (s === "ladder") { if (!hard(back)) say(q, "no wall behind, has " + (back && back.n)); else before(back); }
    if (s === "torch") { if (!ground && !top(under) && !["fence", "wall"].includes(kind(under)) && under?.id !== "glass") say(q, "stands on " + (under && under.n)); else before(under); }
    if (s === "door") {
      if (q.p.half === "lower") { if (!ground && !top(under)) say(q, "door on " + (under && under.n)); const u = at(q.x, q.y + 1, q.z); if (!u || u.id !== q.id || u.p.half !== "upper") say(q, "no upper half");
        for (const f of [q.p.facing, OPP[q.p.facing]]) for (const dy of [0, 1]) { const o = at(q.x + VEC[f][0], q.y + dy, q.z + VEC[f][1]); if (o && !["torch", "walltorch", "carpet", "vine", "ladder", "cross", "lantern"].includes(kind(o)) && !(dy === 0 && ["slab", "stairs"].includes(kind(o)))) say(q, `blocked to the ${f} by ${o.id}`); } }
      else if (at(q.x, q.y - 1, q.z)?.id !== q.id) say(q, "no lower half");
    }
    if (s === "bed" && q.p.part === "foot") { const o = side(q, q.p.facing); if (!o || o.id !== q.id || o.p.part !== "head") say(q, "no head"); for (const z of [q, o]) if (z && z.y && !at(z.x, z.y - 1, z.z)) say(z, "bed over air"); }
    if (s === "carpet" && !ground && !under) say(q, "carpet over air");
    if (s === "cross") { if (B[q.id].low ? under?.id !== "farmland" : !ground && !SOIL.includes(under?.id)) say(q, "planted on " + (under && under.n)); }
    if (q.id === "farmland") { let wet = false; for (let x = -4; x <= 4; x++) for (let z = -4; z <= 4; z++) if (at(q.x + x, q.y, q.z + z)?.id === "water") wet = true; if (!wet) say(q, "no water within 4 blocks"); if (hard(at(q.x, q.y + 1, q.z))) say(q, "covered: turns into dirt"); }
    if (["sand", "gravel", "anvil"].includes(q.id) && !ground && !under) say(q, "falls");
    if (s === "vine") { if (!Object.keys(q.p).some(f => VEC[f] && q.p[f] === "true" && (full(side(q, f)))) ) { const u = at(q.x, q.y + 1, q.z); if (kind(u) !== "vine") say(q, "nothing to hold on to"); } }
    if (q.id === "lantern" || q.id === "flower_pot") if (!(q.p.hanging === "true" ? at(q.x, q.y + 1, q.z) : ground || under)) say(q, "in the air");
    if (q.id === "water") for (const f of Object.keys(VEC)) { const o = side(q, f); if (!o && d.ground !== "water" && q.y > 0) say(q, "leaks to the " + f); if (!o && q.y === 0 && d.ground !== "water") say(q, "leaks to the " + f); }
    if (q.id === "lava" && Object.keys(VEC).some(f => !side(q, f))) say(q, "lava leaks");
    if (q.id === "lava") for (const f of Object.keys(VEC)) if (/plank|log|wool|leaves/.test(side(q, f)?.id || "")) say(q, "would burn " + side(q, f).id);
    if (q.id === "nether_portal") { const [a, c] = q.p.axis === "z" ? ["north", "south"] : ["west", "east"]; for (const o of [side(q, a), side(q, c), under, at(q.x, q.y + 1, q.z)]) if (!o || !["nether_portal", "obsidian"].includes(o.id)) say(q, "portal frame has " + (o && o.id)); }
    for (const k of B[q.id].t) if (!T[k]) say(q, "no texture " + k);
  }
  /* everything must hang together from the ground up, or it can't be placed */
  const seen = new Set(), st = [...m.values()].filter(q => q.y === 0); st.forEach(q => seen.add(K(q.x, q.y, q.z)));
  while (st.length) { const q = st.pop(); for (const [a, e, c] of NEAR) { const k = K(q.x + a, q.y + e, q.z + c); if (m.has(k) && !seen.has(k)) { seen.add(k); st.push(m.get(k)); } } }
  const loose = [...m.values()].filter(q => !seen.has(K(q.x, q.y, q.z))); if (loose.length) say(loose[0], `${loose.length} floating blocks`);
  /* chests, beds and tables can be reached on foot from outside (ladders, stairs, doors and one-block steps) */
  const pass = (x, y, z) => { const q = at(x, y, z); return !q || ["door", "gate", "ladder", "carpet", "torch", "walltorch", "cross", "vine", "portal", "trapdoor", "chain", "water"].includes(kind(q)); };
  const low = (x, y, z) => ["slab", "stairs"].includes(kind(at(x, y, z))) && at(x, y, z).p.type !== "top" && at(x, y, z).p.half !== "top";
  const open = (x, y, z) => (pass(x, y, z) || low(x, y, z)) && pass(x, y + 1, z), hold = (x, y, z) => { const q = at(x, y - 1, z); return y === 0 || q && !pass(x, y - 1, z) || kind(at(x, y, z)) === "ladder" || kind(q) === "ladder" || low(x, y, z) || kind(q) === "trapdoor" || kind(q) === "water" || kind(at(x, y, z)) === "water" || kind(at(x, y, z)) === "vine"; };
  const go = new Set(), Q = [[-1, 0, -1]]; go.add(K(-1, 0, -1));
  while (Q.length) { const [x, y, z] = Q.pop(); const tryIt = (a, b2, c) => { if (a < -1 || c < -1 || a > w || c > dp || b2 < 0 || b2 > h + 1) return; const k = K(a, b2, c); if (go.has(k) || !open(a, b2, c)) return; if (!hold(a, b2, c)) { if (b2 > 0 && y - b2 < 3) tryIt(a, b2 - 1, c); return; } go.add(k); Q.push([a, b2, c]); };
    for (const [dx, dz] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { tryIt(x + dx, y, z + dz); if (pass(x, y + 2, z)) tryIt(x + dx, y + 1, z + dz); } if (kind(at(x, y, z)) === "ladder" || kind(at(x, y + 1, z)) === "ladder") tryIt(x, y + 1, z); if (kind(at(x, y - 1, z)) === "ladder") tryIt(x, y - 1, z); }
  for (const q of m.values()) if (["chest", "bed"].includes(kind(q)) || ["crafting_table", "furnace"].includes(q.id)) { let ok = false; for (let a = -3; a <= 3 && !ok; a++) for (let e = -2; e <= 2 && !ok; e++) for (let c = -3; c <= 3 && !ok; c++) if (go.has(K(q.x + a, q.y + e, q.z + c)) && Math.abs(a) + Math.abs(c) < 4 && !full(at(q.x, q.y + 1, q.z) && kind(q) === "chest" ? at(q.x, q.y + 1, q.z) : null)) ok = true; if (!ok) say(q, "can't be reached"); }
  if (err.length) { bad++; console.log("✗ " + b.id); [...new Set(err)].slice(0, 14).forEach(e => console.log("    " + e)); if (err.length > 14) console.log("    +" + (err.length - 14)); }
}
const extra = readdirSync(join(RAIZ, "data/builds")).length - globalThis.BUILDS.length; if (extra) { bad++; console.log("leftover files", extra); }
console.log(bad ? `${bad} builds with problems` : `all ${globalThis.BUILDS.length} builds ok`); process.exit(bad ? 1 : 0);
