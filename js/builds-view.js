/* 3D viewer for the Builds pages (WebGL2, no libraries). Textures are painted here from the recipes in js/builds-blocks.js.
   const v = new BuildView(canvas, data, {step, ghost, spin}); v.setStep(n); v.setGhost(on); v.setSpin(on); v.home(); v.destroy()
   data = {size: [w, h, d], palette: ["oak_planks", ...], ground, steps: [{b: [palette, x, y, z, ...]}, ...]} */
(function () {
  const {B, T, parse, boxes, solid} = window.BB;
  /* ---------- textures ---------- */
  const hex = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
  const rnd = (x, y, s) => { let h = (x * 374761393 + y * 668265263 + s * 974634777) | 0; h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
  const names = Object.keys(T), layerOf = Object.fromEntries(names.map((n, i) => [n, i]));
  const BOOKS = [[150, 48, 40], [52, 88, 140], [70, 120, 60], [150, 110, 50], [110, 60, 130]];
  function paint(name) {
    const [kind, a, b] = T[name], c = hex(a), c2 = b ? hex(b) : c, out = new Uint8ClampedArray(1024), seed = name.length * 7 + name.charCodeAt(0);
    for (let y = 0; y < 16; y++) for (let x = 0; x < 16; x++) {
      const n = rnd(x, y, seed), n2 = rnd(x >> 1, y >> 1, seed + 3), row = y >> 2; let k = .94 + n * .12, col = c, al = 255;
      switch (kind) {
        case "planks": k = .93 + rnd(x >> 2, y, seed) * .1 + rnd(row, 1, seed) * .06; if (y % 4 === 3) k *= .72; else if (x === (row % 2 ? 4 : 12)) k *= .8; break;
        case "bark": k = .78 + rnd(x, y >> 2, seed) * .42; if (rnd(x, 0, seed) > .72) k *= .75; break;
        case "birch": k = .92 + n * .1; if (rnd(x >> 2, y, seed) > .86) k = .25; break;
        case "rings": { const d = Math.max(Math.abs(x - 7.5), Math.abs(y - 7.5)); if (d > 7) { col = c2; k = .8 + n * .3; } else k = (Math.floor(d) % 2 ? .84 : 1) + n * .06; break; }
        case "leaves": k = .5 + n * .42 + n2 * .28; break;
        case "cobble": { let d1 = 9, d2 = 9, id = 0;
          for (let i = -1; i < 5; i++) for (let j = -1; j < 5; j++) { const wi = (i + 4) % 4, wj = (j + 4) % 4, px = i * 4 + 4 * rnd(wi, wj, seed), py = j * 4 + 4 * rnd(wj, wi, seed + 9), d = Math.hypot(x - px, (y - py) * 1.15); if (d < d1) { d2 = d1; d1 = d; id = wi * 4 + wj; } else if (d < d2) d2 = d; }
          k = d2 - d1 < .9 ? .58 : .86 + rnd(id, 2, seed) * .3 + n * .06; if (b && n2 > .55) col = c2; break; }
        case "sbricks": { const r = y >> 3, xx = (x + (r ? 8 : 0)) % 16, yy = y % 8; k = .94 + n * .1; if (yy === 7 || xx === 15) k = .62; else if (yy === 0 || xx === 0) k = 1.14;
          if (b && (name === "cracked_stone_bricks" ? Math.abs((x * 1.7 + rnd(y, 0, seed) * 5) % 11 - 5) < 1 : n2 > .62)) col = c2; break; }
        case "bricks": { const r = y >> 2, xx = x + (r % 2 ? 4 : 0); if (y % 4 === 3 || xx % 8 === 7) { col = c2; k = .85 + n * .1; } else k = .86 + rnd(xx >> 3, r, seed) * .24 + n * .06; break; }
        case "sandstone": k = .95 + n * .06; if (y < 3) k += .05; if (y === 3 || y === 11) k *= .82; if (y > 11 && x % 5 === 0) k *= .9; break;
        case "smooth": k = .97 + n * .05; break;
        case "polished": k = .95 + n * .06; if (x === 0 || y === 0) k = 1.13; if (x === 15 || y === 15) k = .74; break;
        case "stone": k = .86 + rnd(x >> 2, y, seed) * .14 + n * .08; break;
        case "dirt": k = .78 + n2 * .22 + n * .18; break;
        case "gravel": k = .62 + rnd(x >> 1, (y + (x >> 1)) >> 1, seed) * .5 + n * .1; break;
        case "sand": k = .93 + n * .1; break;
        case "wool": k = .9 + n * .08 + ((x + y) % 4 === 0 ? -.07 : 0) + ((x - y + 16) % 4 === 0 ? .06 : 0); break;
        case "speck": if (n2 > .68 || n > .9) { col = c2; k = .85 + n * .2; } else k = .85 + n * .25; break;
        case "spots": if (Math.min(Math.hypot(x - 4, y - 4), Math.hypot(x - 12, y - 10)) < 2.6) { col = c2; k = .97; } else k = .93 + n * .1; break;
        case "books": if (y < 2 || y > 13 || y === 7 || y === 8) k = .95 + n * .08; else { col = BOOKS[Math.floor(rnd(x >> 1, y >> 3, seed) * 5)]; k = x % 2 ? .75 : 1.05; if (y === 4 || y === 11) k *= 1.25; } break;
        case "craft": k = .9 + n * .1; if (y < 3) k *= .7; if (x === 0 || x === 15) k *= .75; if (y > 5 && y < 12 && (x === 4 || x === 10)) { col = [200, 200, 200]; k = .9; } if (y > 4 && y < 7 && x > 2 && x < 6) { col = [90, 60, 34]; k = 1; } break;
        case "crafttop": k = .95 + n * .08; if (x === 0 || y === 0 || x === 15 || y === 15) k = .6; else if (x % 5 === 0 || y % 5 === 0) k = .72; break;
        case "furnace": k = .86 + n * .16; if (x > 2 && x < 13 && y > 8 && y < 14) { col = y > 11 ? [240, 140, 40] : [40, 34, 32]; k = y > 11 ? .7 + n * .5 : 1; } if (x > 3 && x < 12 && y > 2 && y < 5) { col = [52, 52, 54]; k = 1; } break;
        case "hay": k = .8 + rnd(x, y >> 2, seed) * .35; if (y === 4 || y === 11) { col = [150, 50, 30]; k = .95; } break;
        case "stripes": k = x % 4 === 0 ? .74 : .95 + n * .08; break;
        case "jack": { k = x % 4 === 0 ? .78 : .95 + n * .08; const eye = y > 3 && y < 8 && (Math.abs(x - 4) < (y - 3) * .7 || Math.abs(x - 11) < (y - 3) * .7), m = y > 9 && y < 13 && x > 2 && x < 13 && !(y === 10 && (x === 5 || x === 10)); if (eye || m) { col = [255, 226, 110]; k = 1; } break; }
        case "grass": k = .84 + n * .2 + n2 * .08; break;
        case "grassside": if (y < 3 || y === 3 && n > .45 || y === 4 && n > .75) { col = c2; k = .86 + n * .2; } else k = .78 + n2 * .22 + n * .18; break;
        case "glass": { const e = x === 0 || y === 0 || x === 15 || y === 15; al = e ? 235 : x + y === 8 || x + y === 9 || x + y === 22 ? 120 : 46; k = e ? .92 : 1.1; break; }
        case "bars": if (x % 4 === 1 || x % 4 === 2) k = x % 4 === 1 ? 1.05 : .7; else if (y === 2 || y === 13) k = .85; else al = 0; break;
        case "water": k = .88 + rnd(x >> 2, y, seed) * .25; al = 168; break;
        case "lava": if (n2 > .5) col = [255, 190, 60]; k = .85 + n * .25; break;
        case "portal": k = .6 + rnd((x + y) >> 1, x >> 2, seed) * .9; al = 190; break;
        case "farm": k = y % 4 < 1 ? .62 : .86 + n * .2; break;
        case "wheat": al = x % 3 !== 0 && y > 1 + rnd(x, 0, seed) * 4 ? 255 : 0; if (y > 7) col = [150, 150, 60]; k = .82 + n * .3; break;
        case "crop": al = y > 6 && rnd(x, y >> 1, seed) > .38 && Math.abs(x - 8) < y - 4 ? 255 : 0; if (y > 13) col = c2; k = .75 + n * .4; break;
        case "flower": { const d = Math.hypot(x - 7.5, y - 5.5); al = d < 3 || (x === 7 || x === 8) && y > 7 || y > 10 && Math.abs(x - 7.5) < 3 && (x + y) % 2 ? 255 : 0; if (d >= 3) col = [70, 130, 46]; else if (d < 1.2) col = [60, 30, 20]; k = .85 + n * .2; break; }
        case "vine": al = rnd(x >> 1, y >> 1, seed) > .34 ? 255 : 0; k = .62 + n * .55; break;
        case "ladder": { const r = x === 2 || x === 3 || x === 12 || x === 13; al = r || y % 4 === 1 || y % 4 === 2 ? 255 : 0; k = r ? .95 : y % 4 === 1 ? 1.05 : .75; break; }
        case "torch": if (y < 8) { col = [255, 214, 90]; k = y < 7 ? 1 : .85; } else k = x % 2 ? .8 : 1; break;
        case "lantern": if (x > 5 && x < 10 && y > 8 && y < 15) k = 1 + n * .1; else { col = [62, 68, 84]; k = .85 + n * .25; } break;
        case "chest": k = .92 + n * .1; if (x < 2 || x > 13 || y < 3 || y > 13) k *= .62; if (y === 7) k *= .5; if (x > 6 && x < 9 && y > 5 && y < 10) { col = [205, 205, 205]; k = 1; } break;
        case "door": k = .92 + n * .1; if (x < 1 || x > 14) k *= .7; else if (x === 8 || y === 1 || y === 14) k *= .75; if (y > 3 && y < 12 && (x === 4 || x === 12)) k *= .86; if (x === 13 && (y === 8 || y === 9)) { col = [60, 60, 62]; k = 1; } break;
        case "trapdoor": k = .94 + n * .08; if (x < 2 || y < 2 || x > 13 || y > 13) k *= .82; else if (x % 4 === 2 || y % 4 === 2) k *= .7; break;
      }
      const i = (y * 16 + x) * 4; out[i] = col[0] * k; out[i + 1] = col[1] * k; out[i + 2] = col[2] * k; out[i + 3] = al;
    }
    return out;
  }
  const tiles = {};
  const tile = n => tiles[n] || (tiles[n] = paint(n));
  /* small picture of a block for the materials list: its texture with a bite taken out to hint at the shape */
  const CUT = {slab: [[0, 0, 16, 8]], stairs: [[8, 0, 8, 8]], fence: [[0, 0, 4, 16], [12, 0, 4, 16], [6, 3, 4, 3], [6, 9, 4, 7]], wall: [[0, 0, 4, 4], [12, 0, 4, 4]], carpet: [[0, 0, 16, 12]], gate: [[0, 0, 16, 3], [2, 12, 12, 4]],
    torch: [[0, 0, 7, 16], [9, 0, 7, 16], [0, 0, 16, 5]], bed: [[0, 0, 16, 6]], lantern: [[0, 0, 5, 16], [11, 0, 5, 16], [0, 0, 16, 6]], pot: [[0, 0, 4, 16], [12, 0, 4, 16], [0, 0, 16, 8]], chain: [[0, 0, 7, 16], [9, 0, 7, 16]], anvil: [[0, 6, 4, 5], [12, 6, 4, 5], [0, 0, 16, 2]]};
  function icon(id, cv) {
    cv.width = cv.height = 16; const g = cv.getContext("2d"), d = B[id], im = g.createImageData(16, 16);
    im.data.set(tile(d.t[3] && d.s !== "bed" ? d.t[3] : d.t[0])); g.putImageData(im, 0, 0);
    (CUT[d.s] || []).forEach(r => g.clearRect(...r));
  }

  /* ---------- WebGL ---------- */
  const VS = `#version 300 es
  in vec3 p; in vec3 t; in vec3 c; uniform mat4 m; uniform float drop; out vec3 vt; out vec3 vc;
  void main(){ vt = t; vc = c; gl_Position = m * vec4(p + vec3(0., c.y * drop, 0.), 1.); }`;
  const FS = `#version 300 es
  precision mediump float; precision mediump sampler2DArray; in vec3 vt; in vec3 vc; uniform sampler2DArray s; uniform float ghost, hl; out vec4 o;
  void main(){ vec4 k = texture(s, vec3(vt.xy, floor(vt.z + .5))); if (k.a < .12) discard;
    vec3 q = k.rgb * mix(vc.x, 1., vc.z); q = mix(q, vec3(1., .80, .38), vc.y * hl);
    o = ghost > 0. ? vec4(mix(q, vec3(.72, .80, .88), .45) * ghost, ghost) : vec4(q * k.a, k.a); }`;
  /* the six faces: direction, light, corners (counter-clockwise from outside) */
  const FACES = [
    {n: [0, 1, 0], l: 1, q: [[0, 1, 1], [1, 1, 1], [1, 1, 0], [0, 1, 0]]}, {n: [0, -1, 0], l: .5, q: [[0, 0, 0], [1, 0, 0], [1, 0, 1], [0, 0, 1]]},
    {n: [0, 0, 1], l: .86, q: [[0, 0, 1], [1, 0, 1], [1, 1, 1], [0, 1, 1]]}, {n: [0, 0, -1], l: .74, q: [[1, 0, 0], [0, 0, 0], [0, 1, 0], [1, 1, 0]]},
    {n: [1, 0, 0], l: .66, q: [[1, 0, 1], [1, 0, 0], [1, 1, 0], [1, 1, 1]]}, {n: [-1, 0, 0], l: .66, q: [[0, 0, 0], [0, 0, 1], [0, 1, 1], [0, 1, 0]]}
  ];
  const FACING = {north: 3, south: 2, east: 4, west: 5}, ONE = [1, 1, 1, 1];

  class BuildView {
    constructor(cv, data, o) {
      this.cv = cv; this.d = data; o = o || {};
      const gl = this.gl = cv.getContext("webgl2", {antialias: true, alpha: true, premultipliedAlpha: true, preserveDrawingBuffer: !!o.shot});
      if (!gl) throw new Error("no webgl2");
      this.step = o.step === undefined ? data.steps.length : o.step; this.ghost = !!o.ghost; this.spin = !!o.spin; this.hl = 0; this.drop = 0; this.off = [];
      const [w, h, d] = data.size, P = this.P = 1;
      this.W = w + 2 * P; this.H = h + 1; this.D = d + 2 * P;
      this.grid = new Int32Array(this.W * this.H * this.D).fill(-1); this.blocks = [];
      data.steps.forEach((s, si) => { for (let i = 0; i < s.b.length; i += 4) {
        const n = data.palette[s.b[i]], x = s.b[i + 1], y = s.b[i + 2], z = s.b[i + 3];
        this.grid[this.at(x, y, z)] = this.blocks.length; this.blocks.push({n, x, y, z, s: si, solid: solid(n), id: parse(n).id}); } });
      this.init(); this.home(); this.mesh(); this.bind(); this.resize();
      const ro = new ResizeObserver(() => this.resize()); ro.observe(cv); this.off.push(() => ro.disconnect());
    }
    at(x, y, z) { return x + this.P + (z + this.P) * this.W + y * this.W * this.D; }
    get(x, y, z) { if (x < 0 || z < 0 || y < 0 || x >= this.d.size[0] || z >= this.d.size[2] || y >= this.d.size[1]) return null; const i = this.grid[this.at(x, y, z)]; return i < 0 ? null : this.blocks[i]; }
    init() {
      const gl = this.gl, sh = (t, s) => { const x = gl.createShader(t); gl.shaderSource(x, s); gl.compileShader(x); if (!gl.getShaderParameter(x, gl.COMPILE_STATUS) && !gl.isContextLost()) throw new Error(gl.getShaderInfoLog(x)); return x; };
      const pr = gl.createProgram(); gl.attachShader(pr, sh(gl.VERTEX_SHADER, VS)); gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, FS));
      ["p", "t", "c"].forEach((a, i) => gl.bindAttribLocation(pr, i, a)); gl.linkProgram(pr); gl.useProgram(pr);
      this.u = Object.fromEntries(["m", "drop", "ghost", "hl"].map(n => [n, gl.getUniformLocation(pr, n)]));
      const A = gl.TEXTURE_2D_ARRAY, all = new Uint8Array(1024 * names.length); names.forEach((n, i) => all.set(tile(n), i * 1024));
      gl.bindTexture(A, gl.createTexture()); gl.texImage3D(A, 0, gl.RGBA8, 16, 16, names.length, 0, gl.RGBA, gl.UNSIGNED_BYTE, all); gl.generateMipmap(A);
      gl.texParameteri(A, gl.TEXTURE_MAG_FILTER, gl.NEAREST); gl.texParameteri(A, gl.TEXTURE_MIN_FILTER, gl.NEAREST_MIPMAP_LINEAR);
      gl.texParameteri(A, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(A, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      gl.enable(gl.DEPTH_TEST); gl.depthFunc(gl.LEQUAL); gl.enable(gl.CULL_FACE); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
      this.parts = {};
      for (const k of ["ground", "solid", "clear", "ghost"]) {
        const va = gl.createVertexArray(), bf = gl.createBuffer(); gl.bindVertexArray(va); gl.bindBuffer(gl.ARRAY_BUFFER, bf);
        for (let i = 0; i < 3; i++) { gl.enableVertexAttribArray(i); gl.vertexAttribPointer(i, 3, gl.FLOAT, false, 36, i * 12); }
        this.parts[k] = {va, bf, n: 0};
      }
      this.groundMesh();
    }
    upload(k, arr) { const gl = this.gl, p = this.parts[k]; gl.bindBuffer(gl.ARRAY_BUFFER, p.bf); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(arr), gl.DYNAMIC_DRAW); p.n = arr.length / 9; }
    /* the patch of land under the build, with rounded corners; it isn't part of the materials */
    groundMesh() {
      const out = [], [w, , d] = this.d.size, g = {sand: "sand", snow: "snow_block", nether: "netherrack", water: "water"}[this.d.ground] || "grass_block", t = B[g].t, M = 3;
      const land = (x, z) => { const ox = x < 0 ? -x : x >= w ? x - w + 1 : 0, oz = z < 0 ? -z : z >= d ? z - d + 1 : 0; return ox <= M && oz <= M && !(ox && oz && ox + oz > M + 1); };
      for (let x = -M; x < w + M; x++) for (let z = -M; z < d + M; z++) if (land(x, z)) FACES.forEach((F, f) => {
        if (f === 1 || f && land(x + F.n[0], z + F.n[2])) return;
        this.quad(out, [x, -1, z, x + 1, 0, z + 1], F, layerOf[f ? t[0] : t[1]], ONE, 0, 0);
      });
      this.upload("ground", out);
    }
    /* one face of a box: two triangles, 9 numbers per corner (place, texture, light / just placed / glow) */
    quad(out, b, F, layer, ao, isNew, glow) {
      const fr = (a, hi) => { const r = a - Math.floor(a); return r === 0 && hi ? 1 : r; };
      const v = F.q.map((q, i) => {
        const x = q[0] ? b[3] : b[0], y = q[1] ? b[4] : b[1], z = q[2] ? b[5] : b[2];
        let u = F.n[0] ? fr(z, q[2]) : fr(x, q[0]); if (F.n[2] < 0 || F.n[0] > 0) u = 1 - u;
        return [x, y, z, u, F.n[1] ? fr(z, q[2]) : 1 - fr(y, q[1]), layer, F.l * ao[i], isNew, glow];
      });
      for (const i of ao[0] + ao[2] >= ao[1] + ao[3] ? [0, 1, 2, 0, 2, 3] : [1, 2, 3, 1, 3, 0]) out.push(...v[i]);
    }
    block(out, b, see, isNew) {
      const d = B[b.id], {p} = parse(b.n), glow = d.glow || 0, {x, y, z} = b;
      const tex = (f, slot) => {
        if (slot !== undefined) return layerOf[d.t[slot]];
        if (d.face && f === FACING[p.facing || "south"]) return layerOf[d.t[3]];
        if (d.axis && p.axis && p.axis !== "y") return layerOf[(p.axis === "x" ? f > 3 : f === 2 || f === 3) ? d.t[1] : d.t[0]];
        return layerOf[f === 0 ? d.t[1] : f === 1 ? d.t[2] : d.t[0]];
      };
      if (d.s === "cross") {
        const y0 = y - (d.low ? .0625 : 0), L = layerOf[d.t[0]];
        for (const A of [[.1, .1, .9, .9], [.9, .1, .1, .9], [.9, .9, .1, .1], [.1, .9, .9, .1]]) {
          const c = [[A[0], 0, A[1], 0, 1], [A[2], 0, A[3], 1, 1], [A[2], 1, A[3], 1, 0], [A[0], 1, A[1], 0, 0]].map(q => [x + q[0], y0 + q[1], z + q[2], q[3], q[4], L, .95, isNew, glow]);
          for (const i of [0, 1, 2, 0, 2, 3]) out.push(...c[i]);
        }
        return;
      }
      const occ = r => { const q = see(x + r[0], y + r[1], z + r[2]); return q && q.solid ? 1 : 0; };
      for (const bx of boxes(b.n)) {
        let top = bx[4]; if (d.s === "water") { const up = see(x, y + 1, z); if (up && up.id === b.id) top = 16; }
        const W = [x + bx[0] / 16, y + bx[1] / 16, z + bx[2] / 16, x + bx[3] / 16, y + top / 16, z + bx[5] / 16];
        const edges = [top === 16, bx[1] === 0, bx[5] === 16, bx[2] === 0, bx[3] === 16, bx[0] === 0];
        FACES.forEach((F, f) => {
          if (edges[f]) { if (f === 1 && y === 0) return; const q = see(x + F.n[0], y + F.n[1], z + F.n[2]); if (q && (q.solid || q.id === b.id && (d.blend || d.s === "water"))) return; }
          let ao = ONE;
          if (edges[f] && b.solid) { const ax = F.n[0] ? [1, 2] : F.n[1] ? [0, 2] : [0, 1]; ao = F.q.map(c => {
            const off = k => { const r = F.n.slice(); k.forEach(i => { r[i] = c[i] ? 1 : -1; }); return occ(r); }, s1 = off([ax[0]]), s2 = off([ax[1]]);
            return 1 - (s1 && s2 ? 3 : s1 + s2 + off(ax)) * .14;
          }); }
          this.quad(out, W, F, tex(f, bx[6]), ao, isNew, glow);
        });
      }
    }
    mesh() {
      const n = this.step, A = [], C = [], G = [];
      const see = (x, y, z) => { const b = this.get(x, y, z); return b && b.s < n ? b : null; }, all = (x, y, z) => this.get(x, y, z);
      for (const b of this.blocks) {
        if (b.s < n) this.block(B[b.id].blend ? C : A, b, see, b.s === n - 1 ? 1 : 0);
        else if (this.ghost) this.block(G, b, all, 0);
      }
      this.upload("solid", A); this.upload("clear", C); this.upload("ghost", G); this.dirty();
    }
    /* show the first n steps; the last one glows and, going forward, drops into place */
    setStep(n, quiet) {
      const up = n === this.step + 1; this.step = Math.max(0, Math.min(this.d.steps.length, n)); this.mesh();
      const calm = matchMedia("(prefers-reduced-motion:reduce)").matches || document.documentElement.classList.contains("lite");
      this.t0 = performance.now(); this.anim = up && !quiet && !calm; this.hl = quiet ? 0 : .42; this.dirty();
    }
    setGhost(on) { this.ghost = on; this.mesh(); }
    setSpin(on) { this.spin = on; this.last = 0; this.dirty(); }
    home() { const [w, h, d] = this.d.size; this.yaw = this.d.yaw === undefined ? .62 : this.d.yaw; this.pitch = .4; this.zoom = 1; this.c = [w / 2, h / 2, d / 2]; this.dirty(); }
    /* directions on screen, in world terms: right, up, towards the eye */
    axes() { const cy = Math.cos(this.yaw), sy = Math.sin(this.yaw), cp = Math.cos(this.pitch), sp = Math.sin(this.pitch); return [[cy, 0, -sy], [-sy * sp, cp, -cy * sp], [sy * cp, sp, cy * cp]]; }
    mat() {
      const [w, h, d] = this.d.size, asp = this.cv.width / this.cv.height || 1, fov = .62, r = Math.hypot(w + 2, h, d + 2) / 2, f = 1 / Math.tan(fov / 2), R = Math.hypot(w + 2, d + 2) / 2;
      const dist = (Math.max((h / 2 * .92 + R * .39) * f, R * f / asp) + R * .5) / this.zoom, near = Math.max(.1, dist - r * 2.5), far = dist + r * 3, X = this.axes();
      const V = X.map(a => -(a[0] * this.c[0] + a[1] * this.c[1] + a[2] * this.c[2])); V[2] -= dist;
      const A = (far + near) / (near - far), E = 2 * far * near / (near - far), o = [];
      for (let k = 0; k < 4; k++) { const v = k < 3 ? [X[0][k], X[1][k], X[2][k], 0] : [...V, 1]; o.push(f / asp * v[0], f * v[1], A * v[2] + E * v[3], -v[2]); }
      this.unit = 2 * dist / f; return o;
    }
    dirty() { if (!this.raf && !this.dead) this.raf = requestAnimationFrame(t => { this.raf = 0; this.draw(t); }); }
    draw(t) {
      const gl = this.gl; if (gl.isContextLost() || this.dead) return;
      if (this.spin && !this.held) this.yaw += Math.min(50, t - (this.last || t)) * .00022;
      this.last = t;
      const k = this.anim ? Math.min(1, Math.max(0, t - this.t0) / 320) : 1; this.drop = Math.pow(1 - k, 3) * .9; if (k >= 1) this.anim = false;
      gl.viewport(0, 0, this.cv.width, this.cv.height); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
      gl.uniformMatrix4fv(this.u.m, false, this.mat()); gl.uniform1f(this.u.drop, this.drop); gl.uniform1f(this.u.hl, this.hl); gl.uniform1f(this.u.ghost, 0);
      const go = n => { const p = this.parts[n]; if (p.n) { gl.bindVertexArray(p.va); gl.drawArrays(gl.TRIANGLES, 0, p.n); } };
      gl.disable(gl.BLEND); if (this.d.ground !== "water") go("ground"); go("solid");
      gl.enable(gl.BLEND); if (this.d.ground === "water") go("ground"); go("clear");
      if (this.parts.ghost.n) { gl.uniform1f(this.u.ghost, .2); gl.colorMask(false, false, false, false); go("ghost"); gl.colorMask(true, true, true, true); go("ghost"); }
      if (this.spin && !this.held && !document.hidden && this.vis !== false || this.anim) this.dirty();
    }
    resize() {
      const k = Math.min(2, devicePixelRatio || 1), w = Math.round(this.cv.clientWidth * k), h = Math.round(this.cv.clientHeight * k); if (!w || !h) return;
      if (w !== this.cv.width || h !== this.cv.height) { this.cv.width = w; this.cv.height = h; }
      cancelAnimationFrame(this.raf); this.raf = 0; this.draw(performance.now());
    }
    turn(a, b) { this.yaw += a; this.pitch = Math.max(-.15, Math.min(1.5, this.pitch + b)); }
    pan(dx, dy) { const k = this.unit / this.cv.clientHeight, [R, U] = this.axes(); this.d.size.forEach((s, i) => { this.c[i] = Math.max(-2, Math.min(s + 2, this.c[i] - R[i] * dx * k + U[i] * dy * k)); }); }
    zoomBy(k) { this.zoom = Math.max(.45, Math.min(6, this.zoom * k)); this.dirty(); }
    /* one finger or the mouse turns it; two fingers zoom and move; right button or Shift moves; the wheel zooms */
    bind() {
      const cv = this.cv, pts = new Map(); let pinch = 0, mid = null;
      const on = (el, ev, fn, o) => { el.addEventListener(ev, fn, o); this.off.push(() => el.removeEventListener(ev, fn, o)); };
      on(cv, "pointerdown", e => { pts.set(e.pointerId, [e.clientX, e.clientY]); this.held = true; pinch = 0; mid = null; try { cv.setPointerCapture(e.pointerId); } catch (x) {} });
      on(cv, "pointermove", e => {
        const p = pts.get(e.pointerId); if (!p) return; const dx = e.clientX - p[0], dy = e.clientY - p[1]; pts.set(e.pointerId, [e.clientX, e.clientY]);
        if (pts.size === 1) { if (e.buttons & 6 || e.shiftKey) this.pan(dx, dy); else this.turn(-dx * .0085, dy * .0085); }
        else if (pts.size === 2) { const [a, b] = [...pts.values()], d = Math.hypot(a[0] - b[0], a[1] - b[1]), m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; if (pinch) this.zoomBy(d / pinch); if (mid) this.pan(m[0] - mid[0], m[1] - mid[1]); pinch = d; mid = m; }
        this.dirty();
      });
      const up = e => { pts.delete(e.pointerId); pinch = 0; mid = null; if (!pts.size) { this.held = false; this.last = 0; this.dirty(); } };
      on(cv, "pointerup", up); on(cv, "pointercancel", up); on(cv, "contextmenu", e => e.preventDefault());
      on(cv, "wheel", e => { e.preventDefault(); this.zoomBy(Math.exp(-e.deltaY * .0014)); }, {passive: false});
      on(cv, "keydown", e => {
        const k = {ArrowLeft: [-.12, 0], ArrowRight: [.12, 0], ArrowUp: [0, .1], ArrowDown: [0, -.1]}[e.key];
        if (k) this.turn(...k); else if (e.key === "+" || e.key === "=") this.zoomBy(1.15); else if (e.key === "-") this.zoomBy(1 / 1.15); else return;
        e.preventDefault(); e.stopPropagation(); this.dirty();
      });
      /* phones drop the 3D context when memory runs low: build it again when it comes back */
      on(cv, "webglcontextlost", e => e.preventDefault()); on(cv, "webglcontextrestored", () => { this.init(); this.mesh(); });
      on(document, "visibilitychange", () => { this.last = 0; this.dirty(); });
      const io = new IntersectionObserver(r => { this.vis = r[0].isIntersecting; if (this.vis) { this.last = 0; this.dirty(); } }); io.observe(cv); this.off.push(() => io.disconnect());
    }
    destroy() { this.dead = true; cancelAnimationFrame(this.raf); this.off.forEach(f => f()); const x = this.gl.getExtension("WEBGL_lose_context"); if (x) x.loseContext(); }
  }
  window.BuildView = BuildView; window.BuildIcon = icon;
})();
