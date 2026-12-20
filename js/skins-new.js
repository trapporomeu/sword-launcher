/* 100+ more SwordLauncher skins, all our own designs, painted by code in the normal 64x64 format.
   window.NewSkins = {list: [{id, n: [en, pt, es], theme, color, r}], draw(skin) -> canvas, THEMES, COLORS}
   Ids are saved with the player's skin: never change or reuse one. */
(function () {
  const rgb = h => { h = h.length === 4 ? "#" + [...h.slice(1)].map(c => c + c).join("") : h; return [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)); };
  const sh = (c, d) => (typeof c === "string" ? rgb(c) : c).map(v => Math.max(0, Math.min(255, Math.round(v + d))));
  const rnd = (x, y, s = 0) => { let h = (x * 374761393 + y * 668265263 + s * 974634777) | 0; h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
  /* part: [base x, base y, overlay x, overlay y, w, h, d] */
  const PART = {head: [0, 0, 32, 0, 8, 8, 8], body: [16, 16, 16, 32, 8, 12, 4], ra: [40, 16, 40, 32, 4, 12, 4], la: [32, 48, 48, 48, 4, 12, 4], rl: [0, 16, 0, 32, 4, 12, 4], ll: [16, 48, 0, 48, 4, 12, 4]};
  const LIGHT = {front: 0, right: -8, left: -8, back: -5, top: 8, bottom: -22};
  class Skin {
    constructor() { this.cv = document.createElement("canvas"); this.cv.width = this.cv.height = 64; this.g = this.cv.getContext("2d"); this.im = this.g.createImageData(64, 64); }
    /* fn(face, x, y, u) -> colour or null; u: 0 at the front edge of a side face, counting backwards */
    paint(part, over, fn) {
      const p = PART[part], ox = p[over ? 2 : 0], oy = p[over ? 3 : 1], [, , , , w, h, d] = p;
      for (const [f, fx, fy, fw, fh] of [["right", 0, d, d, h], ["front", d, d, w, h], ["left", d + w, d, d, h], ["back", 2 * d + w, d, w, h], ["top", d, 0, w, d], ["bottom", d + w, 0, w, d]])
        for (let y = 0; y < fh; y++) for (let x = 0; x < fw; x++) {
          const c = fn(f, x, y, f === "right" ? fw - 1 - x : x); if (!c) continue;
          const tall = f === "top" || f === "bottom" ? 0 : -y * 1.1, q = sh(c, LIGHT[f] + tall + (rnd(x + fx, y + fy, w) - .5) * 9), i = ((oy + fy + y) * 64 + ox + fx + x) * 4;
          this.im.data[i] = q[0]; this.im.data[i + 1] = q[1]; this.im.data[i + 2] = q[2]; this.im.data[i + 3] = 255;
        }
      return this;
    }
    arms(over, fn) { this.paint("ra", over, (f, x, y, u) => fn(f, x, y, u, 0)); return this.paint("la", over, (f, x, y, u) => fn(f, f === "front" || f === "back" || f === "top" ? 3 - x : x, y, u, 1)); }
    legs(over, fn) { this.paint("rl", over, (f, x, y, u) => fn(f, x, y, u, 0)); return this.paint("ll", over, (f, x, y, u) => fn(f, f === "front" || f === "back" || f === "top" ? 3 - x : x, y, u, 1)); }
    done() { this.g.putImageData(this.im, 0, 0); return this.cv; }
  }
  const side = f => f === "right" || f === "left", flat = f => f === "top" || f === "bottom";
  /* special cloth: turns a plain colour into a pattern */
  const FX = {
    galaxy: (c, x, y, s) => { const n = rnd(x, y, 5 + s), m = Math.sin(x * .8 + y * .5 + s) + Math.cos(y * .7 - x * .4); return n > .93 ? "#ffffff" : n > .88 ? "#ffd6f5" : m > .9 ? sh(c, 62) : m > 0 ? sh(c, 24) : c; },
    fire: (c, x, y, s) => { const k = y + rnd(x, s, 3) * 5; return k > 11 ? "#ffd94a" : k > 8 ? "#ff8a1f" : k > 6 ? "#d8391a" : c; },
    ice: (c, x, y, s) => rnd(x, y, 8 + s) > .82 ? "#f2fdff" : (x + y + s) % 5 === 0 ? sh(c, 36) : c,
    circuit: (c, x, y, s) => (x + s) % 4 === 1 && y % 5 < 4 || y % 5 === 3 && (x + s) % 4 < 3 ? "#35f0c4" : c,
    plaid: (c, x, y) => x % 4 === 1 && y % 4 === 1 ? sh(c, 60) : x % 4 === 1 || y % 4 === 1 ? sh(c, -45) : c,
    stripes: (c, x, y) => y % 4 < 2 ? c : sh(c, 70),
    camo: (c, x, y, s) => { const n = rnd(x >> 1, y >> 1, 4 + s); return n > .66 ? sh(c, -38) : n < .28 ? sh(c, 34) : c; },
    dots: (c, x, y) => x % 3 === 1 && y % 3 === 1 ? "#ffffff" : c,
    flowers: (c, x, y, s) => rnd(x, y, 12 + s) > .86 ? "#ffd1e3" : rnd(x, y, 13 + s) > .9 ? "#ffe28a" : c,
    scales: (c, x, y) => (x + (y >> 1)) % 2 ? sh(c, 16) : sh(c, -14),
    rust: (c, x, y, s) => rnd(x, y, 21 + s) > .78 ? "#9a5a2c" : c,
    rainbow: (c, x, y) => ["#ff5d5d", "#ff9f45", "#ffe14d", "#5fd36a", "#4aa8ff", "#9b6bff"][(y >> 1) % 6]
  };

  function draw(sk) {
    const r = Object.assign({s: "#e0ac82", h: "#3b2617", hs: "short", e: "#3f6fb0", top: ["tee", "#3b6fb5"], legs: ["jeans", "#31415e"], shoes: ["#2b2b30", "#f0f0f0"], ex: []}, sk.r), o = new Skin();
    const fx = (c, x, y, s) => r.fx ? FX[r.fx](c, x, y, s) : c, has = k => r.ex.find(e => e[0] === k);
    const skin = r.s, A = r.animal;

    /* ---------- head ---------- */
    if (A) {
      const [kind, a, b, inner] = A, dark = "#1d1a1e";
      o.paint("head", 0, (f, x, y, u) => {
        if (f === "bottom") return b;
        if (f === "front") {
          if (kind === "panda") { if (y >= 3 && y <= 5 && (x <= 2 || x >= 5)) return y === 4 && (x === 1 || x === 6) ? "#ffffff" : y === 4 && (x === 2 || x === 5) ? "#2a5fa8" : b; if (y === 5 && (x === 3 || x === 4)) return dark; return a; }
          if (kind === "frog") { if (y === 5 && x > 0 && x < 7) return sh(a, -70); if (y >= 6) return b; return a; }
          if (kind === "duck") { if (y >= 4 && y <= 5 && x >= 2 && x <= 5) return y === 4 ? "#ffa726" : "#e08a12"; if (y === 3 && (x === 1 || x === 6)) return dark; return a; }
          if (kind === "shark") { if (y === 3 && (x === 1 || x === 6)) return dark; if (y === 5) return x % 2 ? "#ffffff" : "#7c1f2c"; if (y >= 6) return b; return a; }
          if (kind === "dino") { if (y === 3 && (x === 1 || x === 6)) return "#ffffff"; if (y === 3 && (x === 2 || x === 5)) return dark; if (y === 6) return x % 2 ? "#ffffff" : sh(a, -60); if (y === 7) return b; return a; }
          if (kind === "pig") { if (y >= 4 && y <= 5 && x >= 2 && x <= 5) return y === 4 && (x === 2 || x === 5) ? sh(a, -90) : b; if (y === 3 && (x === 1 || x === 6)) return dark; return a; }
          /* furry faces: light muzzle, dark nose */
          if (y === 3 && (x === 1 || x === 6)) return r.e === "glow" ? "#ffec6b" : dark; if (y === 3 && (x === 2 || x === 5) && kind !== "bee") return "#ffffff";
          if (y === 4 && (x === 3 || x === 4)) return kind === "bunny" || kind === "axolotl" ? "#e88aa2" : dark;
          if (kind === "tiger" && y < 2 && x % 3 !== 1 && (x + y) % 2) return dark; if (kind === "bee" && y % 3 === 1) return b; if (kind === "cow" && rnd(x >> 1, y >> 1, 6) > .6) return dark;
          if (y >= 4 && x >= 2 && x <= 5 || y >= 6 && x >= 1 && x <= 6 || kind === "fox" && y >= 5) return b; return a;
        }
        if (kind === "tiger" && (f === "top" ? y % 3 === 0 && x > 0 && x < 7 : y % 3 === 1 && rnd(x, y, 2) > .25)) return dark;
        if (kind === "bee" && (f === "top" ? y : u) % 4 > 1) return b; if (kind === "cow" && rnd(x >> 1, y >> 1, 4) > .62) return dark;
        if (kind === "dino" && (f === "top" || f === "back") && (x === 3 || x === 4) && y % 2 === 0) return b;
        if (kind === "fox" && side(f) && y >= 5 && u < 3) return b; return a;
      });
      /* ears and other bits stand out on the second layer */
      o.paint("head", 1, (f, x, y, u) => {
        const ear = kind === "bunny" ? [1, 2] : [0, 1], E = kind === "bunny" ? 4 : 2, col = kind === "panda" ? b : a, X = f === "back" ? 7 - x : x, l = X >= ear[0] && X <= ear[1] || 7 - X >= ear[0] && 7 - X <= ear[1];
        if (kind === "frog") return f === "front" && y < 3 && (x < 3 || x > 4) ? (y === 1 && (x === 1 || x === 6) ? "#14181a" : y === 0 || x === 0 || x === 7 ? a : "#f5f7e8") : f === "top" && y > 5 && (x < 3 || x > 4) ? a : side(f) && y < 3 && u < 2 ? a : null;
        if (kind === "shark") return f === "top" && (x === 3 || x === 4) && y > 0 && y < 7 ? sh(a, -16) : f === "back" && y < 3 && (x === 3 || x === 4) ? sh(a, -16) : null;
        if (kind === "dino") return (f === "top" && y % 3 < 2 || f === "back" && y % 3 < 2) && (x === 3 || x === 4) ? b : null;
        if (kind === "duck") return f === "front" && y === 4 && x > 1 && x < 6 ? "#ffb84a" : f === "top" && y === 4 && (x === 3 || x === 4) ? sh(a, 18) : null;
        if (kind === "axolotl") return side(f) && y % 2 === 1 && y > 0 && y < 6 && u < 5 ? inner : f === "front" && (x === 0 || x === 7) && y % 2 === 1 && y < 6 ? inner : null;
        if (kind === "bee") return f === "front" && y === 0 && (x === 2 || x === 5) || f === "top" && y > 4 && (x === 2 || x === 5) ? "#1d1a1e" : null;
        if (f === "front" && y < (E > 2 ? 2 : E) && l) return (kind === "bunny" ? X === 1 || X === 6 : y === 1 && (X === 1 || X === 6)) ? inner || sh(a, 40) : col;
        if (f === "top" && l && y > 7 - E) return col; if (f === "back" && y < 2 && l) return col; if (side(f) && y < 2 && u < 2) return col;
        if (kind === "cow" && f === "front" && y === 0 && (x === 2 || x === 5)) return "#efe6cf"; return null;
      });
    } else {
      const hc = r.h, hs = r.hs, long = hs === "long" || hs === "braids", hair = (f, x, y, u) => {
        if (!hc || hs === "bald") return false; if (f === "bottom") return false;
        if (hs === "mohawk") return f === "top" ? x > 2 && x < 5 : (f === "back" ? y < 5 : f === "front" ? y < 1 : false) && x > 2 && x < 5;
        if (f === "top") return true; if (f === "back") return y < (long ? 8 : hs === "bun" ? 4 : 5);
        if (side(f)) return y < 2 || u > 3 && y < (long ? 8 : 4) || long && u > 1 || hs === "curly" && y < 4;
        if (hs === "side") return y === 0 || y === 1 && x < 5 || y === 2 && x < 2; if (hs === "messy") return y === 0 || y === 1 && x % 2 === 0 || y === 1 && x > 5 || y === 2 && x === 0;
        if (hs === "curly") return y < 2 || y === 2 && (x < 1 || x > 6); return y === 0 || y === 1 && (x < 2 || x > 5) || long && (x === 0 || x === 7) && y < 7;
      };
      o.paint("head", 0, (f, x, y, u) => {
        if (r.head) { const c = r.head(f, x, y, u); if (c) return c; }
        if (hair(f, x, y, u)) return sh(hc, rnd(x, y >> 1, 3) > .6 ? 14 : -6);
        if (f === "front") {
          if (y === 4 && (x === 1 || x === 6)) return r.e === "glow" ? "#fff6b0" : "#ffffff"; if (y === 4 && (x === 2 || x === 5)) return r.e === "glow" ? "#ffd21f" : r.e;
          if (y === 3 && (x === 1 || x === 2 || x === 5 || x === 6)) return hc ? sh(hc, -10) : sh(skin, -30); if (y === 6 && (x === 3 || x === 4)) return sh(skin, -48); if (y === 5 && (x === 3 || x === 4)) return sh(skin, -14); if (r.blush && y === 5 && (x === 1 || x === 6)) return "#f08f8f";
        }
        return skin;
      });
      /* hair has volume on the second layer, unless something covers it */
      if (hc && !["bald", "mohawk"].includes(hs) && !["cap", "beanie", "hood", "helmet", "witch", "cowboy", "hardhat", "space"].some(has)) o.paint("head", 1, (f, x, y, u) => hair(f, x, y, u) && (f === "top" || f === "back" || y < 2 || long || hs === "curly" || u > 4) && !(f === "top" && rnd(x, y, 9) > .9) ? sh(hc, rnd(x, y >> 1, 7) > .55 ? 22 : 4) : hs === "bun" && f === "back" && y > 3 && y < 7 && x > 2 && x < 5 ? sh(hc, -12) : null);
      if (hs === "mohawk") o.paint("head", 1, (f, x, y) => (f === "top" || (f === "front" || f === "back") && y < (f === "back" ? 4 : 2)) && x > 2 && x < 5 ? sh(hc, x === 3 ? 20 : 0) : null);
    }

    /* ---------- clothes ---------- */
    const [tk, ta, tb = "#ffffff"] = r.top, fur = A ? A[1] : null, belly = A ? A[2] : null, long = !["tee", "tank", "jersey", "dress", "apron"].includes(tk);
    o.paint("body", 0, (f, x, y, u) => {
      const s = {front: 0, left: 8, back: 12, right: 20}[f] || 0, c = fx(ta, x + s, y, 0);
      if (tk === "fur") { if (f === "front" && x > 1 && x < 6 && y > 1 && y < 11) return belly; if (A[0] === "tiger" && y % 3 === 1 && !flat(f)) return "#1d1a1e"; if (A[0] === "bee" && y % 4 > 1 && !flat(f)) return "#2a2320"; if (A[0] === "cow" && rnd(x >> 1, y >> 1, s) > .6) return "#1d1a1e"; if (A[0] === "panda" && y < 3) return "#1d1a1e"; return fur; }
      if (tk === "bones") return f === "front" || f === "back" ? ((x === 3 || x === 4) && y < 10 || y % 2 === 1 && y < 9 && x > 0 && x < 7 || y === 10 && x > 1 && x < 6 ? tb : ta) : u < 1 && y % 2 === 1 && y < 9 ? tb : ta;
      if (f === "front") {
        if (tk === "tee" && y === 0 && x > 2 && x < 5) return skin; if (tk === "tank" && y < 2 && x > 2 && x < 5) return skin;
        if (tk === "jersey") { if (y === 0 && x > 2 && x < 5) return tb; if (y > 2 && y < 8 && (r.num === 7 ? y === 3 && x > 2 && x < 6 || x === 5 && y < 6 || x === 4 && y > 5 : x === 3 || y === 3 && x === 2 || (x === 5 || x === 6) && (y === 3 || y === 7) || (x === 5 || x === 6) && y > 2)) return tb; if (x === 0 || x === 7) return tb; }
        if (tk === "suit") { if (y < 6 && x > 2 && x < 5) return y > 0 ? r.tie || "#8c1c24" : "#f5f5f5"; if (y < 4 && (x === 2 || x === 5)) return "#f5f5f5"; if (y === 8 && x === 4) return tb; }
        if (tk === "jacket") { if (x > 1 && x < 6) return y === 0 && x > 2 && x < 5 ? skin : tb; } if (tk === "robe" && (x === 3 || x === 4)) return tb; if (tk === "shirt") { if (y === 0 && x > 2 && x < 5) return tb; if (x === 4 && y % 3 === 2) return tb; }
        if (tk === "armor") { if (y > 1 && y < 6 && (x === 3 || x === 4)) return tb; if (y === 6) return sh(ta, -45); } if (tk === "apron" && x > 0 && x < 7 && y > 1) return y === 7 && x > 1 && x < 6 ? sh(tb, -35) : tb; if (tk === "overalls") { if (y > 3 || x === 1 || x === 6) return y === 4 && (x === 1 || x === 6) ? "#f3cf4a" : y === 6 && x > 2 && x < 5 ? sh(tb, -26) : tb; }
        if (tk === "print" && y > 2 && y < 8 && x > 1 && x < 6 && (r.print || ((a, b) => Math.abs(a - 1.5) + Math.abs(b - 2) < 2.6))(x - 2, y - 3)) return tb;
      }
      if (tk === "overalls" && (y > 5 || f === "back" && (x === 1 || x === 6))) return tb; if (tk === "apron" && f === "back" && y === 6) return tb; if (tk === "armor" && f === "back" && y % 4 === 3) return sh(ta, -40);
      if (tk === "dress" && y > 8 && !flat(f)) return (x + y) % 2 ? tb : c; if (y === 11 && !flat(f) && !["robe", "dress", "armor", "hoodie"].includes(tk)) return sh(r.legs[1], -20);
      return c;
    });
    o.arms(0, (f, x, y, u, L) => {
      if (tk === "fur") return f === "bottom" || y > 9 ? A[0] === "duck" || A[0] === "bee" ? fur : belly : A[0] === "tiger" && y % 3 === 1 ? "#1d1a1e" : A[0] === "panda" ? "#1d1a1e" : A[0] === "bee" && y % 4 > 1 ? "#2a2320" : fur;
      const g = has("gloves"); if (f === "bottom" || y > 9) return g ? g[1] : r.hand || skin; if (tk === "bones") return (x === 1 || x === 2) && y !== 5 ? tb : ta;
      const len = long ? 10 : tk === "tank" ? 0 : 4; if (f === "top") return len ? ta : skin; if (y >= len) return r.hand || skin;
      if (tk === "jersey" && y === 3 || tk === "shirt" && y === 9 || tk === "robe" && y > 7 || tk === "suit" && y === 9) return tk === "suit" ? "#f5f5f5" : tb; if (tk === "armor" && (y === 4 || y === 9)) return tb; return fx(ta, x + 24 + L * 4, y, 1);
    });
    const [lk, la] = r.legs, [sa, sb = "#f0f0f0"] = r.shoes;
    o.legs(0, (f, x, y, u, L) => {
      if (tk === "fur") return f === "bottom" || y > 9 ? A[0] === "duck" ? "#f59a1d" : belly : A[0] === "tiger" && y % 3 === 1 ? "#1d1a1e" : A[0] === "panda" ? "#1d1a1e" : fur;
      if (f === "bottom") return sh(sb, -30); if (f === "top") return la; if (y > 8) return y === 11 ? sb : sa; if (tk === "bones") return (x === 1 || x === 2) && y !== 5 ? tb : ta;
      const len = lk === "shorts" ? 4 : lk === "skirt" ? 3 : 12; if (y >= len) return y > 7 ? r.socks || skin : skin; if (lk === "armor") return y === 4 || y === 5 && f === "front" ? tb : la;
      if (lk === "track" && side(f) && u === 1) return tb; if (lk === "ripped" && f === "front" && (y === 4 && x < 3 || y === 6 && x > 0)) return sh(skin, -10); return r.fxl || r.fx && lk === "fx" ? fx(la, x + L * 4, y + 12, 2) : la;
    });

    /* ---------- second layer: volume and accessories ---------- */
    if (tk === "hoodie") { o.paint("body", 1, (f, x, y) => f === "bottom" ? null : f === "front" ? y > 6 && y < 10 && x > 0 && x < 7 ? sh(ta, -16) : y < 2 && x > 1 && x < 6 ? sh(ta, 20) : y < 5 && (x === 2 || x === 5) && y > 1 ? tb : y === 11 ? sh(ta, -26) : null : f === "back" && y < 4 && x > 0 && x < 7 ? sh(ta, y === 3 ? -20 : 14) : y === 11 ? sh(ta, -26) : null); o.arms(1, (f, x, y) => !flat(f) && y > 7 && y < 10 ? sh(ta, -22) : null); }
    if (tk === "jacket") { o.paint("body", 1, (f, x, y) => f === "bottom" ? null : f === "front" ? x < 2 || x > 5 ? (x === 1 || x === 6) && y < 5 ? sh(ta, 30) : ta : null : sh(ta, y === 11 ? -24 : 4)); o.arms(1, (f, x, y) => f === "bottom" || y > 9 ? null : y === 9 ? sh(ta, -30) : y < 8 ? ta : sh(ta, 8)); }
    if (tk === "armor") { o.paint("body", 1, (f, x, y) => flat(f) ? null : y < 5 && !(f === "front" && y < 1 && x > 2 && x < 5) ? (f === "front" && y > 1 && x > 2 && x < 5 ? tb : sh(ta, 18)) : null); o.arms(1, (f, x, y) => f === "top" || y < 4 && f !== "bottom" ? y === 3 && f !== "top" ? tb : sh(ta, 24) : y > 6 && y < 10 && f !== "bottom" ? sh(ta, 6) : null); o.legs(1, (f, x, y) => flat(f) ? null : y > 7 ? sh(ta, y === 8 ? 26 : 0) : f === "front" && y > 2 && y < 6 ? sh(ta, 14) : null); }
    if (tk === "robe" || tk === "dress" || lk === "skirt") o.legs(1, (f, x, y) => f === "bottom" ? null : f === "top" || y < (tk === "robe" ? 10 : tk === "dress" ? 6 : 4) ? (tk === "robe" && f === "front" && x === 3 || y === (tk === "robe" ? 9 : tk === "dress" ? 5 : 3)) && f !== "top" ? (lk === "skirt" ? sh(la, 40) : tb) : lk === "skirt" ? fx(la, x, y, 2) : fx(ta, x, y + 12, 2) : null);
    for (const [k, c = "#333333", d = "#ffffff"] of r.ex) {
      const H = fn => o.paint("head", 1, fn), Bd = fn => o.paint("body", 1, fn);
      if (k === "cap") H((f, x, y, u) => f === "top" ? c : f === "bottom" ? null : y < 2 ? f === "front" && y === 1 && x > 2 && x < 5 ? d : c : y === 2 && f === "front" ? sh(d === "#ffffff" ? c : d, -24) : null);
      if (k === "beanie") H((f, x, y) => f === "top" ? x > 2 && x < 5 && y > 2 && y < 5 ? d : c : f === "bottom" ? null : y < 2 ? (x % 2 ? c : sh(c, -14)) : y === 2 ? d : null);
      if (k === "hood") H((f, x, y, u) => f === "bottom" ? null : f === "front" ? y < 2 || x === 0 || x === 7 ? sh(c, y === 1 ? -20 : 6) : null : fx(c, x, y, 3));
      if (k === "phones") H((f, x, y, u) => side(f) ? y > 2 && y < 6 && u > 1 && u < 6 ? y === 4 && u > 2 && u < 5 ? d : c : y < 3 && u > 2 && u < 5 ? c : null : f === "top" && y > 2 && y < 5 ? c : null);
      if (k === "glasses") H((f, x, y, u) => f === "front" && y === 4 && x > 0 && x < 7 && x !== 3 && x !== 4 ? c : f === "front" && (y === 4 || y === 3) && x < 7 && x > 0 ? y === 3 || x === 3 || x === 4 ? d === "#ffffff" ? "#22242a" : d : null : side(f) && y === 4 && u < 5 ? "#22242a" : null);
      if (k === "goggles") H((f, x, y) => flat(f) ? null : y === 1 || y === 2 ? f === "front" && x > 0 && x < 7 && x !== 3 && x !== 4 ? d : c : null);
      if (k === "visor") H((f, x, y, u) => f === "front" && y > 2 && y < 6 ? y === 3 ? sh(c, 60) : c : side(f) && y === 4 ? sh(c, -50) : null);
      if (k === "mask") H((f, x, y, u) => f === "front" && y > 4 || side(f) && y > 4 && u < 5 ? f === "front" && y === 6 && x > 1 && x < 6 ? d : c : null);
      if (k === "bandana") H((f, x, y) => f === "top" || f === "bottom" ? null : y === 1 || y === 2 && f === "back" && x > 2 && x < 5 || y === 3 && f === "back" && x === 3 ? c : null);
      if (k === "crown") H((f, x, y) => flat(f) ? null : y === 1 || y === 0 && x % 2 === 0 ? y === 1 && x % 3 === 1 ? d : c : null);
      if (k === "horns") H((f, x, y, u) => f === "front" && y < 2 && (x < 2 - y || x > 5 + y) ? c : f === "top" && y > 4 && (x < 2 || x > 5) ? c : side(f) && y < 2 && u < 3 - y ? c : null);
      if (k === "halo") H((f, x, y) => f === "top" && (x === 0 || x === 7 || y === 0 || y === 7) && (x + y) % 7 !== 0 ? c : !flat(f) && y === 0 ? sh(c, 10) : null);
      if (k === "catears") H((f, x, y, u) => (f === "front" || f === "back") && y < 2 && (x < 2 || x > 5) ? f === "front" && y === 1 && (x === 1 || x === 6) ? d : c : f === "top" && y > 3 && y < 7 && (x < 2 || x > 5) ? c : null);
      if (k === "pointears") H((f, x, y, u) => side(f) && (y === 4 && u > 1 && u < 5 || y === 3 && u > 2 && u < 6) ? c : null);
      if (k === "helmet") H((f, x, y, u) => f === "bottom" ? null : f === "front" ? y < 2 || x === 0 || x === 7 || y > 2 && y < 7 && (x === 3 || x === 4) && d !== "#ffffff" ? y === 1 ? sh(c, -30) : c : null : y === 7 ? sh(c, -30) : f === "top" && x > 2 && x < 5 ? d : c);
      if (k === "plume") H((f, x, y) => (f === "top" || f === "back" && y < 5) && x > 2 && x < 5 ? c : null);
      if (k === "witch") H((f, x, y) => f === "bottom" ? null : f === "top" ? x > 1 && x < 6 && y > 1 && y < 6 ? sh(c, 14) : c : y < 1 ? c : y === 1 ? f === "front" && x > 2 && x < 5 ? "#f3cf4a" : d : y === 2 ? sh(c, -18) : null);
      if (k === "cowboy") H((f, x, y) => f === "bottom" ? null : f === "top" ? x === 3 || x === 4 ? sh(c, -26) : c : y < 1 ? c : y === 1 ? d : y === 2 ? sh(c, 10) : null);
      if (k === "hardhat") H((f, x, y) => f === "top" ? x === 3 || x === 4 ? sh(c, 30) : c : f === "bottom" ? null : y < 2 ? f === "front" && y === 1 && x > 2 && x < 5 ? d : c : y === 2 && f === "front" ? sh(c, -26) : null);
      if (k === "space") H((f, x, y) => f === "bottom" ? null : f === "front" && x > 0 && x < 7 && y > 1 && y < 7 ? x === 1 || y === 2 ? d : null : c);
      if (k === "pumpkin") H((f, x, y) => { if (f === "bottom") return sh(c, -40); if (f === "front") { if ((y === 2 || y === 3) && (x > 0 && x < 3 || x > 4 && x < 7) || y === 5 && x > 0 && x < 7 && x % 3 !== 0 || y === 6 && x > 1 && x < 6) return "#ffe45c"; } return f === "top" && x > 2 && x < 5 && y > 2 && y < 5 ? "#4f7a2c" : x % 3 === 0 ? sh(c, -26) : c; });
      if (k === "beard") H((f, x, y, u) => f === "front" && y > 4 && !(y === 6 && (x === 3 || x === 4)) ? sh(c, (x + y) % 2 ? 10 : -6) : side(f) && y > 4 && u < 3 ? c : null);
      if (k === "scarf") { Bd((f, x, y) => flat(f) ? f === "top" ? c : null : y < 2 ? (x % 3 === 0 ? d : c) : f === "front" && x > 4 && x < 7 && y < 7 ? (y === 6 ? d : c) : null); }
      if (k === "cape") Bd((f, x, y) => f === "back" ? y === 11 || x === 0 || x === 7 ? sh(c, -26) : d !== "#ffffff" && y > 3 && y < 8 && x > 1 && x < 6 && Math.abs(x - 3.5) + Math.abs(y - 5.5) < 2.6 ? d : c : f !== "bottom" && y < 1 ? c : null);
      if (k === "wings") Bd((f, x, y) => f === "back" ? x !== 3 && x !== 4 && y > 0 && y < 10 - Math.abs(Math.abs(x - 3.5) - 2) * 1.5 ? (x + y) % 3 === 0 ? d : c : null : null);
      if (k === "backpack") Bd((f, x, y) => f === "back" && x > 0 && x < 7 && y > 0 && y < 10 ? y === 4 || y > 5 && x > 2 && x < 5 && y < 8 ? d : c : f === "front" && (x === 1 || x === 6) && y < 8 ? sh(c, -20) : null);
      if (k === "belt") Bd((f, x, y) => !flat(f) && (y === 9 || y === 10) ? f === "front" && x > 2 && x < 5 ? d : c : null);
      if (k === "sash") Bd((f, x, y) => (f === "front" && Math.abs(x - y * .7) < 1.2) || f === "back" && Math.abs(7 - x - y * .7) < 1.2 ? c : null);
      if (k === "necklace") Bd((f, x, y) => f === "front" && (y === 1 && (x === 1 || x === 6) || y === 2 && (x === 2 || x === 5) || y === 3 && (x === 3 || x === 4)) ? y === 3 ? d : c : null);
      if (k === "stetho") Bd((f, x, y) => f === "front" && ((x === 2 || x === 5) && y < 4 || y === 4 && x > 1 && x < 6) ? x === 5 && y === 4 ? d : c : null);
      if (k === "badge") Bd((f, x, y) => f === "front" && (x === 5 || x === 6) && (y === 2 || y === 3) ? c : null);
      if (k === "gloves") o.arms(1, (f, x, y) => f === "bottom" || y > 8 ? sh(c, y === 9 ? 18 : 0) : null);
      if (k === "bracelets") o.arms(1, (f, x, y) => !flat(f) && y === 8 ? c : null);
      if (k === "boots") o.legs(1, (f, x, y) => f === "bottom" ? null : f !== "top" && y > 7 ? y === 8 ? d : c : null);
      if (k === "spikes") o.arms(1, (f, x, y) => f === "top" ? (x + y) % 2 ? d : c : y < 2 && !flat(f) ? x % 2 ? d : c : null);
      if (k === "stitch") H((f, x, y) => f === "front" && (y === 2 && x > 0 && x < 5 && x % 2 || y === 6 && x > 4) ? c : side(f) && y === 5 ? (x % 2 ? c : null) : null);
      if (k === "scar") H((f, x, y) => f === "front" && x === 5 && y > 1 && y < 7 && y !== 4 ? c : null);
      if (k === "paint") H((f, x, y) => f === "front" && y === 5 && (x < 2 || x > 5) ? c : null);
      if (k === "antenna") H((f, x, y) => f === "top" && (x === 2 || x === 5) && y > 2 && y < 5 ? c : side(f) && y > 2 && y < 5 && x > 2 && x < 5 ? d : null);
      if (k === "flower") H((f, x, y, u) => f === "left" && y < 3 && u < 3 ? y === 1 && u === 1 ? "#ffd94a" : (y + u) % 2 || y === 1 ? c : null : f === "front" && x === 7 && y < 2 ? c : null);
      if (k === "bow") H((f, x, y) => f === "front" && y < 2 && x > 3 ? x === 5 || x === 6 ? sh(c, -30) : c : f === "top" && y > 5 && x > 3 ? c : null);
    }
    return o.done();
  }

  /* ---------- the skins ---------- */
  const SK = {a: "#f4cfae", b: "#e0ac82", c: "#c08a5f", d: "#8f5f3d", e: "#5c3b26"};
  const THEMES = {street: "Street style", warrior: "Warriors", fantasy: "Fantasy", animal: "Animals", horror: "Spooky", space: "Space and galaxy", job: "Jobs", sport: "Sports", cute: "Cute"};
  const COLORS = {red: ["Red", "#c73a3a"], orange: ["Orange", "#f0872b"], yellow: ["Yellow", "#f2cb3d"], green: ["Green", "#4c9a4a"], blue: ["Blue", "#3f74c9"], purple: ["Purple", "#8a52c9"], pink: ["Pink", "#ef8fb8"], brown: ["Brown", "#80573a"], black: ["Black", "#26262c"], white: ["White", "#ededed"]};
  const CN = {red: "Red|Vermelho|Rojo", orange: "Orange|Laranja|Naranja", yellow: "Yellow|Amarelo|Amarillo", green: "Green|Verde|Verde", blue: "Blue|Azul|Azul", purple: "Purple|Roxo|Morado", pink: "Pink|Rosa|Rosa", brown: "Brown|Marrom|Marrón", black: "Black|Preto|Negro", white: "White|Branco|Blanco"};
  const list = [], add = (id, n, theme, color, r) => list.push({id: "n-" + id, n: n.split("|"), theme, color, r});
  /* one design in several colours: [[colour, main, second], ...] */
  const set = (id, n, theme, vs, f) => vs.forEach(([c, a, b], i) => { const m = n.split("|"), k = CN[c].split("|"); add(id + "-" + c, m.map((x, j) => `${x} · ${k[j]}`).join("|"), theme, c, f(a, b, i)); });
  const heart = (x, y) => [".X.X", "XXXX", "XXXX", ".XX."].map(s => s.replace(/^\.X\.X$/, "X..X"))[y]?.[x] === "X", bolt = (x, y) => ["..XX", ".XX.", "XXXX", "..X.", ".X.."][y]?.[x] === "X", star = (x, y) => [".XX.", "XXXX", "XXXX", "X..X"][y]?.[x] === "X", smile = (x, y) => ["X..X", "....", "X..X", ".XX."][y]?.[x] === "X";

  set("hoodie", "Hoodie kid|Moletom|Sudadera", "street", [["blue", "#3d6fc4", "#e8eef8"], ["red", "#b8343a", "#f5e3e3"], ["green", "#3e8a55", "#e4f3e6"], ["purple", "#7548b8", "#ece3fa"], ["black", "#2a2a31", "#c9ccd4"]], (a, b, i) => ({s: Object.values(SK)[i], h: ["#4a2f1c", "#1d1512", "#e0b55a", "#2a1a14", "#c9c9cf"][i], hs: ["messy", "curly", "side", "short", "messy"][i], top: ["hoodie", a, b], legs: [i % 2 ? "ripped" : "jeans", i % 2 ? "#26282f" : "#39527c"], shoes: [a, "#ffffff"]}));
  set("headphones", "Headphones|Fones de ouvido|Auriculares", "street", [["orange", "#f0872b", "#2b2b31"], ["pink", "#ef7fb0", "#3a2b38"], ["blue", "#38b6e0", "#22303c"]], (a, b, i) => ({s: [SK.c, SK.a, SK.b][i], h: ["#22160f", "#f5c6dd", "#1c2a55"][i], hs: ["short", "long", "messy"][i], top: ["hoodie", b, a], legs: ["jeans", "#23242a"], shoes: [a, "#ffffff"], ex: [["phones", a, "#ffffff"]]}));
  set("varsity", "Varsity jacket|Jaqueta colegial|Chaqueta universitaria", "street", [["red", "#a92e35", "#f1ece2"], ["green", "#2f7050", "#f1ece2"], ["blue", "#2c4a8f", "#f3d36a"]], (a, b, i) => ({s: [SK.d, SK.a, SK.c][i], h: ["#17100c", "#b5532a", "#2b1c13"][i], hs: ["curly", "side", "long"][i], top: ["jacket", a, b], legs: ["jeans", "#34486b"], shoes: ["#f0f0f0", "#b8b8b8"]}));
  add("skater-cap", "Skate park|Pista de skate|Skatepark", "street", "yellow", {s: SK.b, h: "#6b4423", hs: "messy", top: ["print", "#f2cb3d", "#26262c"], print: bolt, legs: ["shorts", "#3b3d46"], socks: "#f4f4f4", shoes: ["#26262c", "#ffffff"], ex: [["cap", "#26262c", "#f2cb3d"], ["bracelets", "#26262c"]]});
  add("graffiti", "Graffiti artist|Grafiteiro|Grafitero", "street", "purple", {s: SK.d, h: "#1a120d", hs: "short", top: ["hoodie", "#4b3a6b", "#7cf0c0"], fx: "camo", legs: ["track", "#25222e"], shoes: ["#7cf0c0", "#ffffff"], ex: [["beanie", "#2a2437", "#7cf0c0"], ["mask", "#2a2437", "#7cf0c0"]]});
  add("denim", "Denim day|Dia de jeans|Día vaquero", "street", "blue", {s: SK.a, h: "#d9a441", hs: "long", e: "#4c8a5c", top: ["jacket", "#5b7fb5", "#f3f3f3"], legs: ["ripped", "#4a6a9c"], shoes: ["#ffffff", "#d0d0d0"], ex: [["glasses", "#2a3340"]]});
  add("plaid", "Plaid shirt|Camisa xadrez|Camisa a cuadros", "street", "red", {s: SK.b, h: "#3a2417", hs: "side", top: ["jacket", "#a8322f", "#2a2a2e"], fx: "plaid", legs: ["jeans", "#2c3648"], shoes: ["#6b4a2c", "#3a2a1c"], ex: [["beanie", "#3a3a40", "#a8322f"]]});
  add("mono-street", "All black|Todo de preto|Todo de negro", "street", "black", {s: SK.a, h: "#141418", hs: "messy", e: "#5b5f6b", top: ["hoodie", "#1e1e24", "#3c3c46"], legs: ["ripped", "#1b1b20"], shoes: ["#141418", "#e8e8e8"], ex: [["hood", "#1e1e24"], ["mask", "#141418", "#2c2c34"]]});
  add("cream-knit", "Cozy knit|Tricô quentinho|Punto acogedor", "street", "white", {s: SK.c, h: "#2a1810", hs: "curly", top: ["tee", "#ece2cf"], legs: ["jeans", "#8a6a4c"], shoes: ["#f5efe2", "#c9b99a"], ex: [["scarf", "#c98a5a", "#ece2cf"], ["glasses", "#d8e8f0", "#6b4a2c"]]});
  add("rain-coat", "Rainy day|Dia de chuva|Día de lluvia", "street", "yellow", {s: SK.a, h: "#5b3a22", hs: "short", top: ["jacket", "#f2c62f", "#3f5f8f"], legs: ["jeans", "#33476b"], shoes: ["#d9492f", "#8c2a1a"], ex: [["hood", "#f2c62f"], ["boots", "#d9492f", "#f06a4c"]]});

  set("plate", "Plate knight|Cavaleiro de placas|Caballero de placas", "warrior", [["white", "#b9c0ca", "#3f74c9"], ["black", "#3a3d47", "#c73a3a"], ["yellow", "#d8ab3b", "#7a2330"]], (a, b, i) => ({s: [SK.a, SK.c, SK.b][i], h: "#3a2417", top: ["armor", a, b], legs: ["armor", a], shoes: [a, "#5a5f69"], ex: [["helmet", a, b], ["plume", b], ["gloves", a], ["cape", b]]}));
  set("samurai", "Samurai|Samurai|Samurái", "warrior", [["red", "#9f2a2a", "#e0b24a"], ["blue", "#2a3f78", "#d6dbe6"], ["green", "#2f6248", "#e0b24a"]], (a, b, i) => ({s: [SK.a, SK.b, SK.a][i], h: "#16110f", hs: "bun", top: ["armor", a, b], legs: ["armor", "#26262c"], shoes: ["#2a2a30", b], ex: [["helmet", a, b], ["horns", b], ["mask", "#2a2a30", a], ["belt", "#26262c", b]]}));
  set("shadow-ninja", "Shadow ninja|Ninja das sombras|Ninja de las sombras", "warrior", [["purple", "#2b2138", "#9b5de0"], ["green", "#1e2b24", "#4fc47a"], ["red", "#2a1b1d", "#e0433f"]], (a, b) => ({s: SK.a, h: "#111111", e: b, top: ["robe", a, b], legs: ["jeans", a], shoes: ["#15131a", a], ex: [["hood", a], ["mask", a, b], ["bandana", b], ["belt", b, "#e8e8e8"], ["gloves", "#15131a"]]}));
  add("viking", "Viking|Viking|Vikingo", "warrior", "brown", {s: SK.a, h: "#c9772e", hs: "long", top: ["armor", "#7a5a3c", "#c9a24a"], legs: ["jeans", "#4a3a2c"], shoes: ["#5a3f28", "#2e2016"], ex: [["helmet", "#9aa1ab", "#c9a24a"], ["horns", "#efe6cf"], ["beard", "#c9772e"], ["belt", "#3a2a1c", "#c9a24a"]]});
  add("gladiator", "Gladiator|Gladiador|Gladiador", "warrior", "red", {s: SK.c, h: "#2a1a12", hs: "short", top: ["tank", "#8a5a32"], legs: ["skirt", "#a12f2f"], shoes: ["#7a5230", "#4a3018"], ex: [["helmet", "#c9973f", "#c73a3a"], ["plume", "#c73a3a"], ["sash", "#c9973f"], ["bracelets", "#c9973f"], ["belt", "#5a3a20", "#e8c25a"]]});
  add("archer", "Forest archer|Arqueira da floresta|Arquera del bosque", "warrior", "green", {s: SK.a, h: "#a5562a", hs: "long", e: "#3e8a55", top: ["jacket", "#3d6b3a", "#c9b98a"], legs: ["jeans", "#5a4630"], shoes: ["#4a3520", "#2b1f14"], ex: [["hood", "#335c32"], ["sash", "#6b4a2c"], ["gloves", "#6b4a2c"], ["belt", "#4a3520", "#c9a24a"]]});
  add("desert-nomad", "Desert nomad|Nômade do deserto|Nómada del desierto", "warrior", "orange", {s: SK.d, h: "#16100c", top: ["robe", "#d89a52", "#8a3f2a"], legs: ["jeans", "#b98548"], shoes: ["#6b4426", "#3a2414"], ex: [["hood", "#e0b070"], ["mask", "#e0b070", "#c98f4c"], ["sash", "#8a3f2a"], ["belt", "#8a3f2a", "#e8c25a"]]});
  add("pirate-captain", "Pirate captain|Capitã pirata|Capitana pirata", "warrior", "red", {s: SK.c, h: "#1c120d", hs: "long", top: ["jacket", "#8c2430", "#f0e9d8"], legs: ["jeans", "#2a2a30"], shoes: ["#2a1c14", "#c9a24a"], ex: [["cowboy", "#26262c", "#c9a24a"], ["belt", "#4a3020", "#f2cb3d"], ["scar", "#8a4a3a"], ["boots", "#2a1c14", "#4a3424"]]});
  add("commando", "Jungle commando|Comando da selva|Comando de la jungla", "warrior", "green", {s: SK.b, h: "#2a1c13", top: ["jacket", "#5c6b3a", "#3a4426"], fx: "camo", fxl: 1, legs: ["fx", "#5c6b3a"], shoes: ["#2c2a22", "#16150f"], ex: [["bandana", "#8c2a2a"], ["paint", "#2c3a1c"], ["backpack", "#4a4a2e", "#2e2e1c"], ["gloves", "#26261c"]]});

  set("mage", "Star mage|Mago das estrelas|Mago de las estrellas", "fantasy", [["blue", "#2d3f9c", "#f2d25a"], ["purple", "#5a2d96", "#8ef0e0"], ["red", "#8f2438", "#f2d25a"]], (a, b, i) => ({s: [SK.a, SK.c, SK.b][i], h: ["#e9e9ee", "#2a1a30", "#e9e9ee"][i], hs: "long", e: b, top: ["robe", a, b], legs: ["jeans", a], shoes: ["#3a2a1c", b], ex: [["witch", a, b], ...(i === 1 ? [] : [["beard", "#e9e9ee"]]), ["cape", a, b], ["belt", "#4a3020", b]]}));
  set("dragon-rider", "Dragon rider|Montador de dragão|Jinete de dragón", "fantasy", [["green", "#3d7a4c", "#d8c26a"], ["red", "#9c2f2a", "#f0a53a"]], (a, b, i) => ({s: [SK.b, SK.d][i], h: ["#2a1a12", "#f0e2c0"][i], hs: "messy", top: ["armor", a, b], fx: "scales", legs: ["armor", sh0(a, -30)], shoes: ["#2c241c", b], ex: [["goggles", "#4a3626", "#9fe0f0"], ["horns", b], ["wings", a, b], ["gloves", "#4a3626"]]}));
  add("wood-elf", "Wood elf|Elfa do bosque|Elfa del bosque", "fantasy", "green", {s: SK.a, h: "#e8d08a", hs: "long", e: "#3e8a55", top: ["dress", "#4f8a52", "#d8e6a8"], legs: ["jeans", "#6b5236"], shoes: ["#7a5a38", "#4a3620"], ex: [["pointears", SK.a], ["crown", "#7aa84a", "#f5d7e6"], ["belt", "#7a5a38", "#e8c25a"]]});
  add("ice-queen", "Ice queen|Rainha do gelo|Reina de hielo", "fantasy", "blue", {s: "#f0dcd6", h: "#e6f3fa", hs: "long", e: "#3fb4e8", top: ["robe", "#8fd3ee", "#f4fcff"], fx: "ice", legs: ["jeans", "#a9dcef"], shoes: ["#d6f1fb", "#7fbfdc"], ex: [["crown", "#bdf0ff", "#4aa8ff"], ["cape", "#d9f5ff", "#7cc9ec"], ["necklace", "#f4fcff", "#3fb4e8"]]});
  add("fire-spirit", "Fire spirit|Espírito de fogo|Espíritu de fuego", "fantasy", "orange", {s: "#f08a3a", h: "#ffd94a", hs: "messy", e: "glow", hand: "#ffb03a", top: ["robe", "#8c1f14", "#ffd94a"], fx: "fire", fxl: 1, legs: ["fx", "#8c1f14"], shoes: ["#3a1410", "#ff8a1f"], ex: [["horns", "#3a1410"]]});
  add("forest-guardian", "Forest guardian|Guardião da floresta|Guardián del bosque", "fantasy", "green", {s: "#8a6a48", h: "#4f8a3a", hs: "curly", e: "glow", top: ["robe", "#5f7d3c", "#a9c46a"], fx: "flowers", legs: ["jeans", "#6b5236"], shoes: ["#4a3620", "#3a5a28"], ex: [["horns", "#6b4a2c"], ["flower", "#f5a3c4"], ["bracelets", "#7aa84a"]]});
  add("angel", "Angel|Anjo|Ángel", "fantasy", "white", {s: SK.a, h: "#f0d489", hs: "curly", e: "#5aa8e0", top: ["robe", "#f5f3ec", "#e8c860"], legs: ["jeans", "#f0eee6"], shoes: ["#e8c860", "#c9a23e"], ex: [["halo", "#ffe27a"], ["wings", "#ffffff", "#d8e2ee"]]});
  add("imp", "Little imp|Diabinho|Diablillo", "fantasy", "red", {s: "#c9413a", h: "#2a1014", hs: "messy", e: "glow", hand: "#a82f2c", top: ["tank", "#2a1a20"], legs: ["jeans", "#2a1a20"], shoes: ["#16090c", "#7a1f1c"], ex: [["horns", "#f0e2c8"], ["wings", "#7a1f1c", "#3a1014"], ["bracelets", "#e8c25a"]]});
  add("fairy", "Flower fairy|Fada das flores|Hada de las flores", "fantasy", "pink", {s: SK.c, h: "#8f3f6b", hs: "bun", e: "#4c9a4a", blush: 1, top: ["dress", "#f2a3c6", "#fff0b0"], fx: "flowers", legs: ["jeans", "#f7cfe0"], shoes: ["#6aa85a", "#f2a3c6"], ex: [["flower", "#ff7fb0"], ["wings", "#c9f2ff", "#f7cfe0"], ["bracelets", "#6aa85a"]]});
  add("alchemist", "Alchemist|Alquimista|Alquimista", "fantasy", "purple", {s: SK.b, h: "#5a5a66", hs: "messy", top: ["jacket", "#5b4a7a", "#e6dcc0"], legs: ["jeans", "#3a3346"], shoes: ["#4a3426", "#2a1c14"], ex: [["goggles", "#7a5a32", "#8ef0b0"], ["gloves", "#6b4a2c"], ["sash", "#6b4a2c"], ["belt", "#4a3426", "#8ef0b0"]]});
  add("royal-king", "Young king|Jovem rei|Joven rey", "fantasy", "yellow", {s: SK.d, h: "#1a110c", hs: "curly", top: ["suit", "#7a1f33", "#f2cb3d"], tie: "#f2cb3d", legs: ["jeans", "#f0ece0"], shoes: ["#2a1c14", "#f2cb3d"], ex: [["crown", "#f2cb3d", "#4aa8ff"], ["cape", "#a82f44", "#f2cb3d"], ["sash", "#f2cb3d"]]});

  const pet = (id, n, c, kind, a, b, inner, extra) => add(id, n, "animal", c, Object.assign({animal: [kind, a, b, inner], top: ["fur", a], legs: ["fur", a], shoes: [a], ex: []}, extra));
  pet("fox", "Fox|Raposa|Zorro", "orange", "fox", "#e0762a", "#f7efe4", "#3a241c");
  pet("arctic-fox", "Arctic fox|Raposa do ártico|Zorro ártico", "white", "fox", "#e9eef4", "#ffffff", "#f2b8c6", {ex: [["scarf", "#4a8ac9", "#ffffff"]]});
  pet("black-cat", "Black cat|Gato preto|Gato negro", "black", "cat", "#2a2a33", "#4a4a57", "#e88aa2", {e: "glow"});
  pet("tabby-cat", "Ginger cat|Gato laranja|Gato naranja", "orange", "tiger", "#f0a24a", "#fff0d8", "#e88aa2", {ex: [["necklace", "#3f74c9", "#f2cb3d"]]});
  pet("panda", "Panda|Panda|Panda", "white", "panda", "#f2f2f0", "#1d1a1e", "#1d1a1e");
  pet("brown-bear", "Brown bear|Urso-pardo|Oso pardo", "brown", "bear", "#80573a", "#d2ab82", "#b5845c", {ex: [["scarf", "#b8343a", "#f1ece2"]]});
  pet("polar-bear", "Polar bear|Urso-polar|Oso polar", "white", "bear", "#eef2f2", "#d5dede", "#c9d4d6", {ex: [["beanie", "#c73a3a", "#ffffff"]]});
  pet("bunny", "Bunny|Coelhinho|Conejito", "pink", "bunny", "#f7dbe5", "#ffffff", "#f08fb0");
  pet("frog", "Frog|Sapo|Rana", "green", "frog", "#5cab4a", "#dcebb0");
  pet("shark", "Shark|Tubarão|Tiburón", "blue", "shark", "#5f84a6", "#e9eff3");
  pet("dino", "Baby dino|Dinossaurinho|Dinosaurito", "green", "dino", "#4fa36b", "#f0d074");
  pet("purple-dino", "Purple dino|Dino roxo|Dino morado", "purple", "dino", "#8a62c9", "#f5b8dc");
  pet("duck", "Duckling|Patinho|Patito", "yellow", "duck", "#f7d548", "#fbe78e");
  pet("tiger", "Tiger|Tigre|Tigre", "orange", "tiger", "#ee8a2c", "#fff3e0", "#f7c9a0");
  pet("wolf", "Grey wolf|Lobo cinza|Lobo gris", "black", "wolf", "#6f7681", "#d6dae0", "#3a3d45", {e: "glow"});
  pet("koala", "Koala|Coala|Koala", "blue", "koala", "#93a1b0", "#e3e8ec", "#f0c0cc");
  pet("pig", "Piglet|Porquinho|Cerdito", "pink", "pig", "#f2a6b2", "#e0808f");
  pet("cow", "Little cow|Vaquinha|Vaquita", "white", "cow", "#f0ece6", "#f2b8b8", "#f2b8b8");
  pet("bee", "Bumblebee|Abelhinha|Abejita", "yellow", "bee", "#f5c431", "#2a2320", null, {ex: [["wings", "#d9f1fb", "#ffffff"]]});
  pet("axolotl", "Axolotl|Axolote|Ajolote", "pink", "axolotl", "#f7b6cc", "#fde3ea", "#d94f86");

  add("pumpkin-king", "Pumpkin king|Rei abóbora|Rey calabaza", "horror", "orange", {s: "#f0872b", h: "", top: ["suit", "#26222c", "#f0872b"], tie: "#4c9a4a", legs: ["jeans", "#26222c"], shoes: ["#16131a", "#f0872b"], ex: [["pumpkin", "#e8802a"], ["cape", "#4a1f5c", "#f0872b"], ["gloves", "#f0f0f0"]]});
  const skull = (f, x, y) => f !== "front" ? "#e8e6dc" : y > 2 && y < 5 && (x > 0 && x < 3 || x > 4 && x < 7) ? "#17151a" : y === 5 && (x === 3 || x === 4) ? "#17151a" : y === 6 && x > 0 && x < 7 ? x % 2 ? "#e8e6dc" : "#4a4650" : "#e8e6dc";
  add("bones", "Bone suit|Traje de ossos|Traje de huesos", "horror", "black", {s: "#e8e6dc", h: "", head: skull, top: ["bones", "#1b1a20", "#e8e6dc"], legs: ["jeans", "#1b1a20"], shoes: ["#16151a", "#e8e6dc"], hand: "#e8e6dc", ex: [["hood", "#1b1a20"]]});
  add("neon-bones", "Neon bones|Ossos neon|Huesos de neón", "horror", "green", {s: "#5cf08a", h: "", head: (f, x, y) => f !== "front" ? "#15171c" : sameColor(skull(f, x, y), "#e8e6dc") ? "#5cf08a" : "#15171c", top: ["bones", "#15171c", "#5cf08a"], legs: ["jeans", "#15171c"], shoes: ["#101216", "#5cf08a"], hand: "#5cf08a"});
  add("vampire-lady", "Vampire countess|Condessa vampira|Condesa vampira", "horror", "red", {s: "#ead9dc", h: "#1a1218", hs: "long", e: "#d42a3c", top: ["dress", "#5c1426", "#1a1218"], legs: ["jeans", "#1a1218"], shoes: ["#16090f", "#8f2438"], ex: [["cape", "#1a1218", "#b8283c"], ["necklace", "#e8c25a", "#d42a3c"], ["gloves", "#1a1218"]]});
  add("stitched", "Stitched monster|Monstro costurado|Monstruo cosido", "horror", "green", {s: "#8fb56a", h: "#1a1c16", hs: "short", e: "#d9a32a", top: ["jacket", "#4a4038", "#7a6a52"], legs: ["ripped", "#3a3a40"], shoes: ["#221d18", "#110e0b"], ex: [["stitch", "#26301c"], ["antenna", "#a8adb5", "#a8adb5"]]});
  add("ghost-sheet", "Sheet ghost|Fantasma de lençol|Fantasma de sábana", "horror", "white", {s: "#f2f2f5", h: "", head: (f, x, y) => f === "front" && (y === 3 || y === 4) && (x === 1 || x === 2 || x === 5 || x === 6) ? "#1b1b22" : f === "front" && y === 6 && (x === 3 || x === 4) ? "#1b1b22" : "#f2f2f5", hand: "#f2f2f5", top: ["robe", "#f2f2f5", "#e2e2ea"], legs: ["jeans", "#e8e8ee"], shoes: ["#d8d8e2", "#c9c9d6"], ex: [["bow", "#c73a3a"]]});
  add("mummy", "Mummy|Múmia|Momia", "horror", "brown", {s: "#d9cba6", h: "", e: "glow", head: (f, x, y) => f === "front" && y > 2 && y < 5 ? y === 4 && (x === 1 || x === 2 || x === 5 || x === 6) ? null : "#2c261c" : y % 2 ? "#d9cba6" : "#bfae84", hand: "#cbbb92", top: ["robe", "#d9cba6", "#c9b98f"], fx: "stripes", fxl: 1, legs: ["fx", "#bfae84"], shoes: ["#a8966a", "#8a7a52"]});
  add("swamp-witch", "Swamp witch|Bruxa do pântano|Bruja del pantano", "horror", "purple", {s: "#a9c27a", h: "#3a2a4a", hs: "long", e: "#c94ad0", top: ["dress", "#2e2438", "#7a4aa0"], legs: ["jeans", "#4a3a5c"], shoes: ["#1a1420", "#7a4aa0"], ex: [["witch", "#2e2438", "#7a4aa0"], ["necklace", "#c9b98f", "#5cf08a"], ["belt", "#1a1420", "#e8c25a"]]});
  add("night-reaper", "Night reaper|Ceifador da noite|Segador nocturno", "horror", "black", {s: "#17161b", h: "", e: "#ff3b3b", head: (f, x, y) => f === "front" && y === 4 && (x === 2 || x === 5) ? "#ff3b3b" : "#17161b", hand: "#e8e6dc", top: ["robe", "#1f1e25", "#34323d"], legs: ["jeans", "#1f1e25"], shoes: ["#111014", "#2a2832"], ex: [["hood", "#26252d"], ["cape", "#1f1e25"], ["belt", "#4a4650", "#a8adb5"]]});
  add("slime-kid", "Slime kid|Garoto gosma|Chico slime", "horror", "green", {s: "#7fd86a", h: "#57b84a", hs: "messy", e: "#1c3a1a", hand: "#7fd86a", blush: 1, top: ["tee", "#2c3a5c"], legs: ["shorts", "#26304a"], shoes: ["#57b84a", "#3c8a34"]});
  add("werewolf", "Werewolf|Lobisomem|Hombre lobo", "horror", "brown", {animal: ["wolf", "#5c4634", "#8f7458", "#2a1f18"], e: "glow", top: ["jacket", "#8a2f2a", "#5c4634"], fx: "plaid", hand: "#5c4634", s: "#5c4634", legs: ["ripped", "#34486b"], shoes: ["#4a3828", "#2a1f18"]});

  set("galaxy", "Galaxy hoodie|Moletom galáxia|Sudadera galaxia", "space", [["purple", "#3a1f78", "#f0a8ff"], ["blue", "#16306e", "#8ee8ff"], ["pink", "#8a2a78", "#ffd0f0"]], (a, b, i) => ({s: [SK.a, SK.d, SK.c][i], h: ["#2a1a4a", "#12182e", "#5a1f50"][i], hs: ["messy", "curly", "long"][i], e: b, top: ["hoodie", a, b], fx: "galaxy", fxl: 1, legs: ["jeans", "#17151f"], shoes: ["#f2f2f7", b]}));
  set("astronaut", "Astronaut|Astronauta|Astronauta", "space", [["white", "#e6e9ee", "#f0872b"], ["orange", "#ee7d2b", "#e6e9ee"]], (a, b, i) => ({s: [SK.b, SK.d][i], h: "#2a1a12", top: ["armor", a, b], legs: ["armor", a], shoes: ["#5a606b", "#34383f"], ex: [["space", a, "#bfe6ff"], ["backpack", "#c2c8d0", b], ["gloves", "#5a606b"], ["belt", "#5a606b", b], ["badge", "#3f74c9"]]}));
  add("alien", "Green alien|Alien verde|Alien verde", "space", "green", {s: "#86d65a", h: "", head: (f, x, y) => f === "front" && (y === 3 && (x === 1 || x === 2 || x === 5 || x === 6) || y === 4 && (x === 2 || x === 5 || x === 1 || x === 6)) ? y === 3 && (x === 1 || x === 6) ? "#4a5a6a" : "#14181c" : f === "front" && y === 6 && (x === 3 || x === 4) ? "#4a8a34" : "#86d65a", hand: "#86d65a", top: ["armor", "#8d93a8", "#b86af0"], legs: ["armor", "#6a7088"], shoes: ["#4a4f63", "#b86af0"], ex: [["antenna", "#86d65a", "#6abf40"], ["belt", "#4a4f63", "#b86af0"]]});
  add("star-prince", "Star prince|Príncipe das estrelas|Príncipe de las estrellas", "space", "blue", {s: "#8fb4f0", h: "#f2f4ff", hs: "side", e: "#f2cb3d", hand: "#8fb4f0", top: ["suit", "#1c2350", "#f2cb3d"], tie: "#f2cb3d", fx: "galaxy", legs: ["jeans", "#1c2350"], shoes: ["#f2cb3d", "#c99a24"], ex: [["crown", "#f2cb3d", "#8ee8ff"], ["cape", "#3a2f8a", "#f2cb3d"]]});
  add("cosmic", "Made of stars|Feito de estrelas|Hecho de estrellas", "space", "purple", {s: "#241648", h: "", e: "glow", head: (f, x, y) => f === "front" && y === 4 ? x === 1 || x === 2 || x === 5 || x === 6 ? null : FX.galaxy("#241648", x, y, 1) : FX.galaxy("#241648", x + (f === "left" ? 8 : f === "back" ? 16 : 0), y, 1), hand: "#241648", top: ["robe", "#241648", "#3a2270"], fx: "galaxy", fxl: 1, legs: ["fx", "#241648"], shoes: ["#1a1036", "#b08aff"]});
  add("robot-x", "Battle robot|Robô de batalha|Robot de batalla", "space", "red", {s: "#9aa3b0", h: "", e: "glow", head: (f, x, y) => f === "front" && y === 4 && x > 0 && x < 7 ? "#ffd21f" : f === "front" && (y === 3 || y === 5) && x > 0 && x < 7 ? "#22252c" : f === "front" && y === 6 && x > 1 && x < 6 ? x % 2 ? "#5a6270" : "#c2c9d3" : f === "top" && (x === 3 || x === 4) ? "#c73a3a" : "#9aa3b0", hand: "#5a6270", top: ["armor", "#c73a3a", "#ffd21f"], legs: ["armor", "#9aa3b0"], shoes: ["#5a6270", "#2c3038"], ex: [["antenna", "#c73a3a", "#ffd21f"]]});
  add("rusty-robot", "Old robot|Robô antigo|Robot viejo", "space", "brown", {s: "#b0a48c", h: "", e: "#3fd0e8", head: (f, x, y) => f === "front" && (y === 3 || y === 4) && (x === 1 || x === 2 || x === 5 || x === 6) ? "#3fd0e8" : f === "front" && y === 6 && x > 1 && x < 6 ? "#3a342a" : FX.rust("#b0a48c", x, y, f.length), hand: "#7a705c", top: ["armor", "#b0a48c", "#3fd0e8"], fx: "rust", fxl: 1, legs: ["fx", "#8f846c"], shoes: ["#5c5444", "#3a342a"], ex: [["antenna", "#7a705c", "#c9772e"]]});
  add("cyber-runner", "Cyber runner|Corredora cyber|Corredora cyber", "space", "pink", {s: SK.a, h: "#f04fa8", hs: "side", e: "#35f0c4", top: ["jacket", "#1c1e2a", "#2c3044"], fx: "circuit", legs: ["track", "#1c1e2a"], shoes: ["#35f0c4", "#f04fa8"], ex: [["visor", "#f04fa8"], ["gloves", "#1c1e2a"]]});

  add("surgeon", "Surgeon|Cirurgiã|Cirujana", "job", "green", {s: SK.c, h: "#22140e", hs: "bun", top: ["tee", "#4fa39a"], legs: ["jeans", "#4fa39a"], shoes: ["#f0f0f0", "#b8c9c6"], ex: [["cap", "#4fa39a", "#4fa39a"], ["mask", "#d6f0ec", "#bfe0da"], ["stetho", "#26262c", "#c9ced6"], ["gloves", "#d6f0ec"]]});
  add("pastry-chef", "Pastry chef|Confeiteira|Pastelera", "job", "pink", {s: SK.a, h: "#7a3f22", hs: "bun", blush: 1, top: ["apron", "#f5f5f5", "#f2a3c0"], legs: ["jeans", "#5a4a5c"], shoes: ["#f2a3c0", "#ffffff"], ex: [["beanie", "#ffffff", "#f2a3c0"]]});
  add("builder", "Builder|Construtor|Constructor", "job", "yellow", {s: SK.b, h: "#3a2417", top: ["overalls", "#e8822c", "#3a5a8f"], legs: ["jeans", "#3a5a8f"], shoes: ["#b5803c", "#5a3f1e"], ex: [["hardhat", "#f2c62f", "#ffffff"], ["belt", "#6b4a2c", "#c9ced6"], ["gloves", "#c9a24a"]]});
  add("firefighter-hero", "Fire crew|Bombeira|Bombera", "job", "red", {s: SK.d, h: "#16100c", hs: "bun", top: ["jacket", "#2f3138", "#f2cb3d"], legs: ["track", "#2f3138"], shoes: ["#1c1c20", "#f2cb3d"], ex: [["hardhat", "#c73a3a", "#f2cb3d"], ["belt", "#f2cb3d", "#c9ced6"], ["boots", "#1c1c20", "#f2cb3d"], ["gloves", "#8a5a32"]]});
  add("gardener", "Gardener|Jardineira|Jardinera", "job", "green", {s: SK.a, h: "#b5532a", hs: "braids", blush: 1, top: ["overalls", "#f2d58a", "#4c8a4a"], legs: ["jeans", "#4c8a4a"], shoes: ["#7a5230", "#4a3018"], ex: [["cowboy", "#e3c27a", "#4c8a4a"], ["gloves", "#e8a3b8"]]});
  add("mechanic", "Mechanic|Mecânico|Mecánico", "job", "blue", {s: SK.c, h: "#1c130e", hs: "short", top: ["overalls", "#c9ced6", "#2f4f8a"], legs: ["jeans", "#2f4f8a"], shoes: ["#2a2420", "#141110"], ex: [["cap", "#2f4f8a", "#c73a3a"], ["gloves", "#34383f"], ["paint", "#3a3532"]]});
  add("barista", "Barista|Barista|Barista", "job", "brown", {s: SK.c, h: "#2a1810", hs: "side", top: ["apron", "#f0e9dc", "#5a3a26"], legs: ["jeans", "#2c2c34"], shoes: ["#6b4a30", "#f0e9dc"], ex: [["glasses", "#dfeaf0", "#5a3a26"], ["beard", "#2a1810"]]});
  add("racing-driver", "Racing driver|Piloto de corrida|Piloto de carreras", "job", "red", {s: SK.b, h: "#3a2417", top: ["armor", "#c9302c", "#ffffff"], legs: ["track", "#c9302c"], shoes: ["#26262c", "#ffffff"], ex: [["helmet", "#c9302c", "#fefefe"], ["visor", "#2a3a5c"], ["gloves", "#26262c"], ["badge", "#f2cb3d"]]});
  add("archaeologist", "Archaeologist|Arqueóloga|Arqueóloga", "job", "brown", {s: SK.c, h: "#3a2417", hs: "braids", top: ["shirt", "#c9ad7a", "#f0e4c4"], legs: ["shorts", "#7a5f3c"], socks: "#e8dcc0", shoes: ["#5a3f26", "#3a2716"], ex: [["cowboy", "#8a6238", "#4a3018"], ["sash", "#5a3f26"], ["belt", "#4a3018", "#c9a24a"]]});
  add("tv-reporter", "News reporter|Repórter|Reportero", "job", "blue", {s: SK.d, h: "#16100c", hs: "short", top: ["suit", "#2c4a7a", "#e8e8e8"], tie: "#f0872b", legs: ["jeans", "#2c4a7a"], shoes: ["#1c1c20", "#3a3a40"], ex: [["phones", "#26262c", "#f0872b"], ["badge", "#ffffff"]]});

  set("football", "Football player|Jogador de futebol|Futbolista", "sport", [["yellow", "#f2cf3a", "#2f7a46"], ["blue", "#4a90d9", "#ffffff"], ["red", "#c9302c", "#f2cb3d"]], (a, b, i) => ({s: [SK.d, SK.a, SK.c][i], h: ["#16100c", "#c9973f", "#2a1a12"][i], hs: ["mohawk", "side", "curly"][i], top: ["jersey", a, b], num: i === 1 ? 10 : 7, legs: ["shorts", i === 0 ? "#2c55a8" : sh0(a, -50)], socks: "#ffffff", shoes: ["#26262c", "#f2cb3d"]}));
  set("basketball", "Basketball star|Craque do basquete|Estrella de baloncesto", "sport", [["purple", "#5c3a96", "#f2cb3d"], ["orange", "#ee7d2b", "#26262c"]], (a, b, i) => ({s: [SK.e, SK.b][i], h: ["#120c09", "#e0b55a"][i], hs: ["short", "bun"][i], top: ["jersey", a, b], num: 10, legs: ["shorts", a], socks: "#ffffff", shoes: ["#f4f4f4", a], ex: [["bandana", b], ["bracelets", b]]}));
  add("karate", "Karate kid|Carateca|Karateka", "sport", "white", {s: SK.a, h: "#1a120d", hs: "bun", top: ["robe", "#f2f2ee", "#d8d8d0"], legs: ["jeans", "#f2f2ee"], shoes: [SK.a, SK.a], ex: [["belt", "#26262c", "#c73a3a"], ["bandana", "#c73a3a"]]});
  add("swimmer", "Swimmer|Nadadora|Nadadora", "sport", "blue", {s: SK.b, h: "#3a2417", hs: "bun", top: ["tank", "#2c6ab8"], legs: ["shorts", "#2c6ab8"], socks: SK.b, shoes: [SK.b, SK.b], ex: [["goggles", "#1c3a6b", "#8ee8ff"]]});
  add("snowboarder", "Snowboarder|Snowboarder|Snowboarder", "sport", "orange", {s: SK.a, h: "#6b4423", hs: "long", top: ["jacket", "#f0662b", "#2c3a5c"], legs: ["track", "#2c3a5c"], shoes: ["#e8e8ee", "#f0662b"], ex: [["beanie", "#2c3a5c", "#f0662b"], ["goggles", "#1c1c24", "#f2cb3d"], ["gloves", "#2c3a5c"]]});
  add("boxer", "Boxer|Boxeadora|Boxeadora", "sport", "red", {s: SK.d, h: "#1a110c", hs: "braids", top: ["tank", "#26262c"], legs: ["shorts", "#c9302c"], socks: "#ffffff", shoes: ["#c9302c", "#ffffff"], ex: [["gloves", "#d8332f"], ["belt", "#f2cb3d", "#ffffff"], ["bandana", "#c9302c"]]});
  add("e-sports", "Pro gamer|Gamer profissional|Jugador profesional", "sport", "green", {s: SK.b, h: "#26c46a", hs: "messy", top: ["jersey", "#1c2028", "#26c46a"], num: 7, fx: "circuit", legs: ["track", "#1c2028"], shoes: ["#26c46a", "#ffffff"], ex: [["phones", "#1c2028", "#26c46a"], ["glasses", "#b0f5d0"]]});

  set("heart", "Heart sweater|Suéter de coração|Suéter de corazón", "cute", [["pink", "#f5a9c4", "#e0486f"], ["white", "#f5f0ea", "#e0486f"], ["purple", "#b89ae6", "#fff0fa"]], (a, b, i) => ({s: [SK.a, SK.d, SK.c][i], h: ["#f3d3a0", "#1a110c", "#4a2a5c"][i], hs: ["braids", "curly", "long"][i], blush: 1, top: ["print", a, b], print: heart, legs: ["skirt", ["#8a5f9c", "#e0486f", "#5a4a8a"][i]], socks: "#ffffff", shoes: ["#ffffff", b], ex: [["bow", b]]}));
  set("cat-hoodie", "Kitty hoodie|Moletom de gatinho|Sudadera de gatito", "cute", [["black", "#33333d", "#f5a9c4"], ["yellow", "#f2c65a", "#fff5dc"], ["blue", "#8fc0ea", "#ffffff"]], (a, b, i) => ({s: [SK.a, SK.c, SK.b][i], h: ["#f5a9c4", "#3a2417", "#2a3a5c"][i], hs: "long", blush: 1, top: ["hoodie", a, b], legs: ["jeans", "#4a4a5c"], shoes: [b, "#ffffff"], ex: [["hood", a], ["catears", a, b]]}));
  add("rainbow", "Rainbow sweater|Suéter arco-íris|Suéter arcoíris", "cute", "red", {s: SK.d, h: "#2a1a12", hs: "curly", blush: 1, top: ["print", "#ff5d5d", "#ffffff"], print: () => false, fx: "rainbow", legs: ["jeans", "#5b7fb5"], shoes: ["#f2cb3d", "#ffffff"]});
  add("strawberry", "Strawberry|Moranguinho|Fresita", "cute", "red", {s: SK.a, h: "#e0486f", hs: "bun", e: "#4c9a4a", blush: 1, top: ["dress", "#e0414f", "#6ab04a"], fx: "dots", legs: ["jeans", "#f7cfd8"], shoes: ["#6ab04a", "#ffffff"], ex: [["flower", "#ffffff"], ["necklace", "#6ab04a", "#f2cb3d"]]});
  add("cloud", "Cloud dreamer|Sonhadora nas nuvens|Soñadora en las nubes", "cute", "blue", {s: SK.a, h: "#a9d4f5", hs: "long", e: "#5a7fd0", blush: 1, top: ["hoodie", "#cfe8fa", "#ffffff"], legs: ["jeans", "#8fb0dc"], shoes: ["#ffffff", "#a9d4f5"], ex: [["flower", "#ffffff"]]});
  add("smiley", "Smiley tee|Camiseta sorriso|Camiseta sonrisa", "cute", "yellow", {s: SK.c, h: "#26190f", hs: "curly", top: ["print", "#f7d548", "#3a2c14"], print: smile, legs: ["shorts", "#5b7fb5"], socks: "#ffffff", shoes: ["#f7d548", "#ffffff"]});
  add("star-kid", "Little star|Estrelinha|Estrellita", "cute", "yellow", {s: SK.b, h: "#f2d27a", hs: "side", blush: 1, top: ["print", "#2c3f78", "#f2cb3d"], print: star, legs: ["jeans", "#f0ece0"], shoes: ["#f2cb3d", "#ffffff"], ex: [["cape", "#f2cb3d"]]});
  add("pajamas", "Pajama day|Dia de pijama|Día de pijama", "cute", "green", {s: SK.a, h: "#6b3f22", hs: "messy", blush: 1, top: ["shirt", "#8fd0b0", "#ffffff"], fx: "dots", fxl: 1, legs: ["fx", "#8fd0b0"], shoes: ["#f5c0d0", "#ffffff"], ex: [["beanie", "#6ab090", "#ffffff"]]});

  function sh0(c, d) { return "#" + sh(c, d).map(v => v.toString(16).padStart(2, "0")).join(""); }
  function sameColor(a, b) { return a === b; }
  window.NewSkins = {list, draw, THEMES, COLORS};
})();
