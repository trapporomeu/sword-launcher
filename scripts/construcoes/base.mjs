/* The small drawing kit the builds in obras.mjs are written with.
   Space: x goes east, y goes up (0 = resting on the ground), z goes south. The front of a build faces south (+z). */
import "../../js/builds-blocks.js";
const {B, parse, solid, DIRS, VEC} = globalThis.BB;

export const ST = (m, f, top) => `${m}_stairs[facing=${f}${top ? ",half=top" : ""}]`;
export const SL = (m, top) => `${m}_slab[type=${top ? "top" : "bottom"}]`;
export const LG = (w, axis) => `${w}_log[axis=${axis || "y"}]`;
const opp = f => DIRS[(DIRS.indexOf(f) + 2) % 4], ccw = f => DIRS[(DIRS.indexOf(f) + 3) % 4];
/* the same "random" every time the script runs */
export const chance = (x, y, z, s = 0) => { let h = (x * 73856093 ^ y * 19349663 ^ z * 83492791 ^ s * 1299721) | 0; h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
/* mix({stone_bricks: 6, cracked_stone_bricks: 1}) -> a block that varies from place to place */
export const mix = (o, s = 0) => { const e = Object.entries(o), t = e.reduce((a, x) => a + x[1], 0); return (x, y, z) => { let r = chance(x, y, z, s) * t; for (const [k, w] of e) if ((r -= w) < 0) return k; return e[0][0]; }; };

export class Obra {
  constructor() { this.m = new Map(); this.stages = []; this.cur = 0; }
  /* start a stage ("walls", "roof"...): what's placed next belongs to it */
  s(name) { let i = this.stages.indexOf(name); if (i < 0) i = this.stages.push(name) - 1; this.cur = i; return this; }
  put(x, y, z, b, keep) {
    if (typeof b === "function") b = b(x, y, z);
    const k = `${x},${y},${z}`; if (keep && this.m.has(k)) return this;
    if (!b) { this.m.delete(k); return this; }
    if (!B[parse(b).id]) throw new Error("unknown block " + b);
    this.m.set(k, {x, y, z, b, s: this.cur}); return this;
  }
  at(x, y, z) { const q = this.m.get(`${x},${y},${z}`); return q && q.b; }
  fill(x0, y0, z0, x1, y1, z1, b, keep) { for (let y = y0; y <= y1; y++) for (let z = z0; z <= z1; z++) for (let x = x0; x <= x1; x++) this.put(x, y, z, b, keep); return this; }
  /* four walls */
  box(x0, y0, z0, x1, y1, z1, b, keep) { for (let y = y0; y <= y1; y++) for (let z = z0; z <= z1; z++) for (let x = x0; x <= x1; x++) if (x === x0 || x === x1 || z === z0 || z === z1) this.put(x, y, z, b, keep); return this; }
  posts(x0, z0, x1, z1, y0, y1, b) { for (const [x, z] of [[x0, z0], [x1, z0], [x0, z1], [x1, z1]]) this.fill(x, y0, z, x, y1, z, b); return this; }
  each(list, b) { list.forEach(([x, y, z]) => this.put(x, y, z, b)); return this; }
  /* roof with two slopes over the walls x0..x1, z0..z1. y: the row right above the walls. axis: where the ridge points */
  gable(x0, z0, x1, z1, y, roof, wall, axis = "x", over = 1, ridge) {
    const X = axis === "x", a0 = (X ? z0 : x0) - 1, a1 = (X ? z1 : x1) + 1, l0 = X ? x0 : z0, l1 = X ? x1 : z1;
    const P = (l, yy, a, b, k) => X ? this.put(l, yy, a, b, k) : this.put(a, yy, l, b, k);
    for (let i = 0; a0 + i <= a1 - i; i++) {
      const lo = a0 + i, hi = a1 - i, yy = y - 1 + i;
      if (wall && i) for (let a = lo + 1; a < hi; a++) for (const l of [l0, l1]) P(l, yy, a, wall);
      for (let l = l0 - over; l <= l1 + over; l++) {
        if (lo === hi) P(l, yy, lo, ridge || SL(roof));
        else { P(l, yy, lo, ST(roof, X ? "south" : "east")); P(l, yy, hi, ST(roof, X ? "north" : "west")); }
      }
    }
    return this;
  }
  /* roof with four slopes */
  hip(x0, z0, x1, z1, y, roof, levels = 99, cap) {
    let i = 0;
    for (; i < levels; i++) {
      const a = x0 - 1 + i, b = x1 + 1 - i, c = z0 - 1 + i, d = z1 + 1 - i, yy = y - 1 + i; if (a > b || c > d) break;
      if (a === b || c === d) { this.fill(a, yy, c, b, yy, d, cap || SL(roof)); return this; }
      for (let x = a; x <= b; x++) { this.put(x, yy, c, ST(roof, "south")); this.put(x, yy, d, ST(roof, "north")); }
      for (let z = c + 1; z < d; z++) { this.put(a, yy, z, ST(roof, "east")); this.put(b, yy, z, ST(roof, "west")); }
    }
    return this;
  }
  /* circle (or just its edge) with its centre at cx, cz; a centre like 4.5 makes an even circle */
  disc(cx, y, cz, r, b, ring, keep) {
    const inn = (x, z) => Math.hypot(x - cx, z - cz) <= r + .3;
    for (let x = Math.floor(cx - r - 1); x <= cx + r + 1; x++) for (let z = Math.floor(cz - r - 1); z <= cz + r + 1; z++)
      if (inn(x, z) && (!ring || !(inn(x - 1, z) && inn(x + 1, z) && inn(x, z - 1) && inn(x, z + 1)))) this.put(x, y, z, b, keep);
    return this;
  }
  tube(cx, cz, r, y0, y1, b) { for (let y = y0; y <= y1; y++) this.disc(cx, y, cz, r, b, true); return this; }
  ball(cx, cy, cz, r, b, shell, keep) {
    const inn = (x, y, z) => Math.hypot(x - cx, y - cy, z - cz) <= r;
    for (let x = Math.floor(cx - r); x <= cx + r; x++) for (let y = Math.floor(cy - r); y <= cy + r; y++) for (let z = Math.floor(cz - r); z <= cz + r; z++)
      if (inn(x, y, z) && (!shell || !(inn(x - 1, y, z) && inn(x + 1, y, z) && inn(x, y - 1, z) && inn(x, y + 1, z) && inn(x, y, z - 1) && inn(x, y, z + 1)))) this.put(x, y, z, b, keep);
    return this;
  }
  /* a door you walk through facing f */
  door(x, y, z, f, w = "oak", hinge = "left") { for (const h of ["lower", "upper"]) this.put(x, y + (h === "upper" ? 1 : 0), z, `${w}_door[facing=${f},half=${h},hinge=${hinge}]`); return this; }
  bed(x, y, z, f, c = "red") { const [dx, dz] = VEC[f]; this.put(x, y, z, `${c}_bed[facing=${f},part=foot]`); this.put(x + dx, y, z + dz, `${c}_bed[facing=${f},part=head]`); return this; }
  win(x, y, z, b = "glass_pane") { return this.put(x, y, z, b); }
  torch(x, y, z, f) { return this.put(x, y, z, f ? `wall_torch[facing=${f}]` : "torch"); }
  shutters(x, y, z, f, w = "oak") { return this.put(x, y, z, `${w}_trapdoor[facing=${f},half=bottom,open=true]`); }
  /* a tree: trunk and a round crown */
  tree(x, z, h, w = "oak", r = 2.3, y = 0) { this.fill(x, y, z, x, y + h - 1, z, LG(w)); this.ball(x, y + h, z, r, w + "_leaves[persistent=true]", false, true); return this; }

  /* ---------- turning it into data ---------- */
  finish() {
    const all = [...this.m.values()], get = (x, y, z) => { const q = this.m.get(`${x},${y},${z}`); return q ? parse(q.b) : null; }, kind = q => q && B[q.id].s;
    const str = (id, p) => { const k = Object.keys(p).sort(); return k.length ? `${id}[${k.map(i => `${i}=${p[i]}`).join(",")}]` : id; };
    const firm = q => q && solid(str(q.id, q.p)) && !B[q.id].leaf;
    for (const q of all) {
      const {id, p: p0} = parse(q.b), p = {...p0}, d = B[id], near = f => get(q.x + VEC[f][0], q.y, q.z + VEC[f][1]);
      if (d.s === "fence" || d.s === "pane" || d.s === "wall") for (const f of DIRS) {
        const n = near(f), t = kind(n), gate = t === "gate" && DIRS.indexOf(n.p.facing) % 2 !== DIRS.indexOf(f) % 2;
        const on = firm(n) || t === d.s || gate && d.s !== "pane" || d.s === "pane" && (n && n.id === "glass" || t === "wall") || d.s === "wall" && t === "pane";
        p[f] = d.s === "wall" ? on ? "low" : "none" : String(!!on);
      }
      if (d.s === "wall") p.up = "true";
      if (d.s === "stairs") {
        const f = p.facing, half = p.half || "bottom", same = n => kind(n) === "stairs" && (n.p.half || "bottom") === half, cross = n => DIRS.indexOf(n.p.facing) % 2 !== DIRS.indexOf(f) % 2;
        const free = k => { const n = near(k); return !same(n) || n.p.facing !== f; }, a = near(f), b = near(opp(f));
        p.half = half; p.shape = "straight";
        if (same(a) && cross(a) && free(opp(a.p.facing))) p.shape = a.p.facing === ccw(f) ? "outer_left" : "outer_right";
        else if (same(b) && cross(b) && free(b.p.facing)) p.shape = b.p.facing === ccw(f) ? "inner_left" : "inner_right";
      }
      q.out = str(id, p); q.id = id;
    }
    /* steps: each stage, floor by floor. Two-part blocks (doors, beds) stay together, and very small layers join the one before */
    const steps = [];
    this.stages.forEach((name, si) => {
      const rows = new Map();
      for (const q of all) if (q.s === si) { const p = parse(q.b).p, y = q.y - (/_door$/.test(q.id) && p.half === "upper" ? 1 : 0); rows.set(y, (rows.get(y) || []).concat(q)); }
      const ys = [...rows.keys()].sort((a, b) => a - b); let last = null;
      for (const y of ys) { const r = rows.get(y); if (last && (r.length < 5 || last.q.length < 5)) last.q.push(...r); else steps.push(last = {s: name, q: r.slice(), many: ys.length > 1}); }
    });
    const min = [0, 1, 2].map(i => Math.min(...all.map(q => [q.x, q.y, q.z][i]))), max = [0, 1, 2].map(i => Math.max(...all.map(q => [q.x, q.y, q.z][i])));
    min[1] = Math.min(0, min[1]);
    const palette = [], pi = n => { let i = palette.indexOf(n); if (i < 0) i = palette.push(n) - 1; return i; }, seen = {}, total = {};
    const out = steps.map(st => {
      const n = seen[st.s] = (seen[st.s] || 0) + 1, count = steps.filter(x => x.s === st.s).length;
      st.q.sort((a, b) => a.y - b.y || a.z - b.z || a.x - b.x);
      const b = []; for (const q of st.q) { b.push(pi(q.out), q.x - min[0], q.y - min[1], q.z - min[2]); total[q.id] = (total[q.id] || 0) + 1; }
      return count > 1 ? {s: st.s, l: n, of: count, b} : {s: st.s, b};
    });
    const since = Math.max(...Object.keys(total).map(id => B[id].v));
    return {size: max.map((v, i) => v - min[i] + 1), palette, steps: out, count: all.length, since};
  }
}
