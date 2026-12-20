/* Blocks used by the Builds page: name in three languages, shape, textures and the first game version that has them.
   The textures are our own 16x16 pixel art, painted by code (js/builds-view.js draws them); no game files are used.
   Also loaded by scripts/gerar-construcoes.mjs, so keep it free of page code.
   B[id] = {n: [English, Português, Español], s: shape, t: [side, top, bottom, front], v: first version, glow, blend} */
(function (G) {
  const B = {}, T = {};
  const add = (id, n, t, o) => { B[id] = Object.assign({n: n.split("|"), s: "cube", t: Array.isArray(t) ? t : [t, t, t], v: 1.05}, o); };
  /* versions as numbers that sort: 1.05 = 1.5, 1.08 = 1.8, 1.12, 1.16 */

  /* wood: planks, bark, names, version of the wood, of its fence and door, of its trapdoor, leaves */
  const WOOD = {
    oak: ["#ad8550", "#6a5030", "Oak", "de carvalho", "de roble", 1.05, 1.05, 1.05, "#4f7a2c"],
    spruce: ["#7d5c37", "#3d2a17", "Spruce", "de abeto", "de abeto", 1.05, 1.08, 1.13, "#3c5f3b"],
    birch: ["#d2be85", "#dcd8cd", "Birch", "de bétula", "de abedul", 1.05, 1.08, 1.13, "#6c8f45"],
    jungle: ["#a97a53", "#5c4b21", "Jungle", "da selva", "de jungla", 1.05, 1.08, 1.13, "#3f8a26"],
    dark_oak: ["#4c3219", "#37270f", "Dark oak", "de carvalho escuro", "de roble oscuro", 1.08, 1.08, 1.13, "#3a6a20"]
  };
  for (const [w, [c, bark, en, pt, es, v, v2, v3, leaf]] of Object.entries(WOOD)) {
    const P = w + "_planks";
    T[P] = ["planks", c]; T[w + "_log"] = [w === "birch" ? "birch" : "bark", bark]; T[w + "_log_top"] = ["rings", c, bark];
    T[w + "_leaves"] = ["leaves", leaf]; T[w + "_door"] = ["door", c]; T[w + "_trapdoor"] = ["trapdoor", c];
    add(P, `${en} planks|Tábuas ${pt}|Tablones ${es}`, P, {v});
    add(w + "_log", `${en} log|Tronco ${pt}|Tronco ${es}`, [w + "_log", w + "_log_top", w + "_log_top"], {v, axis: 1});
    add(w + "_stairs", `${en} stairs|Escada ${pt}|Escaleras ${es}`, P, {s: "stairs", v});
    add(w + "_slab", `${en} slab|Laje ${pt}|Losa ${es}`, P, {s: "slab", v});
    add(w + "_fence", `${en} fence|Cerca ${pt}|Valla ${es}`, P, {s: "fence", v: v2});
    add(w + "_fence_gate", `${en} fence gate|Portão ${pt}|Puerta de valla ${es}`, P, {s: "gate", v: v2});
    add(w + "_door", `${en} door|Porta ${pt}|Puerta ${es}`, w + "_door", {s: "door", v: v2});
    add(w + "_trapdoor", `${en} trapdoor|Alçapão ${pt}|Trampilla ${es}`, w + "_trapdoor", {s: "trapdoor", v: v3});
    add(w + "_leaves", `${en} leaves|Folhas ${pt}|Hojas ${es}`, w + "_leaves", {v, leaf: 1});
  }
  /* stone families; parts: s stairs, l slab, w wall */
  const stone = (id, paint, en, pt, es, v, parts, wallV) => {
    T[id] = paint; add(id, `${en}|${pt}|${es}`, id, {v});
    const base = id.replace(/s$/, "").replace(/_block$/, ""), low = s => s.charAt(0).toLowerCase() + s.slice(1), en1 = en.replace(/bricks$/i, m => m.slice(0, -1)).replace(/ block$/, "");
    if (parts.includes("s")) add(base + "_stairs", `${en1} stairs|Escada de ${low(pt)}|Escaleras de ${low(es)}`, id, {s: "stairs", v});
    if (parts.includes("l")) add(base + "_slab", `${en1} slab|Laje de ${low(pt)}|Losa de ${low(es)}`, id, {s: "slab", v});
    if (parts.includes("w")) add(base + "_wall", `${en1} wall|Muro de ${low(pt)}|Muro de ${low(es)}`, id, {s: "wall", v: wallV || v});
  };
  stone("cobblestone", ["cobble", "#828282"], "Cobblestone", "Pedregulho", "Roca", 1.05, "slw");
  stone("mossy_cobblestone", ["cobble", "#7c8470", "#5d7a38"], "Mossy cobblestone", "Pedregulho musgoso", "Roca musgosa", 1.05, "w");
  stone("stone_bricks", ["sbricks", "#7f7f80"], "Stone bricks", "Tijolos de pedra", "Ladrillos de piedra", 1.05, "slw", 1.14);
  stone("mossy_stone_bricks", ["sbricks", "#7c8274", "#587438"], "Mossy stone bricks", "Tijolos de pedra musgosos", "Ladrillos de piedra musgosos", 1.05, "");
  stone("cracked_stone_bricks", ["sbricks", "#777778", "#4b4b4d"], "Cracked stone bricks", "Tijolos de pedra rachados", "Ladrillos de piedra agrietados", 1.05, "");
  stone("bricks", ["bricks", "#9b5a47", "#b9aaa0"], "Bricks", "Tijolos", "Ladrillos", 1.05, "sl");
  stone("sandstone", ["sandstone", "#dccb97"], "Sandstone", "Arenito", "Arenisca", 1.05, "slw", 1.14);
  stone("nether_bricks", ["bricks", "#38191f", "#22100f"], "Nether bricks", "Tijolos do Nether", "Ladrillos del Nether", 1.05, "sl");
  stone("quartz_block", ["smooth", "#ece7df"], "Quartz block", "Quartzo", "Cuarzo", 1.05, "sl");
  stone("polished_blackstone_bricks", ["sbricks", "#38343e"], "Polished blackstone bricks", "Tijolos de pedra-negra polida", "Ladrillos de piedra negra pulida", 1.16, "slw");
  T.sandstone_top = ["smooth", "#e2d3a2"]; B.sandstone.t = ["sandstone", "sandstone_top", "sandstone_top"];
  const cube = (id, paint, n, o) => { T[id] = paint; add(id, n, id, o); };
  cube("stone", ["stone", "#808081"], "Stone|Pedra|Piedra");
  cube("andesite", ["stone", "#8a8b8c"], "Andesite|Andesito|Andesita", {v: 1.08});
  cube("polished_andesite", ["polished", "#868889"], "Polished andesite|Andesito polido|Andesita pulida", {v: 1.08});
  cube("dirt", ["dirt", "#87603f"], "Dirt|Terra|Tierra");
  cube("gravel", ["gravel", "#857f7c"], "Gravel|Cascalho|Grava");
  cube("sand", ["sand", "#dbcf9f"], "Sand|Areia|Arena");
  cube("snow_block", ["sand", "#f2f7f8"], "Snow block|Bloco de neve|Bloque de nieve");
  cube("obsidian", ["stone", "#1c1528"], "Obsidian|Obsidiana|Obsidiana");
  cube("crying_obsidian", ["speck", "#1f1430", "#8a3ff0"], "Crying obsidian|Obsidiana chorona|Obsidiana llorosa", {v: 1.16, glow: .25});
  cube("netherrack", ["dirt", "#6f3533"], "Netherrack|Netherrack|Netherrack");
  cube("magma_block", ["speck", "#5e2512", "#f58a22"], "Magma block|Bloco de magma|Bloque de magma", {v: 1.12, glow: .5});
  cube("glowstone", ["speck", "#b98748", "#ffe9a0"], "Glowstone|Pedra luminosa|Piedra luminosa", {glow: 1});
  cube("sea_lantern", ["polished", "#cfe3dd"], "Sea lantern|Lanterna do mar|Linterna del mar", {v: 1.08, glow: 1});
  cube("iron_block", ["polished", "#dcdcdc"], "Iron block|Bloco de ferro|Bloque de hierro");
  cube("gold_block", ["polished", "#f5cf3c"], "Gold block|Bloco de ouro|Bloque de oro");
  cube("diamond_block", ["polished", "#5fe0d6"], "Diamond block|Bloco de diamante|Bloque de diamante");
  cube("red_mushroom_block", ["spots", "#c32a27", "#f0e4dc"], "Red mushroom block|Bloco de cogumelo vermelho|Bloque de champiñón rojo");
  cube("mushroom_stem", ["smooth", "#d6cfc0"], "Mushroom stem|Caule de cogumelo|Tallo de champiñón");
  cube("bookshelf", ["books", "#ad8550"], "Bookshelf|Estante de livros|Estantería"); B.bookshelf.t = ["bookshelf", "oak_planks", "oak_planks"];
  T.craft_top = ["crafttop", "#ad8550"]; cube("crafting_table", ["craft", "#9a7343"], "Crafting table|Bancada de trabalho|Mesa de trabajo"); B.crafting_table.t = ["crafting_table", "craft_top", "oak_planks"];
  T.furnace_side = ["cobble", "#7b7b7b"]; cube("furnace", ["furnace", "#7b7b7b"], "Furnace|Fornalha|Horno", {face: 1}); B.furnace.t = ["furnace_side", "furnace_side", "furnace_side", "furnace"];
  T.hay_top = ["rings", "#c9a52a", "#a5851c"]; cube("hay_block", ["hay", "#c9a52a"], "Hay bale|Fardo de feno|Fardo de heno", {v: 1.08, axis: 1}); B.hay_block.t = ["hay_block", "hay_top", "hay_top"];
  T.pumpkin_top = ["rings", "#c9751a", "#a65c10"]; T.pumpkin_side = ["stripes", "#cf7a1c"];
  cube("jack_o_lantern", ["jack", "#cf7a1c"], "Jack o'lantern|Abóbora iluminada|Calabaza iluminada", {face: 1, glow: .6}); B.jack_o_lantern.t = ["pumpkin_side", "pumpkin_top", "pumpkin_top", "jack_o_lantern"];
  T.grass_top = ["grass", "#6fa044"]; cube("grass_block", ["grassside", "#87603f", "#6fa044"], "Grass block|Bloco de grama|Bloque de hierba"); B.grass_block.t = ["grass_block", "grass_top", "dirt"];
  const COLORS = {white: ["#e9ecec", "White|branca|blanca"], red: ["#a12722", "Red|vermelha|roja"], blue: ["#35399d", "Blue|azul|azul"], yellow: ["#f8c527", "Yellow|amarela|amarilla"], purple: ["#792aac", "Purple|roxa|morada"],
    green: ["#546d1b", "Green|verde|verde"], orange: ["#f07613", "Orange|laranja|naranja"], black: ["#1a1a1e", "Black|preta|negra"], light_blue: ["#3aafd9", "Light blue|azul-clara|azul claro"], gray: ["#42484b", "Gray|cinza|gris"]};
  for (const [c, [hex, n]] of Object.entries(COLORS)) {
    const [en, pt, es] = n.split("|");
    T[c + "_wool"] = ["wool", hex];
    add(c + "_wool", `${en} wool|Lã ${pt}|Lana ${es}`, c + "_wool");
    add(c + "_carpet", `${en} carpet|Tapete de lã ${pt}|Alfombra ${es}`, c + "_wool", {s: "carpet", v: 1.08});
    add(c + "_bed", `${en} bed|Cama ${pt}|Cama ${es}`, [c + "_wool", c + "_wool", "oak_planks", "white_wool"], {s: "bed", v: c === "red" ? 1.05 : 1.12});
  }
  const CLAY = {white: ["#d1b1a1", "White|branca|blanca"], orange: ["#a15325", "Orange|laranja|naranja"], red: ["#8e3c2e", "Red|vermelha|roja"], brown: ["#4d3323", "Brown|marrom|marrón"], yellow: ["#ba8523", "Yellow|amarela|amarilla"]};
  for (const [c, [hex, n]] of Object.entries(CLAY)) { const [en, pt, es] = n.split("|"); cube(c + "_terracotta", ["smooth", hex], `${en} terracotta|Terracota ${pt}|Terracota ${es}`, {v: 1.08}); }
  /* see-through and small things */
  T.glass = ["glass", "#cfe8ef"]; add("glass", "Glass|Vidro|Vidrio", "glass", {blend: 1});
  add("glass_pane", "Glass pane|Painel de vidro|Panel de vidrio", "glass", {s: "pane", blend: 1});
  T.iron_bars = ["bars", "#8c8f90"]; add("iron_bars", "Iron bars|Barras de ferro|Barrotes de hierro", "iron_bars", {s: "pane"});
  T.water = ["water", "#3f76e4"]; add("water", "Water bucket|Balde de água|Cubo de agua", "water", {s: "water", blend: 1});
  T.lava = ["lava", "#e2650f"]; add("lava", "Lava bucket|Balde de lava|Cubo de lava", "lava", {s: "water", glow: 1});
  T.portal = ["portal", "#7a2fd0"]; add("nether_portal", "Nether portal (light it)|Portal do Nether (acenda)|Portal del Nether (enciéndelo)", "portal", {s: "portal", blend: 1, glow: 1, free: 1});
  T.farm_top = ["farm", "#5a3a20"]; add("farmland", "Dirt (use a hoe)|Terra (use a enxada)|Tierra (usa la azada)", ["dirt", "farm_top", "dirt"], {s: "farmland"});
  T.path_top = ["sand", "#a08a52"]; add("dirt_path", "Grass block (use a shovel)|Bloco de grama (use a pá)|Bloque de hierba (usa la pala)", ["dirt", "path_top", "dirt"], {s: "farmland", v: 1.09});
  T.wheat = ["wheat", "#d9b84a"]; add("wheat", "Wheat seeds|Sementes de trigo|Semillas de trigo", "wheat", {s: "cross", low: 1});
  T.carrots = ["crop", "#3f9a2e", "#f08a1c"]; add("carrots", "Carrot|Cenoura|Zanahoria", "carrots", {s: "cross", low: 1});
  T.poppy = ["flower", "#d8261c"]; add("poppy", "Poppy|Papoula|Amapola", "poppy", {s: "cross"});
  T.dandelion = ["flower", "#f7d42c"]; add("dandelion", "Dandelion|Dente-de-leão|Diente de león", "dandelion", {s: "cross"});
  T.vine = ["vine", "#4a7d28"]; add("vine", "Vines|Trepadeiras|Enredaderas", "vine", {s: "vine"});
  T.ladder = ["ladder", "#9c7746"]; add("ladder", "Ladder|Escada de mão|Escalera de mano", "ladder", {s: "ladder"});
  T.torch = ["torch", "#8a6a3c"]; add("torch", "Torch|Tocha|Antorcha", "torch", {s: "torch", glow: .9});
  add("wall_torch", "Torch|Tocha|Antorcha", "torch", {s: "walltorch", glow: .9, as: "torch"});
  T.lantern = ["lantern", "#ffca62"]; add("lantern", "Lantern|Lanterna|Farol", "lantern", {s: "lantern", v: 1.14, glow: .8});
  T.chain = ["smooth", "#3b4254"]; add("chain", "Chain|Corrente|Cadena", "chain", {s: "chain", v: 1.16});
  T.chest_front = ["chest", "#a1702c"]; T.chest_top = ["planks", "#a1702c"]; add("chest", "Chest|Baú|Cofre", ["chest_top", "chest_top", "chest_top", "chest_front"], {s: "chest", face: 1});
  T.campfire = ["speck", "#4a3218", "#ff9a2a"]; add("campfire", "Campfire|Fogueira|Hoguera", "campfire", {s: "camp", v: 1.14, glow: .7});
  T.flower_pot = ["smooth", "#7c4536"]; add("flower_pot", "Flower pot|Vaso de flor|Maceta", "flower_pot", {s: "pot"});
  T.anvil = ["smooth", "#444446"]; add("anvil", "Anvil|Bigorna|Yunque", "anvil", {s: "anvil"});

  const DIRS = ["north", "east", "south", "west"], VEC = {north: [0, -1], east: [1, 0], south: [0, 1], west: [-1, 0]};
  const rot = (b, f) => { let [x0, y0, z0, x1, y1, z1, t] = b; for (let k = DIRS.indexOf(f || "north"); k > 0; k--) [x0, z0, x1, z1] = [16 - z1, x0, 16 - z0, x1]; return [x0, y0, z0, x1, y1, z1, t]; };
  const flip = b => [b[0], 16 - b[4], b[2], b[3], 16 - b[1], b[5], b[6]];
  /* "oak_stairs[facing=north]" -> {id, p: {facing: "north"}} */
  const memo = {};
  const parse = s => memo[s] || (memo[s] = (() => { const m = s.match(/^([a-z_]+)(?:\[(.*)\])?$/), p = {}; if (m[2]) m[2].split(",").forEach(x => { const [k, v] = x.split("="); p[k] = v; }); return {id: m[1], p}; })());
  /* the boxes a block is made of, in sixteenths: [x0, y0, z0, x1, y1, z1, texture slot?] */
  const boxMemo = {};
  function boxes(s) {
    if (boxMemo[s]) return boxMemo[s];
    const {id, p} = parse(s), f = p.facing; let r;
    const arms = (list, post) => { const o = [post]; DIRS.forEach(q => { if (p[q] && p[q] !== "false" && p[q] !== "none") list.forEach(b => o.push(rot(b, q))); }); return o; };
    switch (B[id].s) {
      case "slab": r = [p.type === "top" ? [0, 8, 0, 16, 16, 16] : p.type === "double" ? [0, 0, 0, 16, 16, 16] : [0, 0, 0, 16, 8, 16]]; break;
      case "stairs": { const sh = p.shape || "straight";
        r = [[0, 0, 0, 16, 8, 16]];
        if (sh === "straight" || /^inner/.test(sh)) r.push([0, 8, 0, 16, 16, 8]);
        if (sh === "outer_left") r.push([0, 8, 0, 8, 16, 8]);
        if (sh === "outer_right") r.push([8, 8, 0, 16, 16, 8]);
        if (sh === "inner_left") r.push([0, 8, 8, 8, 16, 16]);
        if (sh === "inner_right") r.push([8, 8, 8, 16, 16, 16]);
        r = r.map(b => rot(b, f)); if (p.half === "top") r = r.map(flip); break; }
      case "fence": r = arms([[7, 12, 0, 9, 15, 6], [7, 6, 0, 9, 9, 6]], [6, 0, 6, 10, 16, 10]); break;
      case "wall": r = arms([[5, 0, 0, 11, 14, 5]], [4, 0, 4, 12, 16, 12]); break;
      case "pane": r = arms([[7, 0, 0, 9, 16, 7]], [7, 0, 7, 9, 16, 9]); break;
      case "gate": r = [[0, 5, 7, 2, 16, 9], [14, 5, 7, 16, 16, 9], [2, 12, 7, 14, 15, 9], [2, 6, 7, 14, 9, 9], [6, 9, 7, 10, 12, 9]].map(b => rot(b, f)); break;
      case "door": r = [rot([0, 0, 13, 16, 16, 16], f)]; break;
      case "trapdoor": r = [p.open === "true" ? rot([0, 0, 13, 16, 16, 16], f) : p.half === "top" ? [0, 13, 0, 16, 16, 16] : [0, 0, 0, 16, 3, 16]]; break;
      case "carpet": r = [[0, 0, 0, 16, 1, 16]]; break;
      case "bed": r = (p.part === "head" ? [[0, 3, 0, 16, 9, 16], [1, 9, 1, 15, 10, 7, 3], [0, 0, 0, 3, 3, 3, 2], [13, 0, 0, 16, 3, 3, 2]] : [[0, 3, 0, 16, 9, 16], [0, 0, 13, 3, 3, 16, 2], [13, 0, 13, 16, 3, 16, 2]]).map(b => rot(b, f)); break;
      case "farmland": r = [[0, 0, 0, 16, 15, 16]]; break;
      case "water": r = [[0, 0, 0, 16, 14, 16]]; break;
      case "portal": r = [p.axis === "z" ? [6, 0, 0, 10, 16, 16] : [0, 0, 6, 16, 16, 10]]; break;
      case "ladder": case "vine": r = [rot([0, 0, 15, 16, 16, 15.9], f)]; break;
      case "torch": r = [[7, 0, 7, 9, 10, 9]]; break;
      case "walltorch": r = [rot([7, 3, 14, 9, 13, 16], f)]; break;
      case "lantern": r = p.hanging === "true" ? [[5, 1, 5, 11, 8, 11], [6, 8, 6, 10, 10, 10], [7, 10, 7, 9, 16, 9]] : [[5, 0, 5, 11, 7, 11], [6, 7, 6, 10, 9, 10]]; break;
      case "chain": r = [[7, 0, 7, 9, 16, 9]]; break;
      case "chest": r = [[1, 0, 1, 15, 14, 15]]; break;
      case "camp": r = [[1, 0, 0, 5, 4, 16], [11, 0, 0, 15, 4, 16], [0, 3, 1, 16, 7, 5], [0, 3, 11, 16, 7, 15]]; break;
      case "pot": r = [[5, 0, 5, 11, 6, 11]]; break;
      case "anvil": r = [[2, 0, 2, 14, 4, 14], [4, 4, 5, 12, 10, 11], [0, 10, 3, 16, 16, 13]].map(b => rot(b, f)); break;
      default: r = [[0, 0, 0, 16, 16, 16]];
    }
    return boxMemo[s] = r;
  }
  const solid = s => { const {id, p} = parse(s), d = B[id]; return d.s === "cube" && !d.blend || d.s === "slab" && p.type === "double"; };
  G.BB = {B, T, parse, boxes, solid, DIRS, VEC};
})(typeof window === "undefined" ? globalThis : window);
