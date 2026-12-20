/* The builds. All of them are original designs made for SwordLauncher, written with the kit in base.mjs.
   Each one: id, n (names in English ¦ Português ¦ Español), d (one line about it), type, style, biome, ground, and make(o).
   After changing anything: npm run construcoes */
import {ST, SL, LG, mix, chance} from "./base.mjs";
const OLD = mix({stone_bricks: 7, mossy_stone_bricks: 2, cracked_stone_bricks: 1.5}), OLDC = mix({cobblestone: 5, mossy_cobblestone: 2});
const N = "north", S = "south", E = "east", W = "west";
const bush = w => w + "_leaves[persistent=true]";

export const OBRAS = [
  {id: "riverside-cottage", type: "house", style: "rustic", biome: "plains",
    n: "Riverside Cottage ¦ Chalé da Beira do Rio ¦ Cabaña de la Ribera",
    d: "A warm first house with a chimney, a flower bed and everything you need for night one. ¦ Uma primeira casa aconchegante, com chaminé, canteiro de flores e tudo para a primeira noite. ¦ Una primera casa acogedora, con chimenea, flores y todo para la primera noche.",
    make(o) {
      o.s("foundation").box(0, 0, 0, 8, 0, 6, "cobblestone").s("floor").fill(1, 0, 1, 7, 0, 5, "oak_planks");
      o.s("frame").posts(0, 0, 8, 6, 1, 3, LG("spruce")); o.s("walls").box(0, 1, 0, 8, 3, 6, "oak_planks", true);
      o.s("roof").gable(0, 0, 8, 6, 4, "spruce", "oak_planks");
      o.s("windows"); for (const x of [2, 6]) { o.win(x, 2, 6); o.win(x, 2, 0); } o.win(0, 2, 3).win(8, 2, 2).win(4, 5, 0, "oak_planks"); o.win(0, 5, 3).win(8, 5, 3);
      o.s("door").door(4, 1, 6, N).fill(3, 0, 7, 5, 0, 7, ST("cobblestone", N));
      o.s("chimney").fill(9, 0, 4, 9, 7, 4, "cobblestone").put(9, 8, 4, "cobblestone_wall");
      o.s("furniture").put(7, 1, 5, "crafting_table").put(7, 1, 4, "furnace[facing=west]").put(7, 1, 1, "chest[facing=west]").bed(1, 1, 2, N).torch(4, 3, 1, S).torch(4, 3, 5, N);
      o.s("garden").fill(1, 0, 7, 2, 0, 7, "grass_block").fill(6, 0, 7, 7, 0, 7, "grass_block").put(1, 1, 7, "poppy").put(2, 1, 7, "dandelion").put(6, 1, 7, "dandelion").put(7, 1, 7, "poppy").torch(3, 2, 7, S).torch(5, 2, 7, S);
    }},
  {id: "birch-starter", type: "house", style: "rustic", biome: "forest",
    n: "Birch Starter Hut ¦ Cabana de Bétula ¦ Choza de Abedul",
    d: "Small, bright and cheap: one tree's worth of wood and you're safe before dark. ¦ Pequena, clara e barata: com pouca madeira você fica seguro antes de escurecer. ¦ Pequeña, clara y barata: con poca madera estás a salvo antes del anochecer.",
    make(o) {
      o.s("floor").fill(0, 0, 0, 5, 0, 5, "cobblestone"); o.s("frame").posts(0, 0, 5, 5, 1, 3, LG("birch")); o.s("walls").box(0, 1, 0, 5, 3, 5, "birch_planks", true);
      o.s("roof").gable(0, 0, 5, 5, 4, "cobblestone", "birch_planks", "z");
      o.s("windows").win(1, 2, 5).win(0, 2, 2).win(0, 2, 3).win(5, 2, 2).win(5, 2, 3).win(2, 5, 5).win(3, 5, 5);
      o.s("door").door(3, 1, 5, N).put(3, 0, 6, ST("cobblestone", N)); o.s("furniture").bed(1, 1, 2, N).put(4, 1, 1, "chest[facing=south]").put(4, 1, 2, "crafting_table").put(4, 1, 3, "furnace[facing=west]").torch(2, 3, 1, S);
      o.s("garden").put(6, 0, 5, bush("birch")).put(6, 0, 4, bush("birch")).put(6, 1, 5, bush("birch")).put(-1, 0, 5, bush("birch")).torch(2, 2, 6, S);
    }},
  {id: "timber-townhouse", type: "house", style: "medieval", biome: "plains",
    n: "Timber Townhouse ¦ Sobrado Medieval ¦ Casa Medieval de Madera",
    d: "Two floors with the upper one leaning over the street, like an old market town. ¦ Dois andares, com o de cima avançando sobre a rua, como numa vila antiga. ¦ Dos pisos, con el de arriba asomado a la calle, como en un pueblo antiguo.",
    make(o) {
      o.s("foundation").fill(0, 0, 0, 8, 0, 8, "cobblestone"); o.s("groundfloor").posts(0, 0, 8, 8, 1, 3, LG("dark_oak")).box(0, 1, 0, 8, 3, 8, OLD, true);
      o.s("upperfloor").fill(0, 4, 0, 8, 4, 8, "spruce_planks"); for (let x = -1; x <= 9; x++) o.put(x, 4, 9, LG("dark_oak", "x")); for (let z = 0; z <= 8; z++) { o.put(-1, 4, z, LG("dark_oak", "z")); o.put(9, 4, z, LG("dark_oak", "z")); }
      o.put(6, 4, 1, null).put(6, 4, 2, null).put(6, 4, 3, null);
      o.s("walls").posts(-1, 0, 9, 9, 5, 7, LG("dark_oak")).fill(4, 5, 9, 4, 7, 9, LG("dark_oak")).box(-1, 5, 0, 9, 7, 9, "white_wool", true);
      o.s("roof").gable(-1, 0, 9, 9, 8, "dark_oak", "white_wool", "z", 1); for (let y = 8; y <= 12; y++) if (o.at(4, y, 9)) o.put(4, y, 9, LG("dark_oak"));
      o.s("windows"); for (const x of [1, 2, 6, 7]) o.win(x, 2, 8); for (const x of [1, 2, 6, 7]) o.win(x, 6, 9); for (const z of [3, 4, 5]) { o.win(0, 2, z); o.win(-1, 6, z); o.win(9, 6, z); } o.win(3, 9, 9).win(5, 9, 9).win(2, 9, 0).win(3, 6, 0).win(5, 6, 0);
      o.s("details"); for (const x of [0, 8]) o.put(x, 3, 9, ST("dark_oak", N, true)); for (const x of [1, 2, 6, 7]) o.put(x, 5, 10, "oak_trapdoor[facing=south,half=bottom,open=false]").put(x, 1, 9, bush("oak"));
      o.s("door").door(4, 1, 8, N, "dark_oak").fill(3, 0, 9, 5, 0, 9, SL("cobblestone")).put(3, 2, 9, "wall_torch[facing=south]").put(5, 2, 9, "wall_torch[facing=south]");
      o.s("stairs").put(6, 1, 4, ST("spruce", N)).put(6, 2, 3, ST("spruce", N)).put(6, 3, 2, ST("spruce", N)).put(6, 4, 1, ST("spruce", N));
      o.s("furniture").put(1, 1, 1, "bookshelf").put(2, 1, 1, "bookshelf").put(1, 2, 1, "bookshelf").put(3, 1, 1, "crafting_table").put(7, 1, 7, "chest[facing=west]").put(7, 1, 6, "furnace[facing=west]").bed(1, 5, 3, N).put(2, 5, 2, "chest[facing=south]").fill(3, 5, 4, 5, 5, 6, "red_carpet").torch(4, 7, 1, S).torch(1, 3, 4, E);
    }},
  {id: "mountain-cabin", type: "house", style: "rustic", biome: "snow", ground: "snow",
    n: "Mountain Cabin ¦ Cabana da Montanha ¦ Cabaña de Montaña",
    d: "Log walls, a steep snow-proof roof and a deck to watch the peaks. ¦ Paredes de tronco, telhado inclinado para a neve e uma varanda para ver os picos. ¦ Paredes de troncos, techo inclinado para la nieve y una terraza para ver las cumbres.",
    make(o) {
      o.s("foundation").fill(0, 0, 0, 10, 0, 8, OLDC); o.s("deck").fill(0, 0, 9, 10, 0, 11, "spruce_planks");
      o.s("walls"); for (let y = 1; y <= 4; y++) { for (let x = 0; x <= 10; x++) { o.put(x, y, 0, LG("spruce", "x")); o.put(x, y, 8, LG("spruce", "x")); } for (let z = 0; z <= 8; z++) { o.put(0, y, z, LG("spruce", "z")); o.put(10, y, z, LG("spruce", "z")); } } o.posts(0, 0, 10, 8, 1, 4, LG("dark_oak"));
      o.s("roof").gable(0, 0, 10, 8, 5, "dark_oak", "spruce_planks", "z", 1); for (let z = 9; z <= 11; z++) for (let i = 0; i < 2; i++) { o.put(-1 + i, 4 + i, z, ST("dark_oak", E)); o.put(11 - i, 4 + i, z, ST("dark_oak", W)); }
      for (let z = 9; z <= 11; z++) { for (let x = 1; x <= 9; x++) { const y = 5 + Math.min(x, 10 - x); if (y > 5) o.put(x, y, z, x === 5 ? SL("dark_oak") : ST("dark_oak", x < 5 ? E : W)); } }
      o.s("windows"); for (const x of [2, 3, 7, 8]) { o.win(x, 2, 8); o.win(x, 3, 8); } for (const z of [3, 4, 5]) { o.win(0, 3, z); o.win(10, 3, z); } for (const x of [4, 5, 6]) o.win(x, 6, 8).win(x, 7, 8); o.win(5, 8, 8).win(5, 7, 0);
      o.s("door").door(5, 1, 8, N, "spruce"); o.s("railing").fill(0, 1, 11, 3, 1, 11, "spruce_fence").fill(7, 1, 11, 10, 1, 11, "spruce_fence").fill(0, 1, 9, 0, 1, 10, "spruce_fence").fill(10, 1, 9, 10, 1, 10, "spruce_fence"); for (const x of [0, 10]) o.fill(x, 1, 11, x, 4, 11, "spruce_fence"); o.fill(4, 0, 12, 6, 0, 12, ST("cobblestone", N));
      o.s("chimney").fill(11, 0, 3, 12, 6, 4, OLDC).fill(11, 7, 3, 11, 12, 3, OLDC).put(12, 7, 3, ST("cobblestone", W)).put(12, 7, 4, ST("cobblestone", W)).put(11, 7, 4, "cobblestone").put(11, 13, 3, "campfire");
      o.s("furniture").bed(1, 1, 2, N).bed(2, 1, 2, N).put(3, 1, 1, "chest[facing=south]").put(9, 1, 3, "furnace[facing=west]").put(9, 1, 4, "furnace[facing=west]").put(9, 1, 1, "crafting_table").fill(4, 1, 4, 6, 1, 6, "white_carpet").put(5, 4, 1, "wall_torch[facing=south]").put(4, 3, 9, "wall_torch[facing=south]").put(6, 3, 9, "wall_torch[facing=south]");
    }},
  {id: "glass-villa", type: "house", style: "modern", biome: "plains",
    n: "Glass Villa ¦ Casa Moderna de Vidro ¦ Villa de Cristal",
    d: "White blocks, big windows, a pool and a floating upper floor. ¦ Blocos brancos, janelões, piscina e um andar de cima que parece flutuar. ¦ Bloques blancos, ventanales, piscina y un piso superior que parece flotar.",
    make(o) {
      o.s("foundation").fill(0, 0, 0, 14, 0, 12, "polished_andesite"); o.s("pool").fill(8, 0, 9, 13, 0, 11, "water");
      o.s("groundfloor").box(0, 1, 0, 8, 3, 7, "quartz_block").fill(1, 1, 7, 7, 3, 7, "glass").fill(8, 1, 2, 8, 3, 5, "glass").fill(0, 1, 2, 0, 3, 5, "spruce_planks"); o.fill(3, 1, 7, 3, 2, 7, null).door(3, 1, 7, N, "dark_oak").put(3, 3, 7, "quartz_block");
      o.s("upperfloor").fill(0, 4, 0, 14, 4, 8, "quartz_block").put(7, 4, 1, null).put(6, 4, 1, null).put(5, 4, 1, null); o.s("pillars").fill(13, 1, 7, 13, 3, 7, "spruce_planks").fill(13, 1, 1, 13, 3, 1, "spruce_planks");
      o.s("walls").box(4, 5, 0, 14, 7, 7, "quartz_block").fill(5, 5, 7, 13, 7, 7, "glass").fill(14, 5, 2, 14, 7, 5, "glass").fill(4, 5, 2, 4, 7, 5, "spruce_planks").fill(4, 5, 4, 4, 6, 4, null).door(4, 5, 4, E, "dark_oak");
      o.s("roof").fill(3, 8, 0, 14, 8, 8, SL("quartz")).fill(5, 8, 2, 8, 8, 4, "glass"); o.s("terrace").fill(0, 5, 0, 3, 5, 0, "glass_pane").fill(0, 5, 1, 0, 5, 8, "glass_pane").fill(1, 5, 8, 14, 5, 8, "glass_pane").put(1, 5, 2, bush("jungle")).put(1, 5, 3, bush("jungle")).put(2, 5, 1, bush("jungle"));
      o.s("stairs"); for (let i = 0; i < 4; i++) o.put(4 + i, 4 - i, 1, ST("quartz", W));
      o.s("furniture").fill(1, 1, 3, 1, 1, 5, ST("dark_oak", W)).fill(3, 1, 3, 4, 1, 5, "gray_carpet").put(1, 1, 1, "bookshelf").put(2, 1, 1, "bookshelf").put(7, 1, 4, "crafting_table").put(7, 1, 5, "furnace[facing=west]").bed(12, 5, 4, E).bed(12, 5, 5, E).put(13, 5, 1, "chest[facing=south]").put(4, 4, 4, "sea_lantern").put(10, 4, 4, "sea_lantern").put(11, 8, 3, "sea_lantern");
      o.s("garden").fill(0, 1, 9, 5, 1, 9, bush("oak")).fill(8, 1, 12, 13, 1, 12, SL("quartz")).put(6, 0, 10, "sea_lantern").put(6, 0, 12, "sea_lantern");
    }},
  {id: "adobe-home", type: "house", style: "desert", biome: "desert", ground: "sand",
    n: "Desert Adobe Home ¦ Casa de Adobe ¦ Casa de Adobe",
    d: "Stacked flat roofs, wooden beams and shade from the desert sun. ¦ Telhados planos empilhados, vigas de madeira e sombra contra o sol do deserto. ¦ Techos planos apilados, vigas de madera y sombra para el sol del desierto.",
    make(o) {
      o.s("floor").fill(0, 0, 0, 11, 0, 8, "sandstone"); o.s("groundfloor").box(0, 1, 0, 11, 4, 8, mix({orange_terracotta: 5, white_terracotta: 1}));
      o.s("upperfloor").fill(0, 5, 0, 11, 5, 8, "sandstone").box(0, 6, 0, 11, 6, 8, SL("sandstone")).put(9, 5, 1, null).put(9, 5, 2, null);
      o.s("walls").box(0, 6, 0, 6, 8, 5, mix({orange_terracotta: 4, yellow_terracotta: 1}, 4)); o.s("roof").fill(0, 9, 0, 6, 9, 5, "sandstone").box(0, 10, 0, 6, 10, 5, SL("sandstone"));
      o.s("beams"); for (const x of [1, 3, 8, 10]) o.put(x, 4, 9, LG("jungle", "z")); for (const x of [1, 3, 5]) o.put(x, 8, 6, LG("jungle", "z")); for (const z of [2, 4, 6]) o.put(12, 4, z, LG("jungle", "x"));
      o.s("windows").win(2, 2, 8).win(3, 2, 8).win(9, 2, 8).win(0, 2, 4).win(11, 2, 4).win(11, 2, 5).win(2, 7, 5).win(0, 7, 2).win(4, 7, 0);
      o.s("door").door(6, 1, 8, N, "jungle").put(6, 0, 9, SL("sandstone")).put(5, 0, 9, SL("sandstone")).put(7, 0, 9, SL("sandstone")).fill(6, 6, 3, 6, 7, 3, null).door(6, 6, 3, W, "jungle");
      o.s("stairs").fill(9, 1, 1, 9, 5, 1, "ladder[facing=south]").put(9, 5, 2, "oak_trapdoor[facing=south,half=top,open=true]");
      o.s("canopy").fill(7, 6, 8, 7, 7, 8, "oak_fence").fill(11, 6, 8, 11, 7, 8, "oak_fence").fill(7, 6, 5, 7, 7, 5, "oak_fence").fill(11, 6, 5, 11, 7, 5, "oak_fence"); for (let x = 7; x <= 11; x++) for (let z = 5; z <= 8; z++) o.put(x, 8, z, (x % 2 ? "red" : "white") + "_wool");
      o.s("furniture").bed(1, 6, 2, N).put(2, 6, 1, "chest[facing=south]").put(1, 1, 1, "crafting_table").put(2, 1, 1, "furnace[facing=south]").put(3, 1, 1, "chest[facing=south]").fill(4, 1, 3, 7, 1, 5, "orange_carpet").torch(5, 3, 1, S).torch(4, 8, 1, S).torch(5, 3, 9, S).torch(7, 3, 9, S);
      o.s("garden").put(1, 0, 9, "flower_pot").put(10, 0, 9, "flower_pot");
    }},
  {id: "toadstool-house", type: "house", style: "fantasy", biome: "forest",
    n: "Toadstool House ¦ Casa Cogumelo ¦ Casa Seta",
    d: "A giant red mushroom you can live in, with round rooms and a ladder to the cap. ¦ Um cogumelo vermelho gigante para morar, com quarto redondo e escada até o chapéu. ¦ Una seta roja gigante para vivir, con cuartos redondos y escalera al sombrero.",
    make(o) {
      o.s("floor").disc(7, 0, 7, 4, "mushroom_stem").disc(7, 0, 7, 3, "oak_planks"); o.s("walls").tube(7, 7, 4, 1, 5, "mushroom_stem"); o.s("upperfloor").disc(7, 6, 7, 5, "spruce_planks").put(7, 6, 4, null);
      o.s("roof"); [[7, 6.4], [8, 6.8], [9, 6.4], [10, 5.4], [11, 4]].forEach(([y, r], i, a) => { const up = a[i + 1]; o.disc(7, y, 7, r, (x, yy, z) => chance(x >> 1, yy >> 1, z >> 1, 5) > .8 ? "white_wool" : "red_mushroom_block", true); if (up && up[1] < r - .9) o.disc(7, y, 7, r, (x, yy, z) => Math.hypot(x - 7, z - 7) > up[1] - .6 ? o.at(x, yy, z) || "red_mushroom_block" : o.at(x, yy, z)); });
      o.disc(7, 12, 7, 3, (x, y, z) => (x + z) % 4 ? "red_mushroom_block" : "white_wool").disc(7, 11, 7, 2.4, null); o.disc(7, 6, 7, 6.4, "red_mushroom_block", true);
      o.s("windows").win(3, 3, 7, "glass").win(11, 3, 7, "glass").win(7, 3, 3, "mushroom_stem").win(7, 9, 13, "glass").win(1, 9, 7, "glass").win(13, 9, 7, "glass").win(7, 8, 14, "glass");
      o.s("door").door(7, 1, 11, N).put(7, 0, 12, SL("oak")).put(6, 0, 12, SL("oak")).put(8, 0, 12, SL("oak")); o.s("stairs").fill(7, 1, 4, 7, 6, 4, "ladder[facing=south]");
      o.s("furniture").bed(4, 7, 6, W).put(10, 7, 6, "chest[facing=west]").put(10, 7, 7, "bookshelf").put(10, 7, 8, "bookshelf").fill(6, 7, 6, 8, 7, 8, "white_carpet").put(5, 1, 5, "crafting_table").put(9, 1, 5, "furnace[facing=south]").put(7, 11, 7, "glowstone").torch(4, 3, 8, E).torch(10, 3, 8, W).torch(6, 3, 12, S).torch(8, 3, 12, S);
      o.s("garden"); for (const [x, z, h] of [[1, 12, 2], [13, 11, 1], [2, 2, 2]]) { o.fill(x, 0, z, x, h - 1, z, "mushroom_stem"); for (const [a, c] of [[0, 0], [1, 0], [-1, 0], [0, 1], [0, -1]]) o.put(x + a, h, z + c, "red_mushroom_block"); } o.put(3, 0, 13, "poppy").put(11, 0, 13, "dandelion");
    }},
  {id: "canopy-treehouse", type: "house", style: "natural", biome: "forest",
    n: "Canopy Treehouse ¦ Casa na Árvore ¦ Casa del Árbol",
    d: "A cabin wrapped around a giant tree, high above any creeper. ¦ Uma cabana em volta de uma árvore gigante, bem longe dos creepers. ¦ Una cabaña alrededor de un árbol gigante, lejos de los creepers.",
    make(o) {
      o.s("trunk").fill(6, 0, 6, 7, 15, 7, LG("jungle")); for (const [x, z, h] of [[5, 6, 2], [8, 7, 3], [6, 5, 1], [7, 8, 2]]) o.fill(x, 0, z, x, h, z, LG("jungle"));
      o.s("platform").disc(6.5, 8, 6.5, 6, "jungle_planks", false, true); for (const [x, z, a] of [[2, 6, "x"], [3, 6, "x"], [4, 6, "x"], [5, 6, "x"], [8, 7, "x"], [9, 7, "x"], [10, 7, "x"], [11, 7, "x"], [7, 2, "z"], [7, 3, "z"], [7, 4, "z"], [7, 5, "z"], [6, 8, "z"], [6, 9, "z"], [6, 10, "z"], [6, 11, "z"]]) o.put(x, 7, z, LG("jungle", a)); o.put(6, 8, 5, null);
      o.s("walls").posts(3, 2, 10, 5, 9, 11, LG("oak")).box(3, 9, 2, 10, 11, 5, "oak_planks", true); o.put(6, 9, 5, null).put(6, 10, 5, null);
      o.s("roof").gable(3, 2, 10, 5, 12, "dark_oak", "oak_planks");
      o.s("windows").win(4, 10, 5).win(9, 10, 5).win(3, 10, 3).win(3, 10, 4).win(10, 10, 3).win(10, 10, 4).win(5, 10, 2).win(8, 10, 2);
      o.s("door").door(8, 9, 5, N); o.s("railing").disc(6.5, 9, 6.5, 6, (x, y, z) => z > 5 ? "oak_fence" : null, true, true);
      o.s("stairs"); for (let y = 0; y <= 8; y++) o.put(6, y, 5, "ladder[facing=north]"); o.put(6, 0, 5, "ladder[facing=north]").put(6, 1, 5, "ladder[facing=north]");
      o.s("furniture").bed(9, 9, 3, N).put(4, 9, 3, "chest[facing=east]").put(4, 9, 4, "crafting_table").torch(7, 11, 3, S).torch(7, 10, 8, S).torch(8, 10, 6, E); [...o.m.values()].filter(q => q.y === 9 && q.b === "oak_fence" && q.z % 4 === 0).forEach(q => o.torch(q.x, 10, q.z)); o;
      o.s("leaves").ball(6.5, 17, 6.5, 5.2, bush("jungle"), false, true).ball(2.5, 15, 8.5, 2.6, bush("jungle"), false, true).ball(10.5, 15, 8.5, 2.6, bush("jungle"), false, true);
    }},
  {id: "tea-house", type: "house", style: "japanese", biome: "plains",
    n: "Garden Tea House ¦ Casa de Chá ¦ Casa de Té",
    d: "Raised floor, paper-white walls and a wide curved roof beside a koi pond. ¦ Piso elevado, paredes claras e um telhado largo ao lado de um laguinho. ¦ Piso elevado, paredes claras y un techo amplio junto a un estanque.",
    make(o) {
      o.s("foundation"); for (const x of [0, 4, 8, 12]) for (const z of [0, 4, 8]) o.put(x, 0, z, "stone"); o.s("floor").fill(0, 1, 0, 12, 1, 8, "spruce_planks");
      o.s("frame").posts(2, 2, 10, 6, 2, 4, LG("dark_oak")).fill(6, 2, 2, 6, 4, 2, LG("dark_oak")); for (const x of [4, 8]) o.fill(x, 2, 6, x, 4, 6, LG("dark_oak")); o.posts(0, 0, 12, 8, 2, 4, "dark_oak_fence");
      o.s("walls").box(2, 2, 2, 10, 4, 6, "white_wool", true).fill(5, 2, 6, 7, 3, 6, null).fill(5, 4, 6, 7, 4, 6, "dark_oak_planks");
      o.s("windows").win(3, 3, 6).win(9, 3, 6).win(2, 3, 4).win(10, 3, 4).win(4, 3, 2).win(8, 3, 2);
      o.s("roof").box(-1, 5, -1, 13, 5, 9, SL("dark_oak", false)); for (const [x, z] of [[-1, -1], [13, -1], [-1, 9], [13, 9]]) o.put(x, 5, z, SL("dark_oak", true)); o.hip(1, 1, 11, 7, 6, "dark_oak", 3).box(3, 8, 3, 9, 8, 5, "dark_oak_planks").hip(3, 3, 9, 5, 9, "dark_oak", 3); o.box(0, 5, 0, 12, 5, 8, ST("dark_oak", E)); for (let x = 0; x <= 12; x++) { o.put(x, 5, 0, ST("dark_oak", S)); o.put(x, 5, 8, ST("dark_oak", N)); } for (let z = 1; z < 8; z++) o.put(12, 5, z, ST("dark_oak", W));
      o.s("steps").fill(5, 0, 9, 7, 0, 9, ST("stone_brick", N)).fill(5, 1, 8, 7, 1, 8, "spruce_planks");
      o.s("railing").fill(1, 2, 8, 4, 2, 8, "dark_oak_fence").fill(8, 2, 8, 11, 2, 8, "dark_oak_fence").fill(0, 2, 1, 0, 2, 7, "dark_oak_fence").fill(12, 2, 1, 12, 2, 7, "dark_oak_fence");
      o.s("furniture").fill(5, 2, 4, 7, 2, 4, SL("spruce", true)).fill(4, 2, 3, 8, 2, 3, "red_carpet").fill(4, 2, 5, 8, 2, 5, "red_carpet").put(3, 2, 3, "flower_pot").put(9, 2, 3, "chest[facing=west]").put(3, 4, 7, "wall_torch[facing=south]").put(9, 4, 7, "wall_torch[facing=south]");
      o.s("garden").fill(14, 0, 2, 18, 0, 8, "sand").fill(15, 0, 3, 17, 0, 7, "water").put(14, 1, 4, OLDC).put(18, 1, 7, "mossy_cobblestone").fill(16, 1, 2, 16, 1, 2, "dark_oak_slab[type=bottom]"); o.s("trees").tree(17, 0, 3, "birch", 2.1);
    }},
  {id: "hillside-burrow", type: "house", style: "fantasy", biome: "plains",
    n: "Hillside Burrow ¦ Toca na Colina ¦ Madriguera en la Colina",
    d: "A cosy home under a grassy hill, with a round front and a tiny chimney. ¦ Um lar debaixo de uma colina gramada, com fachada redonda e uma chaminezinha. ¦ Un hogar bajo una colina con hierba, con fachada redonda y una chimenea pequeña.",
    make(o) {
      o.s("floor").fill(3, 0, 4, 11, 0, 10, "spruce_planks"); o.s("walls").box(2, 0, 3, 12, 4, 10, "oak_planks").fill(3, 0, 4, 11, 0, 9, "spruce_planks"); o.s("ceiling").fill(2, 5, 3, 12, 5, 10, "dark_oak_planks");
      o.s("hill"); for (let x = -1; x <= 15; x++) for (let z = -1; z <= 10; z++) { const h = Math.floor(9 * (1 - Math.abs((x - 7) / 9) ** 3 - Math.abs((z - 8) / 9.5) ** 3)); for (let y = 0; y <= h; y++) if (!(x > 2 && x < 12 && z > 3 && z < 10 && y > 0 && y < 5)) o.put(x, y, z, y === h ? "grass_block" : "dirt", true); }
      o.s("front"); for (let x = 2; x <= 12; x++) for (let y = 0; y <= 5; y++) { const r = Math.hypot(x - 7, (y - 2) * 1.15); o.put(x, y, 11, r <= 2.4 ? "spruce_planks" : r <= 3.4 ? "stone_bricks" : r <= 5.6 ? mix({cobblestone: 3, mossy_cobblestone: 2}) : null); } o.fill(2, 0, 10, 12, 4, 10, "oak_planks");
      o.s("door").fill(7, 1, 10, 7, 2, 10, null).door(7, 1, 11, N, "dark_oak").fill(6, 0, 12, 8, 0, 12, ST("cobblestone", N)); o.s("windows").win(4, 3, 11, "glass").win(10, 3, 11, "glass").win(4, 3, 10, "glass").win(10, 3, 10, "glass");
      o.s("chimney").fill(10, 5, 5, 10, 11, 5, "bricks").put(10, 12, 5, "flower_pot");
      o.s("furniture").put(10, 1, 4, "furnace[facing=south]").put(9, 1, 4, "crafting_table").put(11, 1, 4, "chest[facing=south]").bed(3, 1, 6, N).put(4, 1, 4, "bookshelf").put(5, 1, 4, "bookshelf").put(4, 2, 4, "bookshelf").fill(6, 1, 6, 8, 1, 8, "green_carpet").torch(7, 3, 4, S).torch(3, 3, 8, E).torch(11, 3, 8, W).torch(5, 3, 12, S).torch(9, 3, 12, S);
      o.s("garden").put(3, 0, 12, bush("oak")).put(11, 0, 12, bush("oak")).put(4, 0, 12, "poppy").put(10, 0, 12, "dandelion").put(5, 9, 7, "poppy", true).put(8, 9, 8, "dandelion", true); for (let z = 13; z <= 14; z++) o.fill(6, 0, z, 8, 0, z, SL("cobblestone"));
    }},
  {id: "stilt-lake-house", type: "house", style: "rustic", biome: "water", ground: "water",
    n: "Stilt Lake House ¦ Palafita do Lago ¦ Palafito del Lago",
    d: "A fishing house on stilts with its own pier and a little rowing boat. ¦ Uma casa de pescador sobre palafitas, com píer e um barquinho. ¦ Una casa de pescador sobre pilotes, con muelle y una barquita.",
    make(o) {
      o.s("stilts"); for (const x of [0, 4, 8]) for (const z of [0, 4, 8]) o.fill(x, 0, z, x, 2, z, LG("oak")); for (const z of [11, 14]) for (const x of [3, 5]) o.fill(x, 0, z, x, 3, z, LG("oak"));
      o.s("floor").fill(-1, 3, -1, 9, 3, 9, "spruce_planks"); o.s("pier").fill(3, 3, 10, 5, 3, 14, SL("spruce", true)).fill(4, 0, 14, 4, 3, 14, LG("oak")).fill(4, 0, 15, 4, 3, 15, "ladder[facing=south]"); for (const z of [11, 14]) for (const x of [3, 5]) o.put(x, 3, z, LG("oak"));
      o.s("frame").posts(1, 1, 7, 7, 4, 6, LG("oak")); o.s("walls").box(1, 4, 1, 7, 6, 7, "spruce_planks", true); o.s("roof").gable(1, 1, 7, 7, 7, "cobblestone", "spruce_planks", "z");
      o.s("windows"); for (const z of [3, 4, 5]) o.win(1, 5, z).win(7, 5, z); o.win(2, 5, 7).win(6, 5, 7).win(4, 8, 7).win(4, 5, 1); o.s("door").door(4, 4, 7, N, "spruce");
      o.s("railing").box(-1, 4, -1, 9, 4, 9, "oak_fence"); o.fill(3, 4, 9, 5, 4, 9, null); for (const z of [11, 14]) for (const x of [3, 5]) o.put(x, 4, z, "oak_fence").put(x, 5, z, "torch");
      o.s("furniture").bed(2, 4, 3, N).put(6, 4, 2, "chest[facing=west]").put(6, 4, 3, "crafting_table").put(6, 4, 4, "furnace[facing=west]").torch(4, 6, 2, S).torch(3, 6, 8, S).torch(5, 6, 8, S);
      o.s("boat").fill(8, 0, 12, 8, 0, 14, SL("oak")).put(8, 0, 11, ST("oak", N)).put(8, 0, 15, ST("oak", S)).fill(7, 0, 12, 7, 0, 14, ST("oak", W)).fill(9, 0, 12, 9, 0, 14, ST("oak", E));
    }},
  {id: "sunny-farmhouse", type: "house", style: "rustic", biome: "plains",
    n: "Sunny Farmhouse ¦ Casa de Fazenda ¦ Casa de Campo",
    d: "A wide house with a front porch, a side wing and room for the whole family. ¦ Uma casa ampla, com varanda na frente, uma ala lateral e espaço para a família toda. ¦ Una casa amplia, con porche, un ala lateral y sitio para toda la familia.",
    make(o) {
      o.s("foundation").box(0, 0, 0, 12, 0, 7, "bricks").box(12, 0, 2, 17, 0, 7, "bricks"); o.s("floor").fill(1, 0, 1, 11, 0, 6, "spruce_planks").fill(12, 0, 3, 16, 0, 6, "spruce_planks"); o.s("porch").fill(0, 0, 8, 12, 0, 9, "oak_planks");
      o.s("frame").posts(0, 0, 12, 7, 1, 4, LG("oak")).posts(12, 2, 17, 7, 1, 3, LG("oak")); o.s("walls").box(0, 1, 0, 12, 4, 7, "birch_planks", true).box(12, 1, 2, 17, 3, 7, "birch_planks", true).fill(12, 1, 4, 12, 2, 5, null);
      o.s("roof").gable(12, 2, 17, 7, 4, "brick", "birch_planks", "x").gable(0, 0, 12, 7, 5, "brick", "birch_planks", "x"); for (let y = 4; y < 8; y++) o.fill(13, y, 3, 16, y, 6, (x, yy, z) => /_stairs/.test(o.at(x, yy, z) || "") ? o.at(x, yy, z) : null);
      o.s("porchroof"); for (const x of [0, 4, 8, 12]) o.fill(x, 1, 9, x, 3, 9, "oak_fence"); o.fill(-1, 4, 9, 13, 4, 9, SL("brick")).fill(-1, 4, 10, 13, 4, 10, SL("brick"));
      o.s("railing").fill(1, 1, 9, 3, 1, 9, "oak_fence").fill(9, 1, 9, 11, 1, 9, "oak_fence"); o.s("windows"); for (const x of [2, 3, 9, 10]) o.win(x, 2, 7).win(x, 3, 7); for (const x of [2, 5, 8]) o.win(x, 3, 0); o.win(0, 3, 3).win(0, 3, 4).win(14, 2, 7).win(15, 2, 7).win(17, 2, 4).win(17, 2, 5).win(14, 2, 2);
      o.s("door").door(6, 1, 7, N).fill(5, 0, 10, 7, 0, 10, ST("brick", N)); o.s("chimney").fill(-1, 0, 3, -1, 9, 4, "bricks");
      o.s("furniture").fill(1, 1, 3, 1, 1, 4, "furnace[facing=east]").put(1, 1, 1, "crafting_table").put(2, 1, 1, "chest[facing=south]").fill(5, 1, 3, 7, 1, 4, "red_carpet").put(10, 1, 1, "bookshelf").put(11, 1, 1, "bookshelf").put(11, 2, 1, "bookshelf").bed(15, 1, 5, E).bed(15, 1, 4, E).put(16, 1, 3, "chest[facing=west]").torch(6, 3, 1, S).torch(14, 3, 3, S).torch(5, 3, 8, S).torch(7, 3, 8, S);
      o.s("garden").fill(14, 0, 8, 16, 0, 8, bush("oak")).put(13, 0, 8, "poppy").put(17, 0, 8, "dandelion");
    }},

  /* ---------- castles ---------- */
  {id: "four-tower-keep", type: "castle", style: "medieval", biome: "plains",
    n: "Four Tower Keep ¦ Castelo das Quatro Torres ¦ Castillo de las Cuatro Torres",
    d: "A small castle with four corner towers, walls you can walk on and a courtyard. ¦ Um castelo pequeno com quatro torres, muralha para andar em cima e um pátio. ¦ Un castillo pequeño con cuatro torres, muralla transitable y un patio.",
    make(o) {
      const T = [[2, 2], [18, 2], [2, 18], [18, 18]];
      o.s("foundation").fill(2, 0, 2, 18, 0, 18, mix({gravel: 2, stone: 1, cobblestone: 2})); T.forEach(([x, z]) => o.disc(x, 0, z, 2.2, "stone_bricks"));
      o.s("walls").box(2, 1, 2, 18, 5, 18, OLD); for (let i = 3; i < 18; i++) { o.put(i, 5, 3, SL("stone_brick", true)); o.put(i, 5, 17, SL("stone_brick", true)); if (i > 3 && i < 17) { o.put(3, 5, i, SL("stone_brick", true)); o.put(17, 5, i, SL("stone_brick", true)); } }
      o.s("towers"); T.forEach(([x, z]) => { o.tube(x, z, 2.2, 1, 8, OLD); o.disc(x, 5, z, 1.4, "spruce_planks"); for (let y = 1; y < 5; y++) o.disc(x, y, z, 1.4, null); for (let y = 6; y <= 8; y++) o.disc(x, y, z, 1.4, null); o.disc(x, 9, z, 2.2, "stone_bricks"); });
      o.s("gate").fill(8, 1, 18, 12, 6, 18, "stone_bricks").fill(9, 1, 18, 11, 3, 18, null).put(9, 4, 18, ST("stone_brick", W, true)).put(11, 4, 18, ST("stone_brick", E, true)).put(10, 4, 18, SL("stone_brick", true)).fill(9, 3, 18, 11, 3, 18, "iron_bars").fill(9, 0, 19, 11, 0, 21, "spruce_planks");
      o.s("battlements"); for (let i = 5; i <= 15; i += 2) { o.put(i, 6, 2, "stone_bricks"); o.put(2, 6, i, "stone_bricks"); o.put(18, 6, i, "stone_bricks"); if (i < 8 || i > 12) o.put(i, 6, 18, "stone_bricks"); else o.put(i, 7, 18, "stone_bricks"); } T.forEach(([x, z]) => o.disc(x, 10, z, 2.2, (a, y, c) => (a + c) % 2 ? null : "stone_bricks", true));
      o.s("doors"); for (const [x, z, f] of [[4, 2, W], [16, 2, E], [4, 18, W], [16, 18, E]]) { const a = x === 4 ? 4 : 16, c = z === 2 ? 3 : 17; o.put(a, 1, c, null).put(a, 2, c, null); o.put(a, 6, c, null).put(a, 7, c, null); }
      o.s("stairs"); T.forEach(([x, z]) => { const s = z === 2 ? 1 : -1, f = z === 2 ? S : N; for (let y = 1; y <= 9; y++) o.put(x, y, z - s, `ladder[facing=${f}]`); });
      o.s("flags"); T.forEach(([x, z]) => { o.fill(x, 10, z, x, 13, z, "oak_fence"); o.put(x + 1, 13, z, "red_wool").put(x + 2, 13, z, "red_wool").put(x + 1, 12, z, "red_wool"); });
      o.s("courtyard").fill(9, 1, 9, 11, 1, 11, "stone_bricks").fill(10, 1, 10, 10, 1, 10, "water").posts(9, 9, 11, 11, 2, 2, "cobblestone_wall").put(4, 1, 10, "crafting_table").put(4, 1, 11, "furnace[facing=east]").put(16, 1, 10, "chest[facing=west]").put(16, 1, 9, "hay_block").put(16, 1, 12, "hay_block").put(16, 2, 12, "hay_block");
      o.s("lights"); for (const i of [6, 14]) o.torch(i, 3, 3, S).torch(3, 3, i, E).torch(17, 3, i, W).torch(i, 3, 19, S); o.torch(8, 3, 19, S).torch(12, 3, 19, S);
    }},
  {id: "drawbridge-gatehouse", type: "castle", style: "medieval", biome: "plains",
    n: "Drawbridge Gatehouse ¦ Portão com Ponte ¦ Puerta con Puente",
    d: "The grand entrance your village wall is missing: two towers, a portcullis and a moat bridge. ¦ A entrada que falta na muralha da sua vila: duas torres, grade de ferro e ponte sobre o fosso. ¦ La entrada que le falta a la muralla de tu aldea: dos torres, rastrillo y puente sobre el foso.",
    make(o) {
      o.s("moat").box(-2, 0, 6, 16, 0, 10, OLDC).fill(-1, 0, 7, 15, 0, 9, "water"); o.s("foundation").fill(0, 0, 0, 14, 0, 6, "stone_bricks");
      o.s("towers"); for (const x of [0, 10]) { o.box(x, 1, 1, x + 4, 9, 5, OLD).fill(x + 1, 5, 2, x + 3, 5, 4, "spruce_planks").fill(x - 1, 10, 0, x + 5, 10, 6, "stone_bricks"); for (let i = -1; i <= 5; i++) { o.put(x + i, 9, 0, ST("stone_brick", S, true)); o.put(x + i, 9, 6, ST("stone_brick", N, true)); } for (let i = 1; i <= 5; i++) { o.put(x - 1, 9, i, ST("stone_brick", E, true)); o.put(x + 5, 9, i, ST("stone_brick", W, true)); } }
      o.s("arch").fill(5, 1, 2, 5, 5, 4, "stone_bricks").fill(9, 1, 2, 9, 5, 4, "stone_bricks").fill(5, 6, 2, 9, 7, 4, OLD).put(6, 5, 4, ST("stone_brick", W, true)).put(8, 5, 4, ST("stone_brick", E, true)).put(6, 5, 2, ST("stone_brick", W, true)).put(8, 5, 2, ST("stone_brick", E, true)).put(6, 5, 3, ST("stone_brick", W, true)).put(8, 5, 3, ST("stone_brick", E, true)).put(7, 5, 3, "stone_bricks").put(7, 5, 2, SL("stone_brick", true)).put(7, 5, 4, SL("stone_brick", true));
      o.s("gate").fill(6, 4, 3, 8, 4, 3, "iron_bars").fill(6, 3, 3, 8, 3, 3, "iron_bars");
      o.s("battlements"); for (const x of [0, 10]) o.box(x - 1, 11, 0, x + 5, 11, 6, (a, y, c) => (a + c) % 2 ? "stone_bricks" : null); for (const x of [5, 7, 9]) o.put(x, 8, 4, "stone_bricks").put(x, 8, 2, "stone_bricks");
      o.s("bridge").fill(6, 0, 7, 8, 0, 10, "dark_oak_planks"); for (const x of [5, 9]) { o.fill(x, 1, 7, x, 1, 10, "dark_oak_fence"); o.put(x, 0, 7, "stone_bricks").put(x, 0, 8, "stone_bricks").put(x, 0, 9, "stone_bricks").put(x, 0, 10, "stone_bricks").put(x, 2, 10, "torch"); }
      o.s("windows"); for (const x of [2, 12]) { o.win(x, 3, 5, "iron_bars").win(x, 7, 5, "iron_bars").win(x, 7, 1, "iron_bars"); } o.s("door").fill(4, 1, 2, 5, 2, 2, null).fill(9, 1, 2, 10, 2, 2, null).door(4, 1, 2, W, "dark_oak").door(10, 1, 2, E, "dark_oak");
      o.s("stairs"); for (const x of [1, 13]) for (let y = 1; y <= 10; y++) o.put(x, y, 3, `ladder[facing=${x === 1 ? E : W}]`);
      o.s("flags"); for (const x of [2, 12]) { o.fill(x, 11, 3, x, 15, 3, "dark_oak_fence"); o.fill(x + 1, 14, 3, x + 2, 15, 3, "blue_wool").put(x + 2, 14, 3, null); o.fill(x, 4, 6, x, 6, 6, "blue_wool"); } o.s("lights").torch(5, 4, 5, S).torch(9, 4, 5, S).torch(2, 4, 2, S).torch(12, 4, 2, S).torch(2, 8, 2, S).torch(12, 8, 2, S);
    }},

  /* ---------- towers ---------- */
  {id: "border-watchtower", type: "tower", style: "medieval", biome: "plains",
    n: "Border Watchtower ¦ Torre de Vigia ¦ Torre Vigía",
    d: "See monsters coming from far away. Stone base, wooden lookout, bell-shaped roof. ¦ Veja os monstros de longe. Base de pedra, mirante de madeira e telhado pontudo. ¦ Ve a los monstruos desde lejos. Base de piedra, mirador de madera y techo en punta.",
    make(o) {
      o.s("foundation").fill(0, 0, 0, 6, 0, 6, "cobblestone"); o.s("walls").posts(1, 1, 5, 5, 1, 9, LG("spruce")).box(1, 1, 1, 5, 9, 5, (x, y, z) => y < 5 ? OLDC(x, y, z) : y === 5 ? "stone_bricks" : "spruce_planks", true);
      o.s("buttresses"); for (const x of [0, 6]) for (const z of [0, 6]) o.put(x, 1, z, "cobblestone").put(x, 2, z, "cobblestone_wall"); for (const i of [2, 4]) o.put(i, 1, 0, ST("cobblestone", S)).put(0, 1, i, ST("cobblestone", E)).put(6, 1, i, ST("cobblestone", W)).put(i, 1, 6, ST("cobblestone", N));
      o.s("platform").fill(-1, 10, -1, 7, 10, 7, "spruce_planks").put(2, 10, 2, null); for (const i of [1, 3, 5]) o.put(i, 9, 0, ST("spruce", S, true)).put(i, 9, 6, ST("spruce", N, true)).put(0, 9, i, ST("spruce", E, true)).put(6, 9, i, ST("spruce", W, true));
      o.s("railing").box(-1, 11, -1, 7, 11, 7, "spruce_fence").posts(-1, -1, 7, 7, 11, 13, LG("spruce")); o.s("roof").hip(-1, -1, 7, 7, 14, "dark_oak", 99, "dark_oak_planks").put(3, 19, 3, "dark_oak_fence");
      o.s("door").door(3, 1, 5, N, "spruce"); o.s("windows").win(3, 4, 1).win(3, 7, 5).win(1, 7, 3).win(5, 7, 3).win(3, 7, 1); o.s("stairs"); for (let y = 1; y <= 10; y++) o.put(2, y, 2, "ladder[facing=south]");
      o.s("lights").torch(3, 3, 6, S).torch(4, 3, 2, S).torch(4, 7, 2, S).put(0, 11, 0, "torch").put(6, 11, 6, "torch").put(4, 1, 2, "chest[facing=south]");
    }},
  {id: "wizard-spire", type: "tower", style: "fantasy", biome: "forest",
    n: "Wizard Spire ¦ Torre do Mago ¦ Torre del Mago",
    d: "A crooked round tower with a purple hat, a library and a glowing top. ¦ Uma torre redonda com chapéu roxo, biblioteca e topo que brilha. ¦ Una torre redonda con sombrero morado, biblioteca y una punta que brilla.",
    make(o) {
      o.s("foundation").disc(6, 0, 6, 4.2, "stone_bricks"); o.s("walls").tube(6, 6, 3.2, 1, 11, OLD); for (const y of [4, 8]) o.disc(6, y, 6, 2.4, "dark_oak_planks"); o.s("ring").disc(6, 1, 6, 4.2, "mossy_cobblestone", true);
      o.put(6, 1, 10, null).put(5, 1, 10, "mossy_cobblestone"); o.s("balcony").disc(6, 12, 6, 5.2, "dark_oak_planks"); for (let a = 0; a < 4; a++) { const f = [N, E, S, W][a], [dx, dz] = [[0, -1], [1, 0], [0, 1], [-1, 0]][a]; o.put(6 + dx * 4, 11, 6 + dz * 4, ST("dark_oak", [S, W, N, E][a], true)); }
      o.s("railing").disc(6, 13, 6, 5.2, "dark_oak_fence", true); o.s("upperroom").tube(6, 6, 3.2, 13, 16, "stone_bricks");
      o.s("roof"); [[17, 4.4], [18, 3.8], [19, 3.2], [20, 2.8], [21, 2.2], [22, 2], [23, 1.4], [24, 1], [25, 1]].forEach(([y, r], i) => o.disc(6 + (i > 6 ? 1 : 0), y, 6, r, i === 0 ? "purple_wool" : (x, yy, z) => chance(x, yy, z, 3) > .93 ? "yellow_wool" : "purple_wool", i < 5)); o.put(7, 26, 6, "purple_wool").put(8, 26, 6, "purple_wool").put(8, 27, 6, "glowstone"); o.disc(6, 17, 6, 2.4, "dark_oak_planks");
      o.s("windows"); for (const [y, l] of [[2, [[3, 6], [9, 6]]], [6, [[6, 3], [6, 9], [3, 6], [9, 6]]], [10, [[6, 9], [3, 6], [9, 6]]], [14, [[3, 6], [9, 6], [6, 3]]], [15, [[3, 6], [9, 6], [6, 3]]]]) l.forEach(([x, z]) => o.win(x, y, z, "glass_pane"));
      o.s("door").fill(6, 1, 9, 6, 2, 9, null).door(6, 1, 9, N, "dark_oak").put(6, 0, 11, SL("stone_brick")).fill(6, 13, 9, 6, 14, 9, null).door(6, 13, 9, S, "dark_oak");
      o.s("stairs"); for (let y = 1; y <= 12; y++) o.put(5, y, 4, "ladder[facing=south]");
      o.s("furniture"); for (const [x, z] of [[4, 5], [4, 7], [8, 5], [8, 7]]) o.fill(x, 5, z, x, 6, z, "bookshelf"); o.put(7, 5, 4, "chest[facing=south]").put(7, 1, 4, "crafting_table").put(8, 1, 5, "furnace[facing=west]").bed(8, 9, 7, N).put(6, 13, 6, "obsidian").put(6, 14, 6, "diamond_block").put(4, 13, 5, "flower_pot").put(6, 4, 6, "glowstone").put(6, 8, 6, "glowstone").torch(5, 3, 10, S).torch(7, 3, 10, S);
      o.s("vines"); for (const [x, z, f, a, b] of [[2, 6, "east", 4, 8], [10, 6, "west", 3, 5], [6, 2, "south", 5, 9]]) for (let y = a; y <= b; y++) o.put(x, y, z, `vine[facing=${{east: W, west: E, south: N}[f]},${f}=true]`, true);
    }},
  {id: "striped-lighthouse", type: "tower", style: "rustic", biome: "water", ground: "sand",
    n: "Striped Lighthouse ¦ Farol Listrado ¦ Faro a Rayas",
    d: "Find your way home at sea: a red and white tower with a lantern room on top. ¦ Ache o caminho de casa no mar: torre vermelha e branca com uma sala de luz no topo. ¦ Encuentra el camino a casa en el mar: torre roja y blanca con una sala de luz arriba.",
    make(o) {
      o.s("rocks").disc(7, 0, 7, 6, mix({stone: 3, cobblestone: 2, andesite: 2})).disc(7, 1, 7, 5, mix({stone: 3, cobblestone: 2, andesite: 2})); o.s("walls"); for (let y = 2; y <= 17; y++) { const r = y < 7 ? 3.6 : y < 13 ? 3.2 : 2.4; o.disc(7, y, 7, r, Math.floor((y - 2) / 4) % 2 ? "red_wool" : "white_wool", true); }
      o.s("floor").disc(7, 1, 7, 2.6, "spruce_planks"); for (const y of [7, 13]) o.disc(7, y, 7, 2, "spruce_planks"); o.s("balcony").disc(7, 18, 7, 4, "stone_bricks"); o.s("railing").disc(7, 19, 7, 4, "iron_bars", true);
      o.s("lightroom").tube(7, 7, 2, 19, 21, "glass").put(7, 19, 7, "iron_block").put(7, 20, 7, "glowstone").put(7, 21, 7, "glowstone").put(6, 20, 7, "glowstone").put(8, 20, 7, "glowstone").put(7, 20, 6, "glowstone").put(7, 20, 8, "glowstone"); o.s("roof").disc(7, 22, 7, 3, "red_wool").disc(7, 23, 7, 2, "red_wool").disc(7, 24, 7, 1, "red_wool").put(7, 25, 7, "iron_bars");
      o.s("door").fill(7, 2, 10, 7, 3, 11, null); o.put(7, 2, 11, null); o.door(7, 2, 10, N, "oak").fill(6, 1, 12, 8, 1, 12, "stone_bricks").fill(6, 0, 13, 8, 0, 13, "stone_bricks").fill(6, 1, 13, 8, 1, 13, ST("stone_brick", N)).fill(6, 0, 14, 8, 0, 14, ST("stone_brick", N));
      if (!o.at(6, 2, 10)) o.put(6, 2, 10, "white_wool"); o.s("windows").win(7, 6, 10, "glass").win(7, 10, 10, "glass").win(7, 15, 9, "glass").win(4, 9, 7, "glass").win(10, 9, 7, "glass"); o.s("stairs"); for (let y = 2; y <= 18; y++) { const z = y < 7 ? 4 : y < 13 ? 5 : 6; if (o.at(7, y, z - 1) || true) o.put(7, y, 5, "ladder[facing=south]").put(7, y, 4, y < 13 ? Math.floor((y - 2) / 4) % 2 ? "red_wool" : "white_wool" : o.at(7, y, 4) || "white_wool"); }
      o.s("furniture").put(5, 2, 7, "chest[facing=east]").put(5, 2, 8, "crafting_table").bed(8, 8, 7, N).torch(6, 4, 11, S).torch(8, 4, 11, S);
    }},
  {id: "harvest-windmill", type: "tower", style: "rustic", biome: "plains",
    n: "Harvest Windmill ¦ Moinho da Colheita ¦ Molino de la Cosecha",
    d: "Four big sails, a round stone base and hay stored inside. ¦ Quatro pás grandes, base redonda de pedra e feno guardado dentro. ¦ Cuatro aspas grandes, base redonda de piedra y heno guardado dentro.",
    make(o) {
      o.s("foundation").disc(7, 0, 5, 4.4, "cobblestone"); o.s("walls"); for (let y = 1; y <= 12; y++) o.disc(7, y, 5, y < 4 ? 4.2 : y < 9 ? 3.4 : 3, y < 4 ? OLDC : y === 8 ? "dark_oak_planks" : "white_wool", true);
      o.s("upperfloor").disc(7, 4, 5, 3, "spruce_planks").disc(7, 9, 5, 2.4, "spruce_planks"); o.s("roof").disc(7, 13, 5, 4, "dark_oak_planks").disc(7, 14, 5, 3, "dark_oak_planks").disc(7, 15, 5, 2, "dark_oak_planks").disc(7, 16, 5, 1, "dark_oak_planks").put(7, 17, 5, "dark_oak_fence");
      o.s("door").fill(7, 1, 8, 7, 2, 10, null).door(7, 1, 9, N, "spruce").fill(6, 0, 10, 8, 0, 10, ST("cobblestone", N)); o.s("windows").win(4, 6, 5).win(10, 6, 5).win(7, 6, 8).win(7, 6, 2);
      o.s("sails").put(7, 10, 8, LG("dark_oak", "z")).put(7, 10, 9, LG("dark_oak", "z")).put(7, 10, 10, LG("dark_oak", "z")); for (let i = 1; i <= 7; i++) { o.put(7 + i, 10, 10, "dark_oak_fence").put(7 - i, 10, 10, "dark_oak_fence").put(7, 10 + i, 10, "dark_oak_fence"); if (i < 8) o.put(7, 10 - i, 10, "dark_oak_fence"); if (i > 1) o.put(7 + i, 11, 10, "white_wool").put(7 - i, 9, 10, "white_wool").put(6, 10 + i, 10, "white_wool").put(8, 10 - i, 10, "white_wool"); }
      o.s("stairs"); for (let y = 1; y <= 9; y++) o.put(5, y, 4, null); for (let y = 1; y <= 9; y++) { if (!o.at(5, y, 3)) o.put(5, y, 3, "spruce_planks"); o.put(5, y, 4, "ladder[facing=south]"); }
      o.s("furniture").put(9, 1, 4, "hay_block").put(9, 1, 5, "hay_block").put(9, 2, 4, "hay_block").put(8, 1, 3, "chest[facing=south]").put(9, 5, 5, "crafting_table").torch(6, 3, 10, S, true).put(6, 3, 10, null).torch(7, 3, 2, S);
      o.s("garden"); for (let x = 12; x <= 15; x++) for (let z = 3; z <= 8; z++) o.put(x, 0, z, "farmland[moisture=7]").put(x, 1, z, "wheat[age=7]"); for (const z of [5, 6]) o.put(13, 0, z, "water").put(13, 1, z, null);
    }},

  /* ---------- farms ---------- */
  {id: "golden-field", type: "farm", style: "rustic", biome: "plains",
    n: "Golden Field ¦ Campo Dourado ¦ Campo Dorado",
    d: "Wheat and carrots with water in the right places, a fence and a friendly scarecrow. ¦ Trigo e cenoura com água no lugar certo, cerca e um espantalho simpático. ¦ Trigo y zanahorias con agua en su sitio, valla y un espantapájaros simpático.",
    make(o) {
      o.s("border").box(0, 0, 0, 14, 0, 10, LG("oak", "x")); for (let z = 1; z < 10; z++) o.put(0, 0, z, LG("oak", "z")).put(14, 0, z, LG("oak", "z")); o.s("water").fill(1, 0, 5, 13, 0, 5, "water"); o.s("soil").fill(1, 0, 1, 13, 0, 4, "farmland[moisture=7]").fill(1, 0, 6, 13, 0, 9, "farmland[moisture=7]").fill(7, 0, 1, 7, 0, 9, "oak_planks");
      o.s("crops"); for (let x = 1; x <= 13; x++) for (let z = 1; z <= 9; z++) if (x !== 7 && z !== 5) o.put(x, 1, z, x < 7 ? "wheat[age=7]" : "carrots[age=7]"); o.s("fence").box(0, 1, 0, 14, 1, 10, "oak_fence").put(7, 1, 10, "oak_fence_gate[facing=south]");
      o.s("scarecrow").put(10, 0, 3, "dirt").put(10, 1, 3, "oak_fence").put(10, 2, 3, "hay_block").put(9, 2, 3, "oak_fence").put(11, 2, 3, "oak_fence").put(10, 3, 3, "jack_o_lantern[facing=south]"); o.s("lights"); for (const [x, z] of [[0, 0], [14, 0], [0, 10], [14, 10], [6, 10], [8, 10]]) o.put(x, 2, z, "torch");
      o.s("storage").fill(15, 0, 3, 17, 0, 6, "cobblestone").put(16, 1, 4, "chest[facing=east]").put(16, 1, 5, "chest[facing=east]").put(16, 1, 3, "crafting_table").put(16, 1, 6, "hay_block").posts(15, 3, 17, 6, 1, 2, "oak_fence").fill(15, 3, 3, 17, 3, 6, SL("spruce"));
    }},
  {id: "red-barn", type: "farm", style: "rustic", biome: "plains",
    n: "Big Red Barn ¦ Celeiro Vermelho ¦ Granero Rojo",
    d: "Stalls for your animals below and a hay loft above. ¦ Baias para os animais embaixo e feno guardado em cima. ¦ Establos para tus animales abajo y heno guardado arriba.",
    make(o) {
      o.s("foundation").box(0, 0, 0, 10, 0, 12, "cobblestone"); o.s("floor").fill(1, 0, 1, 9, 0, 11, (x, y, z) => x > 3 && x < 7 ? "gravel" : "dirt");
      o.s("frame").posts(0, 0, 10, 12, 1, 5, LG("spruce")); for (const z of [4, 8]) o.fill(0, 1, z, 0, 5, z, LG("spruce")).fill(10, 1, z, 10, 5, z, LG("spruce")); o.s("walls").box(0, 1, 0, 10, 5, 12, "red_wool", true);
      o.s("roof").gable(0, 0, 10, 12, 6, "cobblestone", "red_wool", "z"); o.s("loft").fill(1, 5, 1, 9, 5, 6, "spruce_planks").put(2, 5, 1, null);
      o.s("doors").fill(4, 1, 12, 6, 4, 12, null).fill(4, 1, 0, 6, 3, 0, "red_wool").fill(3, 1, 12, 3, 4, 12, "white_wool").fill(7, 1, 12, 7, 4, 12, "white_wool").fill(3, 5, 12, 7, 5, 12, "white_wool"); for (const x of [4, 5, 6]) o.put(x, 1, 12, "oak_fence_gate[facing=south]");
      o.s("windows"); for (const z of [2, 6, 10]) o.win(0, 3, z).win(10, 3, z); o.win(5, 8, 12).win(5, 8, 0).win(4, 8, 12, "white_wool").win(6, 8, 12, "white_wool").win(5, 9, 12, "white_wool").win(5, 7, 12, "white_wool");
      o.s("stalls"); for (const z of [4, 8]) o.fill(1, 1, z, 3, 1, z, "oak_fence").fill(7, 1, z, 9, 1, z, "oak_fence"); for (const z of [1, 2, 3, 5, 6, 7, 9, 10, 11]) { const g = [2, 6, 10].includes(z); o.put(3, 1, z, g ? "oak_fence_gate[facing=east]" : "oak_fence").put(7, 1, z, g ? "oak_fence_gate[facing=east]" : "oak_fence"); }
      o.s("hay").fill(7, 6, 2, 8, 6, 4, "hay_block[axis=x]").fill(7, 7, 2, 7, 7, 3, "hay_block[axis=x]").put(1, 1, 1, "hay_block").put(9, 1, 5, "hay_block").put(9, 1, 9, "hay_block").put(3, 6, 2, "chest[facing=south]"); o.s("stairs"); for (let y = 1; y <= 5; y++) o.put(2, y, 1, "ladder[facing=south]");
      o.s("lights").torch(5, 4, 1, S).torch(1, 4, 5, E).torch(9, 4, 5, W).torch(1, 4, 9, E).torch(9, 4, 9, W).torch(2, 3, 13, S).torch(8, 3, 13, S);
    }},
  {id: "glass-greenhouse", type: "farm", style: "modern", biome: "plains",
    n: "Glass Greenhouse ¦ Estufa de Vidro ¦ Invernadero de Cristal",
    d: "Crops all year round behind glass, safe from monsters and rabbits. ¦ Plantação protegida por vidro, a salvo de monstros e coelhos. ¦ Cultivos protegidos por cristal, a salvo de monstruos y conejos.",
    make(o) {
      o.s("foundation").box(0, 0, 0, 12, 0, 8, "stone_bricks"); o.s("soil").fill(1, 0, 1, 11, 0, 7, "farmland[moisture=7]").fill(6, 0, 1, 6, 0, 7, "spruce_planks"); o.s("water").fill(3, 0, 2, 3, 0, 6, "water").fill(9, 0, 2, 9, 0, 6, "water");
      o.s("frame").posts(0, 0, 12, 8, 1, 4, LG("spruce")); for (const x of [4, 8]) o.fill(x, 1, 0, x, 4, 0, LG("spruce")).fill(x, 1, 8, x, 4, 8, LG("spruce")); o.box(0, 1, 0, 12, 1, 8, "stone_bricks", true).box(0, 4, 0, 12, 4, 8, "spruce_planks", true);
      o.s("walls").box(0, 2, 0, 12, 3, 8, "glass", true); o.s("roof"); for (let i = 0; i < 4; i++) for (let x = 0; x <= 12; x++) { const rib = x % 4 === 0; o.put(x, 5 + i, i, rib ? "spruce_planks" : "glass").put(x, 5 + i, 8 - i, rib ? "spruce_planks" : "glass"); if (x === 0 || x === 12) for (let z = i + 1; z < 8 - i; z++) o.put(x, 5 + i, z, "glass"); } o.fill(0, 9, 4, 12, 9, 4, SL("spruce")).put(0, 8, 4, "glass").put(12, 8, 4, "glass");
      o.s("door").fill(6, 1, 8, 6, 2, 8, null).door(6, 1, 8, N, "spruce").put(6, 3, 8, "spruce_planks").put(5, 1, 8, "stone_bricks").put(6, 0, 9, ST("stone_brick", N));
      o.s("crops"); for (let x = 1; x <= 11; x++) for (let z = 1; z <= 7; z++) if (x !== 6 && !((x === 3 || x === 9) && z > 1 && z < 7)) o.put(x, 1, z, z % 2 ? "wheat[age=7]" : "carrots[age=7]"); o.s("lights").put(3, 0, 4, "sea_lantern").put(9, 0, 4, "sea_lantern").put(6, 1, 1, "chest[facing=south]").torch(5, 4, 9, S).torch(7, 4, 9, S);
    }},

  /* ---------- nether portals ---------- */
  {id: "ancient-gate", type: "portal", style: "ruined", biome: "forest",
    n: "Ancient Gate ¦ Portal Antigo ¦ Portal Antiguo",
    d: "A forgotten stone arch, half eaten by moss, around your nether portal. ¦ Um arco de pedra esquecido, meio tomado pelo musgo, em volta do seu portal. ¦ Un arco de piedra olvidado, medio cubierto de musgo, alrededor de tu portal.",
    make(o) {
      o.s("foundation").disc(6, 0, 4, 5.4, mix({stone_bricks: 4, mossy_stone_bricks: 3, cracked_stone_bricks: 2, cobblestone: 2, mossy_cobblestone: 2})); o.s("steps").fill(4, 1, 2, 8, 1, 6, OLD).fill(4, 1, 6, 8, 1, 6, ST("stone_brick", N)).fill(4, 1, 2, 8, 1, 2, ST("stone_brick", S));
      o.s("portal").fill(4, 1, 4, 7, 1, 4, "obsidian").fill(4, 2, 4, 4, 5, 4, "obsidian").fill(7, 2, 4, 7, 5, 4, "obsidian").fill(4, 5, 4, 7, 5, 4, "obsidian");
      o.s("arch"); for (const x of [2, 3, 8, 9]) o.fill(x, 1, 4, x, x === 9 ? 5 : 7, 4, OLD); for (const x of [2, 9]) o.fill(x, 1, 3, x, 2, 3, OLD).fill(x, 1, 5, x, 3, 5, OLD); o.fill(3, 6, 4, 7, 7, 4, OLD).fill(4, 8, 4, 7, 8, 4, OLD).put(3, 8, 4, ST("stone_brick", E)).put(8, 6, 4, OLD).put(8, 7, 4, ST("stone_brick", W)).put(5, 9, 4, SL("stone_brick")).put(6, 9, 4, SL("stone_brick")).put(9, 6, 4, SL("stone_brick")).put(2, 8, 4, SL("stone_brick"));
      o.s("pillars"); for (const [x, z, h] of [[1, 7, 4], [11, 6, 2], [1, 1, 2], [10, 1, 3]]) o.fill(x, 0, z, x, h, z, OLD).put(x, h + 1, z, SL("stone_brick")); o.put(10, 1, 7, SL("stone_brick")).put(9, 1, 8, "mossy_cobblestone").put(3, 1, 8, "mossy_cobblestone");
      o.s("vines"); for (const [x, a, b] of [[3, 5, 7], [7, 7, 8], [2, 4, 6]]) for (let y = a; y <= b; y++) o.put(x, y, 5, "vine[facing=north,north=true]", true); o.put(0, 0, 4, bush("oak")).put(11, 1, 3, bush("oak")).put(11, 1, 4, bush("oak")); o.s("lights").torch(1, 3, 8, S).torch(8, 4, 5, S); o.s("light-portal").fill(5, 2, 4, 6, 4, 4, "nether_portal[axis=x]");
    }},
  {id: "ember-shrine", type: "portal", style: "nether", biome: "nether", ground: "nether",
    n: "Ember Shrine ¦ Santuário de Brasas ¦ Santuario de Brasas",
    d: "Blackstone horns, lava falls and magma steps. Nobody will miss your portal. ¦ Chifres de pedra-negra, cascatas de lava e degraus de magma. Impossível não ver. ¦ Cuernos de piedra negra, cascadas de lava y escalones de magma. Imposible no verlo.",
    make(o) {
      const K = "polished_blackstone_bricks", k = "polished_blackstone_brick";
      o.s("foundation").fill(0, 0, 0, 14, 0, 8, mix({netherrack: 4, nether_bricks: 2, magma_block: 1})).fill(2, 1, 1, 12, 1, 7, K); o.s("steps").fill(4, 1, 8, 10, 1, 8, ST(k, N)).fill(5, 1, 8, 5, 1, 8, "magma_block").fill(9, 1, 8, 9, 1, 8, "magma_block").fill(4, 0, 9, 10, 0, 9, ST(k, N));
      o.s("portal").fill(5, 2, 4, 9, 2, 4, "obsidian").fill(5, 3, 4, 5, 7, 4, "obsidian").fill(9, 3, 4, 9, 7, 4, "obsidian").fill(5, 7, 4, 9, 7, 4, "obsidian");
      o.s("pillars"); for (const s of [-1, 1]) { const X = i => 7 + s * i; o.fill(Math.min(X(3), X(4)), 2, 3, Math.max(X(3), X(4)), 8, 5, K); for (const z of [3, 5]) o.fill(X(3), 2, z, X(3), 8, z, "nether_bricks"); o.fill(X(5), 2, 4, X(5), 6, 4, K).put(X(5), 7, 4, ST(k, s < 0 ? E : W)); }
      o.s("arch").fill(3, 8, 3, 11, 9, 5, K).fill(4, 8, 3, 10, 8, 3, ST(k, S, true)).fill(4, 8, 5, 10, 8, 5, ST(k, N, true)).fill(5, 10, 4, 9, 10, 4, "nether_bricks").put(7, 11, 4, "gold_block").put(7, 9, 5, "gold_block").put(4, 9, 5, "crying_obsidian").put(10, 9, 5, "crying_obsidian").put(3, 6, 5, "crying_obsidian").put(11, 4, 5, "crying_obsidian");
      o.s("horns"); for (const s of [-1, 1]) { const X = i => 7 + s * i; o.put(X(4), 10, 4, K).put(X(5), 10, 4, K).put(X(5), 11, 4, K).put(X(6), 11, 4, K).put(X(6), 12, 4, K).put(X(6), 13, 4, K).put(X(5), 14, 4, K).put(X(5), 13, 4, K).put(X(5), 15, 4, `${k}_wall`); }
      o.s("lava"); for (const x of [1, 13]) { o.fill(x - 1, 1, 3, x + 1, 1, 5, K).fill(x - 1, 2, 3, x + 1, 2, 5, SL(k)).put(x, 1, 4, "lava").put(x, 2, 4, null); } o.s("lights"); for (const x of [2, 12]) for (const z of [1, 7]) o.fill(x, 2, z, x, 3, z, `${k}_wall`).put(x, 4, z, "lantern"); o.put(4, 2, 6, "chest[facing=south]"); o.s("light-portal").fill(6, 3, 4, 8, 6, 4, "nether_portal[axis=x]");
    }},
  {id: "garden-portal", type: "portal", style: "natural", biome: "forest",
    n: "Garden Portal ¦ Portal do Jardim ¦ Portal del Jardín",
    d: "Turns the portal into a gazebo of leaves, flowers and running water. ¦ Transforma o portal num caramanchão de folhas, flores e água. ¦ Convierte el portal en una glorieta de hojas, flores y agua.",
    make(o) {
      o.s("foundation").fill(0, 0, 0, 10, 0, 8, "grass_block").fill(3, 0, 5, 7, 0, 8, mix({cobblestone: 2, mossy_cobblestone: 2, gravel: 1})); o.s("water").box(1, 0, 1, 9, 0, 4, "mossy_cobblestone").fill(1, 0, 2, 2, 0, 3, "water").fill(8, 0, 2, 9, 0, 3, "water").box(0, 0, 1, 0, 0, 4, "mossy_cobblestone").box(10, 0, 1, 10, 0, 4, "mossy_cobblestone");
      o.s("portal").fill(3, 0, 3, 7, 0, 3, "obsidian").fill(3, 1, 3, 3, 5, 3, "obsidian").fill(7, 1, 3, 7, 5, 3, "obsidian").fill(3, 5, 3, 7, 5, 3, "obsidian");
      o.s("frame"); for (const [x, z] of [[2, 1], [8, 1], [2, 5], [8, 5]]) o.fill(x, 1, z, x, 5, z, LG("birch")); for (let x = 2; x <= 8; x++) o.put(x, 6, 1, LG("birch", "x")).put(x, 6, 5, LG("birch", "x")); for (let z = 2; z <= 4; z++) o.put(2, 6, z, LG("birch", "z")).put(8, 6, z, LG("birch", "z"));
      o.s("leaves"); for (let x = 1; x <= 9; x++) for (let z = 0; z <= 6; z++) if (chance(x, 7, z, 2) < .88) o.put(x, 7, z, bush(chance(x, 1, z) > .5 ? "birch" : "oak")); for (let x = 3; x <= 7; x++) for (let z = 2; z <= 4; z++) o.put(x, 8, z, bush("oak")); for (const x of [3, 7]) o.put(x, 6, 3, bush("oak")); o.put(5, 6, 3, bush("oak")).put(4, 6, 3, bush("oak")).put(6, 6, 3, bush("oak"));
      for (const [x, z] of [[1, 5], [9, 5], [1, 0], [9, 0]]) o.put(x, 6, z, bush("oak")).put(x, 5, z, bush("birch")); o.s("vines"); for (const [x, b] of [[3, 5], [5, 5], [7, 4]]) for (let y = b; y <= 6; y++) o.put(x, y, 6, "vine[facing=north,north=true]", true);
      o.s("garden"); [[0, 6], [1, 7], [2, 6], [8, 7], [9, 6], [10, 7], [1, 8], [9, 8]].forEach(([x, z], i) => o.put(x, 1, z, i % 2 ? "poppy" : "dandelion")); o.put(0, 1, 0, bush("oak")).put(10, 1, 0, bush("oak")); o.s("lights").put(2, 1, 8, "cobblestone_wall").put(8, 1, 8, "cobblestone_wall").put(2, 2, 8, "torch").put(8, 2, 8, "torch").put(5, 7, 3, "glowstone"); o.s("light-portal").fill(4, 1, 3, 6, 4, 3, "nether_portal[axis=x]");
    }},

  /* ---------- outdoors ---------- */
  {id: "village-well", type: "outdoor", style: "medieval", biome: "plains",
    n: "Village Well ¦ Poço da Vila ¦ Pozo del Pueblo",
    d: "The heart of any village square. Ready in five minutes. ¦ O centro de qualquer praça. Fica pronto em cinco minutos. ¦ El centro de cualquier plaza. Listo en cinco minutos.",
    make(o) {
      o.s("foundation").fill(0, 0, 0, 6, 0, 6, (x, y, z) => (x === 0 || x === 6) && (z === 0 || z === 6) ? null : mix({gravel: 2, cobblestone: 3, mossy_cobblestone: 1})(x, y, z)); o.s("walls").box(2, 1, 2, 4, 1, 4, OLD).put(3, 1, 3, "water").put(3, 0, 3, "water");
      o.s("posts"); for (const [x, z] of [[2, 2], [4, 2], [2, 4], [4, 4]]) o.fill(x, 2, z, x, 3, z, "oak_fence"); o.s("roof").hip(2, 2, 4, 4, 5, "spruce", 99, "spruce_planks"); o.s("details").put(3, 4, 3, LG("oak", "x")).put(3, 3, 3, "oak_fence").put(5, 1, 3, "chest[facing=east]").put(1, 1, 3, ST("spruce", E)).put(3, 1, 5, SL("stone_brick")).put(0, 1, 2, "flower_pot").put(6, 1, 5, "cobblestone_wall").put(6, 2, 5, "torch").put(0, 1, 5, "cobblestone_wall").put(0, 2, 5, "torch");
    }},
  {id: "stone-arch-bridge", type: "outdoor", style: "medieval", biome: "water", ground: "water",
    n: "Stone Arch Bridge ¦ Ponte de Pedra em Arco ¦ Puente de Piedra en Arco",
    d: "A gentle arch over the river with lamp posts and room for a horse. ¦ Um arco suave sobre o rio, com postes de luz e espaço para um cavalo. ¦ Un arco suave sobre el río, con farolas y sitio para un caballo.",
    make(o) {
      const H = x => Math.round(4 * Math.sin(Math.PI * (x + 1) / 22)), L = 20;
      o.s("supports"); for (let x = 0; x <= L; x++) { const h = H(x); for (let z = 0; z <= 4; z++) for (let y = 0; y < h; y++) { const d = Math.abs(x - 10); if (d > 7.2 || Math.hypot(d / 7.4, (y + .6) / 3.6) > 1 || y === h - 1) o.put(x, y, z, OLD); } }
      o.s("path"); for (let x = 0; x <= L; x++) { const h = H(x), up = H(x + 1) > h, dn = H(x - 1) > h; for (let z = 0; z <= 4; z++) o.put(x, h, z, z === 0 || z === 4 ? "stone_bricks" : up ? ST("stone_brick", E) : dn ? ST("stone_brick", W) : "polished_andesite"); }
      o.s("railing"); for (let x = 0; x <= L; x++) for (const z of [0, 4]) o.put(x, H(x) + 1, z, "cobblestone_wall"); o.s("lights"); for (const x of [0, 6, 14, 20]) for (const z of [0, 4]) o.put(x, H(x) + 1, z, "stone_bricks").put(x, H(x) + 2, z, "cobblestone_wall").put(x, H(x) + 3, z, "torch");
    }},
  {id: "plaza-fountain", type: "outdoor", style: "modern", biome: "plains",
    n: "Plaza Fountain ¦ Fonte da Praça ¦ Fuente de la Plaza",
    d: "Two basins full of water, lamps and benches all around. ¦ Duas bacias cheias de água, com luzes e bancos em volta. ¦ Dos tazas llenas de agua, con luces y bancos alrededor.",
    make(o) {
      o.s("foundation").disc(7, 0, 7, 7, mix({polished_andesite: 3, stone_bricks: 2})); o.s("basin").disc(7, 1, 7, 4.2, "quartz_block", true).disc(7, 1, 7, 3.4, "water", false, true); o.s("column").fill(7, 1, 7, 7, 4, 7, "quartz_block").disc(7, 4, 7, 2, SL("quartz", true)).put(7, 4, 7, "quartz_block"); o.s("upperbasin").disc(7, 5, 7, 2, SL("quartz"), true).disc(7, 5, 7, 1.2, "water", false, true).put(7, 5, 7, "quartz_block").put(7, 6, 7, "sea_lantern").put(7, 7, 7, SL("quartz"));
      o.s("benches"); for (const [x, z, f] of [[7, 13, N], [7, 1, S], [1, 7, E], [13, 7, W]]) { const X = f === N || f === S; for (let i = -1; i <= 1; i++) o.put(x + (X ? i : 0), 1, z + (X ? 0 : i), ST("spruce", {north: S, south: N, east: W, west: E}[f])); }
      o.s("lights"); for (const [x, z] of [[3, 3], [11, 3], [3, 11], [11, 11]]) o.put(x, 1, z, "quartz_block").put(x, 2, z, "sea_lantern").put(x, 3, z, SL("quartz")); o.s("garden"); for (const [x, z] of [[2, 4], [4, 2], [12, 4], [10, 2], [2, 10], [4, 12], [12, 10], [10, 12]]) o.put(x, 1, z, bush("oak"));
    }},
  {id: "market-stall", type: "outdoor", style: "medieval", biome: "plains",
    n: "Market Stall ¦ Barraca de Feira ¦ Puesto de Mercado",
    d: "Striped awning, crates and a counter: build a few in different colors for a whole market. ¦ Toldo listrado, caixotes e balcão: faça várias de cores diferentes e monte uma feira. ¦ Toldo a rayas, cajas y mostrador: haz varios de colores distintos y monta un mercado.",
    make(o) {
      o.s("floor").fill(0, 0, 0, 6, 0, 4, "spruce_planks"); o.s("posts").posts(0, 0, 6, 4, 1, 3, "spruce_fence"); o.s("counter").fill(1, 1, 3, 5, 1, 3, SL("oak", true)).put(0, 1, 2, "oak_planks").put(0, 1, 3, "oak_planks").put(6, 1, 3, "oak_planks").fill(1, 1, 0, 5, 1, 0, "oak_planks").fill(1, 2, 0, 5, 2, 0, "oak_planks");
      o.s("awning"); for (let x = -1; x <= 7; x++) { const c = (x + 1) % 2 ? "white_wool" : "red_wool"; o.put(x, 5, 1, c).put(x, 5, 0, c).put(x, 4, 2, c).put(x, 4, 3, c).put(x, 4, 0, (x === 0 || x === 6) ? "spruce_fence" : null).put(x, 3, 5, c).put(x, 4, 4, c); } o;
      o.s("goods").put(1, 2, 3, "carrots[age=7]").put(1, 2, 3, "flower_pot").put(3, 2, 3, "jack_o_lantern[facing=south]").put(5, 2, 3, "flower_pot").put(1, 3, 0, "flower_pot").put(4, 1, 1, "chest[facing=south]").put(2, 1, 1, "hay_block").put(7, 0, 2, "chest[facing=east]").put(7, 0, 4, "hay_block").put(7, 1, 4, "jack_o_lantern[facing=south]").put(-1, 0, 4, "hay_block").put(-1, 0, 3, "hay_block").put(-1, 1, 3, "hay_block").torch(3, 3, 1, S).put(3, 3, 0, "oak_planks");
    }},
  {id: "rose-gazebo", type: "outdoor", style: "natural", biome: "plains",
    n: "Rose Gazebo ¦ Coreto das Rosas ¦ Glorieta de las Rosas",
    d: "A round shelter among flowers, good for parties and secret meetings. ¦ Um abrigo redondo entre flores, bom para festas e encontros secretos. ¦ Un refugio redondo entre flores, ideal para fiestas y reuniones secretas.",
    make(o) {
      o.s("foundation").disc(6, 0, 6, 5, "stone_bricks"); o.s("floor").disc(6, 0, 6, 4, (x, y, z) => (x + z) % 2 ? "birch_planks" : "oak_planks"); const P = [[3, 2], [9, 2], [2, 6], [10, 6], [3, 10], [9, 10]];
      o.s("pillars"); P.forEach(([x, z]) => o.fill(x, 1, z, x, 4, z, LG("birch"))); o.s("railing"); for (const [x, z] of [[2, 3], [2, 4], [2, 5], [2, 7], [2, 8], [2, 9], [10, 3], [10, 4], [10, 5], [10, 7], [10, 8], [10, 9], [4, 2], [5, 2], [6, 2], [7, 2], [8, 2], [4, 10], [8, 10]]) o.put(x, 1, z, "birch_fence");
      o.s("roof").disc(6, 5, 6, 5.4, "birch_planks", true).disc(6, 5, 6, 4.4, SL("birch", true), true).disc(6, 6, 6, 4.2, "birch_planks", true).disc(6, 6, 6, 3.4, "birch_planks", true, true).disc(6, 7, 6, 3, "birch_planks", true).disc(6, 7, 6, 2.2, "birch_planks", true, true).disc(6, 8, 6, 1.6, "birch_planks").put(6, 9, 6, "birch_fence").put(6, 7, 6, "glowstone"); o.s("bench").fill(4, 1, 3, 8, 1, 3, ST("birch", N)).put(6, 1, 6, "birch_fence").put(6, 2, 6, "white_carpet");
      o.s("steps").fill(5, 0, 12, 7, 0, 12, SL("stone_brick")); o.s("garden"); for (const [x, z] of [[0, 2], [0, 4], [0, 8], [0, 10], [12, 2], [12, 4], [12, 8], [12, 10], [2, 0], [10, 0], [2, 12], [10, 12]]) o.put(x, 0, z, bush("oak")); for (const [x, z] of [[0, 3], [0, 9], [12, 3], [12, 9], [3, 12], [9, 12], [4, 0], [8, 0]]) o.put(x, 0, z, "poppy"); for (const [x, z] of [[1, 1], [11, 1], [1, 11], [11, 11]]) o.put(x, 0, z, "dandelion");
    }},
  {id: "little-sailboat", type: "outdoor", style: "rustic", biome: "water", ground: "water",
    n: "Little Sailboat ¦ Veleiro ¦ Velero",
    d: "A boat for your harbour with a proper hull, a mast and a full white sail. ¦ Um barco para o seu porto, com casco de verdade, mastro e vela cheia. ¦ Un barco para tu puerto, con casco de verdad, mástil y vela blanca.",
    make(o) {
      const wd = [0, 1, 2, 2, 3, 3, 3, 3, 3, 3, 3, 2, 2]; const n = wd.length;
      o.s("hull"); wd.forEach((w, x) => { const X = n - 1 - x; for (let y = 0; y <= 2; y++) { const r = Math.max(0, w - (y === 0 ? 1 : 0)); if (y === 0 && x < 2) continue; for (let z = -r; z <= r; z++) if (y === 0 || Math.abs(z) === r || x === n - 1) o.put(X, y, 3 + z, y === 2 ? "dark_oak_planks" : "spruce_planks"); } }); o.put(n, 2, 3, "dark_oak_planks").put(n + 1, 3, 3, "dark_oak_fence").put(n, 3, 3, "dark_oak_fence");
      o.s("deck"); wd.forEach((w, x) => { const X = n - 1 - x; for (let z = -(w - 1); z <= w - 1; z++) o.put(X, 1, 3 + z, "oak_planks", true); }); o.s("railing"); wd.forEach((w, x) => { if (x > 2) for (const z of [-w, w]) o.put(n - 1 - x, 3, 3 + z, "dark_oak_fence"); }); o.put(0, 3, 3, "dark_oak_fence").put(0, 3, 2, "dark_oak_fence").put(0, 3, 4, "dark_oak_fence");
      o.put(4, 3, 6, null).fill(4, 1, 7, 4, 2, 7, "ladder[facing=south]"); o.s("mast").fill(6, 2, 3, 6, 13, 3, LG("spruce")); for (let z = 0; z <= 6; z++) if (z !== 3) o.put(6, 11, z, LG("spruce", "z")).put(6, 5, z, "spruce_fence"); o.s("sail"); for (let y = 6; y <= 10; y++) for (let z = 0; z <= 6; z++) o.put(y === 6 || y === 10 ? 7 : 8, y, z, "white_wool"); for (let z = 2; z <= 4; z++) o.put(8, 8, z, "red_wool"); o.put(8, 7, 3, "red_wool").put(8, 9, 3, "red_wool"); o.s("flags").put(6, 14, 3, "spruce_fence").put(5, 14, 3, "red_wool").put(4, 14, 3, "red_wool");
      o.s("cargo").put(3, 2, 3, "chest[facing=east]").put(2, 2, 2, "hay_block").put(4, 2, 5, "crafting_table").put(0, 4, 3, "torch").put(9, 2, 2, "chest[facing=west]");
    }},

  /* ---------- statues ---------- */
  {id: "sword-in-stone", type: "statue", style: "fantasy", biome: "plains",
    n: "Sword in the Stone ¦ Espada na Pedra ¦ Espada en la Piedra",
    d: "Our own logo, ten times bigger than you, stuck in a mossy rock. ¦ A nossa logo, dez vezes maior que você, cravada numa pedra com musgo. ¦ Nuestro logo, diez veces más grande que tú, clavado en una roca con musgo.",
    make(o) {
      const R = mix({stone: 4, cobblestone: 2, mossy_cobblestone: 3, andesite: 2}); o.s("rocks"); [[0, 5.2], [1, 4.4], [2, 3.4], [3, 2.2]].forEach(([y, r]) => o.disc(6, y, 6, r, (x, yy, z) => chance(x, yy, z, 9) > .93 && Math.hypot(x - 6, z - 6) > r - 1 ? null : R(x, yy, z)));
      o.s("blade"); for (let y = 4; y <= 15; y++) o.put(5, y, 6, "iron_block").put(6, y, 6, y % 3 ? "quartz_block" : "iron_block").put(7, y, 6, "light_blue_wool"); o.s("guard").fill(3, 16, 6, 9, 16, 6, "gold_block").put(2, 17, 6, "gold_block").put(10, 17, 6, "gold_block").put(6, 16, 5, "gold_block").put(6, 16, 7, "diamond_block").put(5, 17, 6, "gold_block").put(7, 17, 6, "gold_block"); o.s("handle").fill(6, 17, 6, 6, 20, 6, "dark_oak_planks").put(6, 18, 6, "brown_terracotta").put(6, 20, 6, "brown_terracotta").put(6, 21, 6, "gold_block").put(5, 21, 6, "gold_block").put(7, 21, 6, "gold_block").put(6, 22, 6, "diamond_block");
      o.s("vines"); for (const [x, z, f, g] of [[5, 7, N, "north"], [7, 5, S, "south"]]) for (let y = 4; y <= 7; y++) o.put(x, y, z, `vine[facing=${f},${g}=true]`, true); o.s("lights"); for (const [x, z] of [[1, 1], [11, 1], [1, 11], [11, 11]]) o.put(x, 0, z, "cobblestone_wall").put(x, 1, z, "torch"); o.s("garden").put(0, 0, 6, "poppy").put(12, 0, 7, "dandelion").put(5, 0, 12, "poppy").put(8, 0, 12, "dandelion").put(3, 0, 11, bush("oak"));
    }},
  {id: "sleepy-fox", type: "statue", style: "natural", biome: "forest",
    n: "Sitting Fox ¦ Raposa Sentada ¦ Zorro Sentado",
    d: "A big friendly fox to guard your garden. Great for using up wool. ¦ Uma raposa grande e simpática para guardar o jardim. Ótima para gastar lã. ¦ Un zorro grande y simpático para cuidar el jardín. Ideal para gastar lana.",
    make(o) {
      const O = "orange_wool", Wt = "white_wool", K = "black_wool"; o.s("paws").fill(1, 0, 7, 2, 0, 9, K).fill(5, 0, 7, 6, 0, 9, K).fill(1, 0, 2, 2, 0, 4, O).fill(5, 0, 2, 6, 0, 4, O); o.s("body").fill(1, 1, 2, 6, 2, 7, O).fill(1, 3, 3, 6, 5, 7, O).fill(2, 6, 4, 5, 6, 7, O).fill(2, 1, 8, 5, 5, 8, Wt).fill(1, 1, 8, 1, 3, 8, O).fill(6, 1, 8, 6, 3, 8, O).fill(3, 0, 3, 4, 0, 7, O);
      o.s("head").fill(0, 7, 4, 7, 11, 9, O).fill(0, 7, 9, 7, 8, 9, Wt).fill(0, 9, 9, 0, 9, 9, Wt).fill(7, 9, 9, 7, 9, 9, Wt); o.s("snout").fill(2, 7, 10, 5, 8, 11, Wt).fill(3, 9, 10, 4, 9, 11, O).fill(3, 8, 12, 4, 8, 12, K); o.s("eyes").put(1, 9, 9, K).put(6, 9, 9, K).put(1, 10, 9, K).put(6, 10, 9, K).put(2, 10, 9, Wt).put(5, 10, 9, Wt);
      o.s("ears"); for (const x of [0, 5]) o.fill(x, 12, 6, x + 2, 12, 7, O).put(x + 1, 12, 7, K).fill(x === 0 ? 0 : 6, 13, 6, x === 0 ? 1 : 7, 13, 6, O).put(x === 0 ? 0 : 7, 14, 6, K); o.s("tail").fill(7, 0, 1, 9, 1, 3, O).fill(8, 1, 3, 10, 3, 5, O).fill(8, 3, 5, 10, 5, 6, O).fill(8, 5, 6, 10, 6, 7, Wt).put(9, 7, 7, Wt).fill(6, 1, 1, 7, 2, 2, O);
      o.s("garden").put(0, 0, 11, "poppy").put(8, 0, 10, "dandelion").put(10, 0, 9, bush("oak")).put(9, 0, 10, bush("oak"));
    }},
  {id: "garden-dragon", type: "statue", style: "fantasy", biome: "plains",
    n: "Stone Dragon ¦ Dragão de Pedra ¦ Dragón de Piedra",
    d: "Wings open, eyes glowing: the guardian for your castle door or treasure room. ¦ Asas abertas e olhos brilhando: o guardião da porta do castelo ou da sala do tesouro. ¦ Alas abiertas y ojos brillantes: el guardián de tu castillo o de tu tesoro.",
    make(o) {
      const G = mix({stone_bricks: 5, cracked_stone_bricks: 2, mossy_stone_bricks: 1}, 7), s = "stone_brick"; o.s("foundation").fill(5, 0, 0, 13, 0, 14, "polished_andesite").fill(6, 1, 1, 12, 1, 13, "stone_bricks"); o.s("legs"); for (const x of [6, 11]) { o.fill(x, 2, 9, x + 1, 4, 10, G).fill(x, 2, 11, x + 1, 2, 12, ST(s, N)); o.fill(x, 2, 3, x + 1, 4, 5, G).fill(x, 2, 6, x + 1, 2, 6, ST(s, N)); }
      o.s("body").fill(7, 4, 3, 11, 7, 10, G).fill(8, 3, 4, 10, 3, 9, G).fill(8, 8, 4, 10, 8, 9, SL(s)); for (const z of [4, 6, 8]) o.put(9, 8, z, "stone_bricks").put(9, 9, z, "cobblestone_wall"); o.s("neck").fill(8, 6, 11, 10, 9, 12, G).fill(8, 9, 12, 10, 11, 13, G).put(9, 10, 11, "cobblestone_wall").put(9, 8, 10, "cobblestone_wall");
      o.s("head").fill(7, 11, 12, 11, 13, 14, G).fill(8, 11, 15, 10, 12, 17, G).fill(8, 13, 15, 10, 13, 15, ST(s, N)).put(8, 13, 17, SL(s)).put(10, 13, 17, SL(s)).put(8, 12, 15, "glowstone").put(10, 12, 15, "glowstone").put(7, 13, 14, ST(s, E)).put(11, 13, 14, ST(s, W)); for (const x of [7, 11]) o.put(x, 14, 12, "cobblestone_wall").put(x, 15, 12, "cobblestone_wall").put(x, 14, 13, SL(s));
      o.s("wings"); for (const d of [-1, 1]) for (let i = 1; i <= 7; i++) { const x = 9 + d * (2 + i), top = 8 + Math.round(5 * Math.sin(i / 7 * 2.2)), len = [4, 5, 5, 4, 4, 3, 2][i - 1]; o.put(x, top, 8, "stone_bricks"); for (let k = 0; k < len; k++) o.put(x, top - k - 1 < 5 ? 5 : top - k - 1, 7 - k, i % 3 === 0 ? "stone_bricks" : "gray_wool"); o.put(x, top, 7, SL(s)); }
      o.s("tail").fill(8, 4, 1, 10, 6, 2, G).fill(8, 3, 0, 10, 4, 0, G).fill(8, 2, -1, 10, 3, -1, G).put(9, 2, -2, G).put(10, 2, -2, G).put(11, 2, -2, ST(s, W)).fill(8, 0, -2, 11, 1, -1, "stone_bricks"); o.s("lights"); for (const [x, z] of [[5, 14], [13, 14], [5, 0], [13, 0]]) o.put(x, 1, z, "cobblestone_wall").put(x, 2, z, "torch"); o.s("treasure").put(9, 2, 12, "gold_block").put(8, 2, 13, "gold_block").put(9, 2, 13, "chest[facing=south]").put(10, 2, 13, "diamond_block");
    }}
];
