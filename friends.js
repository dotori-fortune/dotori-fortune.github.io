// 숲 친구 목록과 그림. 앱 스크립트와 이름이 겹치지 않게 FF 하나로만 내놓는다.
window.FF = (() => {
const FRIENDS = [
  ["도토리", "normal", "", "모든 친구가 여기서 나와요", "acorn"],
  ["통통 도토리", "normal", "", "볕 잘 드는 가지에서 실컷 자랐어요", "chubby"],
  ["길쭉 도토리", "normal", "", "키 재기를 하면 늘 일등이에요", "slim"],
  ["청설모", "normal", "", "다람쥐랑 헷갈리면 귀 끝 털을 보세요", "redsquirrel"],
  ["무당벌레", "normal", "", "점을 세어 보면 오늘 운이 보여요", "ladybug"],
  ["달팽이", "normal", "", "느려도 집은 꼭 챙겨 다녀요", "snail"],
  ["참새", "normal", "", "아침마다 동네 소문을 물어 와요", "sparrow"],
  ["버섯", "normal", "", "비 온 다음 날 쑥 올라와요", "mushroom"],
  ["들쥐", "normal", "", "도토리 껍질을 이불로 덮어요", "mouse"],
  ["두더지", "normal", "", "땅속 길을 다 외우고 있어요", "mole"],
  ["애벌레", "normal", "", "다음에 만나면 다른 모습일지 몰라요", "caterpillar"],
  ["개미", "normal", "", "자기보다 큰 부스러기를 날라요", "ant"],
  ["쥐며느리", "normal", "", "건드리면 동그랗게 말려요", "pillbug"],
  ["박새", "normal", "", "넥타이를 매고 다니는 새예요", "greattit"],
  ["너구리", "normal", "", "밤에만 산책을 나가요", "raccoondog"],
  ["도토리거위벌레", "normal", "", "도토리에 구멍을 낸 범인이에요", "weevil"],
  ["뱀", "normal", "", "겨울잠을 자고 봄에 기지개를 켜요", "snake"],
  ["거미", "normal", "", "아침 이슬로 거미줄을 꾸며요", "spider"],
  ["딱따구리", "normal", "", "나무를 두드려 안부를 물어요", "woodpecker"],
  ["사슴벌레", "normal", "", "집게로 악수를 청해요", "stagbeetle"],
  ["오소리", "normal", "", "굴을 방 열 개짜리로 파요", "badger"],
  ["장수풍뎅이", "normal", "", "뿔이 무거워서 낮잠이 길어요", "rhinobeetle"],
  ["귀뚜라미", "normal", "", "가을밤 내내 노래 연습을 해요", "cricket"],
  ["고슴도치", "rare", "", "가시는 세워도 마음은 동글해요", "hedgehog"],
  ["산토끼", "rare", "", "귀가 먼저 알아채요", "hare"],
  ["오목눈이", "rare", "", "솜뭉치처럼 생긴 새예요", "bushtit"],
  ["부엉이", "rare", "", "밤새 깨어 숲을 지켜요", "owl"],
  ["여우", "rare", "", "꼬리 끝이 하얀 건 비밀이에요", "fox"],
  ["하늘다람쥐", "rare", "", "날개 없이 나무 사이를 날아요", "flyingsquirrel"],
  ["수달", "rare", "", "조약돌을 가지고 놀아요", "otter"],
  ["노루", "rare", "", "놀라면 엉덩이 털이 하얗게 서요", "roedeer"],
  ["아기 호랑이", "rare", "", "어흥을 아직 연습하고 있어요", "tiger"],
  ["반달가슴곰", "rare", "", "가슴에 달 하나를 품고 다녀요", "bear"],
  ["다람쥐", "rare", "", "볼에 도토리를 세 개까지 넣어요", "squirrel"],
  ["두루미", "rare", "", "한 발로 서서 오래 생각해요", "crane"],
  ["삵", "rare", "", "점박이 옷을 입고 밤에만 다녀요", "leopardcat"],
  ["멧돼지", "rare", "", "코로 땅을 파서 보물을 찾아요", "boar"],
  ["고라니", "rare", "", "뿔 대신 작은 송곳니가 있어요", "waterdeer"],
  ["원앙", "rare", "", "둘이 꼭 붙어 다녀요", "mandarin"],
  ["노랑나비", "epic", "", "꽃마다 들러 인사를 해요", "butterfly"],
  ["청개구리", "epic", "", "비 오기 전에 먼저 노래해요", "frog"],
  ["꿀벌", "epic", "봄", "봄에만 꽃가루를 나르러 와요", "bee"],
  ["반딧불이", "epic", "여름", "여름밤에만 불을 켜요", "firefly"],
  ["고추잠자리", "epic", "가을", "가을 하늘을 빨갛게 칠해요", "dragonfly"],
  ["눈토끼", "epic", "겨울", "겨울에만 하얀 옷으로 갈아입어요", "snowrabbit"],
  ["물총새", "epic", "", "물속으로 화살처럼 뛰어들어요", "kingfisher"],
  ["담비", "epic", "", "목에 노란 목도리를 둘렀어요", "marten"],
  ["꾀꼬리", "epic", "", "숲에서 노래를 제일 잘해요", "oriole"],
  ["까치", "epic", "", "반가운 소식을 먼저 물어 와요", "magpie"],
  ["흰 사슴", "unique", "", "달 밝은 밤에만 뿔에 불이 켜져요", "whitedeer"],
  ["우파루파", "unique", "", "볼에 난 아가미를 살랑이며 늘 웃어요", "axolotl"],
  ["황금 다람쥐", "unique", "", "도토리를 천 개쯤 모았다는 소문이 있어요", "goldsquirrel"],
];
const RARITY = { normal: "노멀", rare: "레어", epic: "에픽", unique: "유니크" };

// 20칸 그림 둘레에 바깥선과 등급 테두리 두 겹 자리를 둔다.
const SIZE = 20, PAD = 3, N = SIZE + PAD * 2;
const BASE = { k: "#26180B", w: "#FFFFFF", p: "#F2A2A0" };
const emptyGrid = () => Array.from({ length: N }, () => Array(N).fill(null));
const put = (g, x, y, c) => { if (x >= 0 && x < SIZE && y >= 0 && y < SIZE) g[y + PAD][x + PAD] = c; };
const stamp = (g, rows, pal = {}) => { for (const [y, r] of Object.entries(rows)) [...r].forEach((ch, x) => { if (ch !== ".") put(g, x, +y, pal[ch] ?? BASE[ch]); }); };
const fillIf = (g, f) => { for (let y = 0; y < SIZE; y++) for (let x = 0; x < SIZE; x++) { const c = f(x + .5, y + .5, x, y); if (c) put(g, x, y, c); } };

// 눈·입 좌표는 왼쪽 눈(x6)과 입 왼칸(x9) 기준이고, 오른쪽 눈은 좌우를 뒤집어 찍는다.
const EYES = { dot: [[0, 0], [0, 1]], happy: [[0, 0], [-1, 1], [1, 1]], sleepy: [[-1, 1], [0, 1], [1, 1]], big: [[-1, 0, "w"], [0, 0], [-1, 1], [0, 1]],
  tall: [[0, -1], [0, 0], [0, 1]], line: [[-1, 0], [0, 0]], lash: [[0, 0], [0, 1], [-1, -1]], brow: [[-1, -2], [0, -2], [0, 0], [0, 1]],
  // 유니크만 쓰는 보석 눈. 눈동자 색은 look.iris 로 받는다.
  gem: [[-1, -1, "w"], [0, -1], [-1, 0, "i"], [0, 0], [-1, 1, "i"], [0, 1, "i"]],
};
const MOUTHS = {
  dot: [[0, 0], [1, 0]], smile: [[-1, 0], [2, 0], [0, 1], [1, 1]], flat: [[-1, 0], [0, 0], [1, 0], [2, 0]],
  open: [[0, 0], [1, 0], [0, 1, "r"], [1, 1, "r"]], teeth: [[0, 0], [1, 0], [0, 1, "w"], [1, 1, "w"]], grin: [[-2, 0], [3, 0], [-1, 1], [0, 1], [1, 1], [2, 1]], o: [[0, 0], [1, 0], [0, 1], [1, 1]], tongue: [[0, 0], [1, 0], [1, 1, "r"]],
};
const FACE_C = { w: BASE.w, r: "#D9443A" };
function face(g, o = {}) {
  o = { ...o, ...g.look };
  const ey = o.ey ?? 12, eyes = o.eyes ?? "dot";
  if (eyes !== false) [[6, 1, eyes === "wink" ? "dot" : eyes], [13, -1, eyes === "wink" ? "happy" : eyes]].forEach(([x, m, kind]) =>
    EYES[kind].forEach(([dx, dy, c], i) => put(g, x + dx * m, ey + dy, (c === "i" ? o.iris : FACE_C[c]) ?? (o.shine && kind === "dot" && i === 0 ? BASE.w : BASE.k))));
  if (o.cheek !== false) for (const x of [5, 14]) put(g, x, ey + 2, o.cheek ?? BASE.p);
  if (o.mouth === false) return;
  const color = o.mouth?.startsWith?.("#") ? o.mouth : BASE.k;
  MOUTHS[MOUTHS[o.mouth] ? o.mouth : "dot"].forEach(([dx, dy, c]) => put(g, 9 + dx, ey + 2 + dy, FACE_C[c] ?? color));
}
function shell(g, f, cx, cy, R) {
  fillIf(g, (px, py) => {
    const dx = px - cx, dy = py - cy, r = Math.hypot(dx, dy);
    if (r > R) return;
    const t = (Math.atan2(dy, dx) + Math.PI) / (2 * Math.PI), ph = ((r / 1.9 - t) % 1 + 1) % 1;
    if (ph < .3 && r > .8) return f[2];
    return dx + dy < -1 ? f[0] : f[1];
  });
}
function outline(g, color = BASE.k) {
  return g.map((row, y) => row.map((c, x) => c ?? ([[1, 0], [-1, 0], [0, 1], [0, -1]].some(([a, b]) => g[y + b]?.[x + a]) ? color : null)));
}

// 몸통은 모두 앱의 도토리이고, 모자와 귀·꼬리·껍데기로 친구가 갈린다.
const ACORN = ["#E39C50", "#C2702F", "#8E4D1E", "#F8DBA4"];
const CAP = ["#A7804C", "#7E5C34", "#57401F"];
// 앱의 세 도토리 모양. exp 가 클수록 밑이 뭉툭하다.
const NUT_SHAPES = {
  plain: { mid: 11.5, bot: 19.6, rx: 7.2, exp: 2.2 },
  chubby: { mid: 12, bot: 19.4, rx: 8.6, exp: 3 },
  slim: { mid: 11.5, bot: 19.9, rx: 5.6, exp: 1.6 },
};
function nutHalfWidth(py, s) {
  if (py < 8) return 0;
  if (py < s.mid) { const t = (s.mid - py) / 5; return s.rx * Math.sqrt(Math.max(0, 1 - t * t)); }
  const t = (py - s.mid) / (s.bot - s.mid);
  return s.rx * Math.pow(Math.max(0, 1 - Math.pow(t, s.exp)), 1 / s.exp);
}
function nut(g, f, s = NUT_SHAPES.plain) {
  fillIf(g, (px, py, x, y) => {
    const hw = nutHalfWidth(py, s);
    if (Math.abs(px - 10) > hw) return;
    if ((x === 5 && y >= 10 && y <= 13) || (x === 6 && y >= 10 && y <= 11)) return f[3];
    const d = -(px - 10) / hw * .6 - (py - s.mid) / (s.bot - s.mid) * .6;
    return d > .35 ? f[0] : d > -.45 ? f[1] : f[2];
  });
}
function cap(g, f, o = {}) {
  const cy = o.cy ?? 9.5, rx = o.rx ?? 8.4, ry = o.ry ?? 5.5;
  fillIf(g, (px, py, x, y) => {
    if (py > cy + .5) return;
    const dx = (px - 10) / rx, dy = (py - cy) / ry;
    if (dx * dx + dy * dy > 1) return;
    if (o.dots?.some(([a, b]) => a === x && b === y)) return o.dot ?? BASE.w;
    if (py > cy - .5) return f[2];
    const d = -dx * .6 - dy * .5;
    let lv = d > .5 ? 0 : d > -.2 ? 1 : 2;
    if (o.scale && lv < 2 && ((x + y) % 4 === 0 || (x - y + 40) % 4 === 0)) lv++;
    return f[lv];
  });
}
function spikyCap(g, f) {
  fillIf(g, (px, py, x, y) => {
    if (py > 10) return;
    const dx = px - 10, dy = py - 9.5, r = Math.hypot(dx / 8.6, dy / 6.8), a = Math.atan2(dy, dx);
    const tip = Math.floor((a + Math.PI) / (2 * Math.PI) * 22) % 2 === 0;
    if (r <= .82 || (r <= 1.05 && tip)) return (x + 2 * y) % 5 === 0 ? f[0] : f[1];
  });
}
const stem = g => stamp(g, { 2: ".........ss", 3: ".........ss" }, { s: "#4A3218" });
// 도토리 위에만 칠해 실루엣을 바꾸지 않는다.
const stampOn = (g, rows, pal = {}) => { for (const [y, r] of Object.entries(rows)) [...r].forEach((ch, x) => { if (ch !== "." && g[+y + PAD][x + PAD]) put(g, x, +y, pal[ch] ?? BASE[ch]); }); };

const SQUIRREL = {
  tail: { 2: "...............33", 3: "..............3223", 4: ".............322113", 5: ".............3211113", 6: "..............321113", 7: "...............32113", 8: "...............32113", 9: "..............32113", 10: "...............3213", 11: "...............313" },
  // 꼬리 윗부분만 한 칸 밖으로 휘어 살랑거린다.
  get sway() { return Object.fromEntries(Object.entries(this.tail).map(([y, r]) => [y, +y <= 6 ? "." + r : r])); },
  ears: { 1: ".....3........3", 2: "....223......322", 3: "....2p2......2p2", 4: "....2222....2222" },
};
const squirrel = (body, capC, fur) => g => {
  const pal = { 1: fur[0], 2: fur[1], 3: fur[2] };
  stamp(g, g.frame % 2 ? SQUIRREL.sway : SQUIRREL.tail, pal); nut(g, body ?? g.body); cap(g, capC, { scale: true }); stamp(g, SQUIRREL.ears, pal); face(g);
};
const ANTENNAE = { 1: "......k......k", 2: ".......k....k", 3: "........k..k" };
const WINGS = () => ({ 11: ".cc..............cc", 12: ".cc..............cc", 13: ".cc..............cc", 14: "..c..............c" });
const WINGS_UP = { 9: ".cc..............cc", 10: ".cc..............cc", 11: ".cc..............cc", 12: "..c..............c" };
const EAR_FOLD = 3;
const RABBIT_EARS = { 0: ".....11......11", 1: "....1pp1....1pp1", 2: "....1pp1....1pp1", 3: "....1pp2....1pp2", 4: "....1112....1112", 5: ".....12......12" };
const DEER_EARS = { 3: "11................11", 4: "121..............121", 5: ".121............121", 6: "..11............11" };
const WHISKERS = { 14: "kk................kk" };
const SPARKLE = { 0: "..y", 1: ".yyy", 2: "..y", 16: "y", 17: "yy", 18: "y" };
const MUZZLE = { 14: ".......wwkkww", 15: "........wwww" };
const paintCols = (g, xs, y0, y1, c) => { for (let y = y0; y <= y1; y++) for (const x of xs) if (g[y + PAD][x + PAD]) put(g, x, y, c); };
const paintRows = (g, ys, c) => { for (const y of ys) for (let x = 0; x < SIZE; x++) if (g[y + PAD][x + PAD]) put(g, x, y, c); };
const SILVER = ["#9AA0A8", "#6E747C", "#4A4F56"];
const WHITE_CAP = ["#FFFFFF", "#EEF2F6", "#C9D3DE"];
const RED_CAP = ["#F26B5B", "#D9443A", "#9C2A23"];
const ORANGE_CAP = ["#F59A50", "#E0742E", "#A84E1C"];
const GOLD_NUT = ["#FFE58A", "#F2C14E", "#B07D1C", "#FFF6D0"];
// 유니콘은 겨울 에픽의 눈빛 흰색과 갈리도록 무지갯빛 진주로 칠한다.
const OPAL_NUT = ["#FBF2FF", "#EAD8F7", "#B49ED6", "#FFFFFF"];
const RAINBOW = ["#F7A8C8", "#F9C4A0", "#FBE7A0", "#BEEBC8", "#A8D8F5", "#CDB8F2", "#A890D8"];
const JADE_NUT = ["#7ED8B8", "#3FAE8C", "#24745C", "#C8F5E2"];
const JADE_CAP = ["#5CC8A4", "#2E9478", "#1C5E4A"];
// 노멀은 맨 도토리에 모자만, 레어는 자기 색 몸통, 에픽은 거기에 계절 효과, 유니크는 특별한 몸통에 빛 테두리다.
const TIER_RINGS = { unique: ["#FFF3B0", "#F2C14E"] };
const SEASON_FX = { 0: ".a", 1: "aba", 2: ".a", 15: "a", 16: "..................a", 17: ".................aba", 18: "..................a" };
const ALL_SEASON_PAL = { a: "#B48AE0", b: "#F2E8FF" };
const SEASON_PAL = { 봄: { a: "#F08AA8", b: "#FFE0EA" }, 여름: { a: "#9AD030", b: "#F8FF90" }, 가을: { a: "#E0742E", b: "#F2C14E" }, 겨울: { a: "#7FB2E0", b: "#FFFFFF" } };
const BELLY = { 17: ".......wwwwww", 18: "........wwww" };
const BUTTERFLY_WINGS = { 3: ".111............111", 4: "33111..........11133", 5: "12221..........12221", 6: "12221..........12221", 7: ".1111..........1111", 8: "..111..........111", 11: ".111............111", 12: "11211..........11211", 13: "11111..........11111", 14: ".111............111" };
// 날개를 접으면 양 끝 한 칸씩 안으로 든다.
const FOLD = rows => Object.fromEntries(Object.entries(rows).map(([y, r]) => { const i = [...r].findIndex(c => c !== "."); return [y, r.slice(0, i) + "." + r.slice(i + 1, -1)]; }));
const CLEAR_WING = { 8: "#F4F7E9", 9: "#C9CFB4" };
const MOON = { hi: "#E6FAFF", mid: "#3FB4F0" };
const MOON_NUT = ["#FFFFFF", "#EAF2FA", "#B8C8DC", "#FFFFFF"];
const ANTLERS = { 0: "z..z............z..z", 1: "zy.zy..........yz.yz", 2: ".zyzy..........yzyz.", 3: "..zyz.z......z.zyz..", 4: "...zyzy......yzyz...", 5: "....zyz......zyz...." };
const AXOLOTL_NUT = ["#FFE4F2", "#F5B8D8", "#C878A8", "#FFF4FA"];
const AXOLOTL_GILL = ["#F08CC0", "#B03C7C"];
const FOXFIRE = { tip: "#FFFFFF", fire: "#7FD8FF" };
const TAIL_LOBE = ["..ww", ".w11", "1112", ".22."];
const TAIL_ROWS = [4, 9, 14];
// 아가미 끝이 프레임마다 한 칸씩 오르내린다. 왼쪽은 오른쪽을 뒤집어 찍는다.
const AXOLOTL_GILLS = f => { const rows = {}; TAIL_ROWS.forEach((y0, i) => TAIL_LOBE.forEach((r, j) => { const y = y0 + j - ((f + i) % 2); rows[y] = [...r].reverse().join("").padEnd(16, ".") + r; })); return rows; };

const SPRITES = {
  acorn: { draw: g => { nut(g, g.body); cap(g, CAP, { scale: true }); stem(g); } },
  chubby: { draw: g => { nut(g, ACORN, NUT_SHAPES.chubby); cap(g, CAP, { scale: true, rx: 9.6 }); stem(g); } },
  slim: { draw: g => { nut(g, ACORN, NUT_SHAPES.slim); cap(g, CAP, { scale: true, rx: 7, ry: 5 }); stem(g); } },
  squirrel: {
    draw: g => {
      squirrel(null, CAP, ["#E39C50", "#C2702F", "#8E4D1E"])(g);
      stampOn(g, { 11: "...s............s", 12: "...s............s", 13: "...s............s", 14: "...s............s", ...BELLY }, { s: "#7A4418", w: "#FFF0D0" });
    },
  },
  goldsquirrel: {
    draw: squirrel(GOLD_NUT, ["#E0B04A", "#B07D1C", "#7A5410"], ["#FFE58A", "#F2C14E", "#B07D1C"]),
    post: SPARKLE, pal: { y: "#F2C14E" },
    frames: 2, beat: 2,
  },
  hedgehog: { draw: g => { nut(g, g.body); spikyCap(g, ["#9C7A4E", "#5E4528"]); face(g); } },
  ladybug: {
    draw: g => { nut(g, g.body); cap(g, RED_CAP, { dot: BASE.k, dots: [[5, 6], [6, 6], [13, 6], [14, 6], [9, 5], [10, 5], [3, 8], [16, 8]] }); face(g); },
    post: ANTENNAE,
  },
  snail: {
    draw: g => { shell(g, ["#F0C27A", "#D9A04E", "#9C6B2A"], 14.5, 7, 5.2); nut(g, g.body); cap(g, CAP, { scale: true }); face(g); },
    post: { 1: "....k..k", 2: "....k..k", 3: ".....k.k" },
  },
  sparrow: {
    draw: g => {
      const pal = { c: "#6B3A16", 4: "#FFF8EA" };
      stamp(g, WINGS(), pal); nut(g, g.body); cap(g, ["#B0703A", "#8E4D1E", "#6B3A16"]); stem(g);
      stampOn(g, { 13: "...44..........44", 14: "...k4..........4k", 15: "....4..........4", 16: ".........kk" }, pal);
      face(g, { mouth: "#F2C14E", cheek: false });
    },
  },
  frog: {
    draw: g => {
      const pal = { 1: "#B5DB7A", 2: "#7FAE4E" };
      nut(g, g.body); cap(g, ["#B5DB7A", "#7FAE4E", "#5E8B3C"]);
      stamp(g, { 2: "....111......111", 3: "...1wwk1....1kww1", 4: "...2wwk2....2kww2", 5: "...22222....22222" }, pal);
      stampOn(g, { 12: "......k......k", 13: "....p..kkkkkk..p" });
      if (g.frame) stampOn(g, { 14: ".......yyyyyy", 15: "........yyyy" }, { y: "#F4F8D0" });
    },
    frames: 2, beat: 3,
  },
  mushroom: {
    draw: g => {
      nut(g, g.body);
      cap(g, RED_CAP, { rx: 9.4, ry: 6.8, dots: [[5, 5], [6, 5], [5, 6], [6, 6], [12, 4], [13, 4], [11, 7], [12, 7], [15, 7], [16, 7], [3, 8], [9, 3], [10, 3]] });
      face(g);
    },
  },
  owl: {
    draw: g => {
      const pal = { c: "#5E4528", 3: "#5E4528", 4: "#F8EBCB", 6: "#F2C14E" };
      stamp(g, WINGS(), pal); nut(g, g.body); cap(g, ["#B08A58", "#8A6A44", "#5E4528"], { scale: true });
      stamp(g, { 2: "...3............3", 3: "...33..........33", 4: "....33........33", 5: "....333......333" }, pal);
      stampOn(g, { 10: "....44444..44444", 11: "....46kk4..4kk64", 12: "....46kk4..4kk64", 13: "....444446644444", 14: ".........66" }, pal);
      stampOn(g, { 15: ".......4444", 16: "......4k44k4", 17: "......444444", 18: ".......k44k" }, pal);
    },
  },
  fox: {
    draw: g => {
      const pal = { 2: "#E0742E", 3: "#A84E1C", 4: "#FFF4E0" };
      stamp(g, { 6: "................44", 7: "...............2444", 8: "...............22444", 9: "...............22224", 10: "...............22224", 11: "...............22224", 12: "...............2223", 13: "..............2223", 14: "...............33" }, pal);
      nut(g, g.body); cap(g, ORANGE_CAP);
      stamp(g, { 0: "...k............k", 1: "...33..........33", 2: "...232........232", 3: "...2p22......22p2", 4: "...2pp22....22pp2" }, pal);
      stampOn(g, { 14: "...444...kk...444", 15: "...44444....44444", 16: "....444444444444", 17: ".....4444444444", 18: ".......444444" }, pal);
      face(g, { mouth: false, cheek: false });
    },
  },
  firefly: {
    draw: g => {
      const pal = { ...(g.frame ? { 6: "#C8A830", 7: "#F2D860" } : { 6: "#FFD84A", 7: "#FFF4B0" }), ...CLEAR_WING };
      stamp(g, { 3: "..99............99", 4: ".9889..........9889", 5: ".98889........98889", 6: ".98889........98889", 7: "..9889........9889", 8: "...99..........99" }, pal);
      nut(g, g.body); cap(g, ["#6E6C58", "#4E4D3E", "#33322A"]);
      stampOn(g, { 16: "....66666666666666", 17: "...6777777777777776", 18: "...6777777777777776", 19: "...6666666666666666" }, pal);
      face(g);
    },
    post: f => ({ ...ANTENNAE, ...(f ? { 14: ".y", 16: "..................y" } : { 15: ".y", 18: "..................y", 13: "..................y" }) }), pal: { y: "#F2C14E" },
    frames: 2, beat: 3,
  },
  snowrabbit: {
    draw: g => {
      const pal = { 1: "#FFFFFF", 2: "#E3E9F0" };
      stamp(g, g.frame === EAR_FOLD ? { ...RABBIT_EARS, 0: ".....11", 1: "....1pp1", 2: "....1pp1....1pp111" } : RABBIT_EARS, pal);
      nut(g, g.body); cap(g, WHITE_CAP);
      face(g);
    },
    frames: 4, beat: 3,
  },
  bear: {
    draw: g => {
      stamp(g, { 3: "..333..........333", 4: "..343..........343", 5: "..333..........333" }, { 3: "#38312C", 4: "#D8B88A" });
      nut(g, g.body); cap(g, ["#4E4640", "#38312C", "#221D1A"]);
      stampOn(g, { 15: ".....y........y", 16: ".....yy......yy", 17: "......yyyyyyyy", 18: "........yyyy" }, { y: "#F4EEDC" });
      face(g);
    },
  },
  redsquirrel: {
    draw: g => {
      const pal = { 1: "#8A8580", 2: "#5E5955", 3: "#3A3633" };
      stamp(g, SQUIRREL.tail, pal); nut(g, g.body); cap(g, ["#8A8580", "#6E6964", "#4A4642"], { scale: true });
      stamp(g, { 0: ".....3........3", ...SQUIRREL.ears }, pal); face(g);
    },
  },
  mouse: {
    draw: g => {
      const pal = { 1: "#A89A8C", 2: "#7E7064" };
      stamp(g, { 1: "..111..........111", 2: ".11pp1........1pp11", 3: ".1ppp1........1ppp1", 4: ".11pp1........1pp11", 5: "..111..........111", 12: "..................22", 13: "...................2" }, pal);
      nut(g, g.body); cap(g, ["#B8AA9C", "#968878", "#6E6052"]);
      face(g, { mouth: BASE.p });
    },
    post: WHISKERS,
  },
  hare: {
    draw: g => {
      stamp(g, { ...RABBIT_EARS, 0: ".....33......33" }, { 1: "#C49A6C", 2: "#9C7448", 3: "#5E4528" });
      nut(g, g.body); cap(g, ["#D2AE80", "#B08A5E", "#7E5C3A"]);
      face(g);
    },
  },
  mole: {
    draw: g => {
      stamp(g, { 14: ".pp..............pp", 15: "pp................pp", 16: ".pp..............pp" });
      nut(g, g.body); cap(g, ["#6A6470", "#4A4652", "#2E2B34"], { cy: 10.5, ry: 6.5 });
      stampOn(g, { 12: "......k......k", 13: ".........pp", 14: "........pppp" });
      face(g, { eyes: false, mouth: false });
    },
  },
  caterpillar: {
    draw: g => {
      nut(g, g.body); cap(g, ["#B5DB7A", "#8CBF52", "#5E8B3C"], { dot: "#F2C14E", dots: [[5, 7], [9, 6], [10, 6], [14, 7]] });
      paintCols(g, [7, 12], 4, 8, "#5E8B3C");
      face(g);
    },
    post: { 0: ".......k....k", ...ANTENNAE },
  },
  ant: {
    draw: g => { nut(g, g.body); cap(g, ["#7A3A2A", "#52241A", "#341510"], { dots: [[7, 6], [8, 5]] }); face(g); },
    post: { 0: "....kk........kk", 1: "......k......k", 2: ".......k....k", 3: "........k..k", 12: "kk................kk", 14: "kk................kk", 16: ".kk..............kk" },
  },
  pillbug: {
    draw: g => { nut(g, g.body); cap(g, SILVER); paintRows(g, [5, 7], SILVER[2]); face(g); },
    post: { 2: "...k............k", 3: "....k..........k" },
  },
  greattit: {
    draw: g => {
      stamp(g, WINGS(), { c: "#7E8A96" }); nut(g, g.body); cap(g, ["#3B3F46", "#24272C", "#14161A"]);
      stampOn(g, { 12: "...www........www", 13: "...www........www", 14: "....ww........ww" });
      paintCols(g, [9, 10], 15, 19, BASE.k);
      face(g, { mouth: false, cheek: false });
    },
  },
  bushtit: {
    draw: g => {
      stamp(g, { ...WINGS(), 9: "................12", 10: ".................12", 11: ".................12", 12: "..................12", 13: "..................12", 14: "..................12", 15: "..................12", 16: "..................1", 17: "..................1" }, { c: "#4A4A50", 1: "#2E2E34", 2: "#FFFFFF" });
      nut(g, g.body); cap(g, ["#FFFFFF", "#F6EEF0", "#E0CCD2"]);
      stampOn(g, { 10: ".....kk......kk" });
      face(g);
    },
  },
  raccoondog: {
    draw: g => {
      stamp(g, { 2: "...333........333", 3: "...3k3........3k3", 4: "...333........333" }, { 3: "#7E7060" });
      nut(g, g.body); cap(g, ["#A89880", "#7E7060", "#55493E"]);
      stampOn(g, { 11: "....3333....3333", 12: "....3333....3333", 13: "....3333....3333", 14: ".....33......33", ...MUZZLE }, { 3: "#3A2E26" });
      face(g, { shine: true, cheek: false, mouth: false });
    },
  },
  weevil: {
    draw: g => {
      stamp(g, { 0: "..................2", 1: ".................2", 2: "................2", 3: "...............2", 4: "..............2" }, { 2: "#5A3420" });
      nut(g, g.body); cap(g, ["#9A5A3A", "#7A4A30", "#4A2A18"], { scale: true });
      stampOn(g, { 16: "............hh", 17: "............hh" }, { h: "#3A2014" });
      face(g);
    },
  },

  spider: {
    draw: g => { nut(g, g.body); cap(g, ["#5E5070", "#423654", "#2A2038"], { scale: true }); stampOn(g, { 10: "........k..k" }); face(g); },
    post: { 0: ".........k", 1: ".........k", 2: ".........k", 10: "kk................kk", 11: "k..................k", 12: "kk................kk", 13: "k..................k", 14: "kk................kk", 15: "k..................k", 16: ".kk..............kk", 17: ".k................k" },
  },


  woodpecker: {
    draw: g => {
      stamp(g, WINGS(), { c: "#24272C" }); nut(g, g.body);
      cap(g, ["#3B3F46", "#24272C", "#14161A"], { dots: [[4, 8], [15, 8], [3, 9], [16, 9]] });
      stampOn(g, { 4: "......rrrrrrrr", 5: ".......rrrrrr" }, { r: "#D9443A" });
      stampOn(g, { 14: "........bbbb", 15: ".........bb" }, { b: "#5A5148" });
      paintCols(g, [3, 4, 15, 16], 10, 19, "#2E3238"); paintRows(g, [19], "#D9443A");
      face(g, { mouth: false });
    },
  },
  stagbeetle: {
    draw: g => {
      stamp(g, { 0: "....2..........2", 1: "...2............2", 2: "...22..........22", 3: "....2..........2", 4: ".....2........2" }, { 2: "#4A3424" });
      nut(g, g.body); cap(g, ["#6A4E3A", "#4A3424", "#2E2016"], { dots: [[7, 6], [8, 5]] });
      paintCols(g, [9, 10], 15, 19, "#2E1A10");
      face(g);
    },
  },
  flyingsquirrel: {
    draw: g => {
      const pal = { 1: "#B8B2A8", 2: "#9E9A92" };
      stamp(g, { 3: "....22........22", 4: "....22........22", 10: "111..............111", 11: "111..............111", 12: "1111............1111", 13: "111..............111", 14: "11................11", 15: "1..................1" }, pal);
      nut(g, g.body); cap(g, ["#C8C4BC", "#9E9A92", "#6E6A64"]);
      stampOn(g, { 12: ".....wk......wk", 13: ".....kk......kk" });
      stampOn(g, BELLY);
      face(g, { eyes: false });
    },
  },
  badger: {
    draw: g => {
      stamp(g, { 6: "11................11", 7: "11................11" }, { 1: "#8A8580" });
      nut(g, g.body); cap(g, ["#F4F2EE", "#DCD8D0", "#B8B2A8"]);
      paintCols(g, [5, 6, 13, 14], 4, 13, "#2E2A28");
      face(g, { shine: true });
    },
  },
  otter: {
    draw: g => {
      const pal = { 1: "#C8D0D4", 2: "#8E989C" };
      stamp(g, { 1: "........11", 2: ".......1112", 3: ".......1222" }, pal);
      nut(g, g.body); cap(g, ["#8A6448", "#6A4A34", "#4A3222"]);
      stamp(g, { 7: "..33............33", 8: "..33............33" }, { 3: "#6A4A34" });
      stampOn(g, MUZZLE);
      stampOn(g, BELLY, { w: "#D8B898" });
      face(g, { mouth: false });
    },
    post: WHISKERS,
  },
  roedeer: {
    draw: g => {
      stamp(g, { ...DEER_EARS, 0: "......a.a..a.a", 1: "......aaa..aaa", 2: ".......a....a" }, { 1: "#A87A44", 2: "#E8B890", a: "#5E4528" });
      nut(g, g.body); cap(g, ["#C99A62", "#A87A44", "#7A5428"]);
      stampOn(g, BELLY);
      face(g);
    },
  },
  bee: {
    draw: g => {
      stamp(g, g.frame ? { 2: "..988889....988889", 3: "...9999......9999" } : { 0: "....99........99", 1: "...9889......9889", 2: "...9889......9889", 3: "....99........99" }, CLEAR_WING);
      nut(g, g.body); cap(g, ["#FFE066", "#F2C14E", "#C9962A"]);
      paintRows(g, [6, 8], "#3A2A14");
      paintRows(g, [16, 18], "#3A2A14");
      face(g);
    },
    post: { 1: ".......k....k", 2: "........k..k" },
    frames: 2, beat: 1,
  },
  leopardcat: {
    draw: g => {
      stamp(g, { 1: "...3..........3", 2: "...33........33", 3: "..3w3........3w3", 4: "..3333......3333" }, { 3: "#857458" });
      nut(g, g.body); cap(g, ["#BBA886", "#857458", "#5A4A38"]);
      stampOn(g, { 5: ".........s.s", 6: "........s.s.s", 14: "...s..........s", 16: "....s.s....s.s", 18: "......s....s" }, { s: "#5A4A38" });
      face(g);
    },
  },
  boar: {
    draw: g => {
      stamp(g, { 3: "...3..........3", 4: "..33..........33" }, { 3: "#4A3E34" });
      nut(g, g.body); cap(g, ["#5E5044", "#4A3E34", "#30281F"], { scale: true });
      stampOn(g, { 14: ".......nnnnnn", 15: "......wnknnknw", 16: "........nnnn" }, { n: "#D8B0A0", w: "#F4EEDC" });
      face(g, { mouth: false });
    },
  },
  waterdeer: {
    draw: g => {
      stamp(g, { 3: "..11............11", 4: ".1221..........1221", 5: ".1221..........1221", 6: "..11............11" }, { 1: "#8A6C52", 2: "#E8C8B0" });
      nut(g, g.body); cap(g, ["#BE9C7E", "#8A6C52", "#5E4836"]);
      face(g);
      // 고라니는 뿔 대신 송곳니가 있다.
      stampOn(g, { 15: "........w..w", 16: "........w..w" }, { w: "#FFFFFF" });
    },
  },
  butterfly: {
    draw: g => {
      stamp(g, g.frame ? FOLD(BUTTERFLY_WINGS) : BUTTERFLY_WINGS, { 1: "#FFE066", 2: "#FFF2A8", 3: "#3A2A14" });
      nut(g, g.body); cap(g, ["#FFF2A8", "#FFE066", "#D9B23A"]);
      face(g);
    },
    post: { 0: "....kk........kk", 1: "......k......k", 2: ".......k....k", 3: "........k..k" },
    frames: 2, beat: 1,
  },
  rhinobeetle: {
    draw: g => {
      stamp(g, { 0: "........2..2", 1: "........2222", 2: ".........22", 3: ".........22", 4: ".........22" }, { 2: "#6A3018" });
      nut(g, g.body); cap(g, ["#8A4A2A", "#6A3018", "#3E1C0E"], { dots: [[6, 6], [7, 5]] });
      paintCols(g, [9, 10], 15, 19, "#2E1408");
      face(g);
    },
  },
  dragonfly: {
    draw: g => {
      stamp(g, g.frame ? { 7: ".99..............99", 8: "9889............9889", 9: "9889............9889", 10: ".99..............99" } : { 7: "999..............999", 8: "98899..........99889", 9: "98899..........99889", 10: "999..............999" }, CLEAR_WING);
      nut(g, g.body); cap(g, RED_CAP);
      stamp(g, { 2: "...1111......1111", 3: "..1w1111....1w1111", 4: "..111111....111111", 5: "...1111......1111" }, { 1: "#B8322A" });
      paintRows(g, [16, 18], "#9C2A23");
      face(g);
    },
    frames: 2, beat: 1,
  },
  cricket: {
    draw: g => {
      stamp(g, { 13: "..3..............3", 14: ".3.3............3.3", 15: "3...3..........3...3" }, { 3: "#33241A" });
      nut(g, g.body); cap(g, ["#5A4430", "#3E2E20", "#2A1E14"], { scale: true });
      stampOn(g, { 15: "....v..........v", 16: ".....v........v", 17: "......v......v", 18: ".......v....v" }, { v: "#C8A878" });
      face(g);
    },
    post: { 0: "..k..............k", 1: "...k............k", 2: "....k..........k", 3: ".....k........k" },
  },
  crane: {
    draw: g => {
      stamp(g, WINGS(), { c: "#2A2A33" });
      nut(g, g.body); cap(g, WHITE_CAP, { dot: "#D9443A", dots: [[8, 5], [9, 5], [10, 5], [11, 5], [9, 6], [10, 6]] });
      paintRows(g, [16, 17], "#2A2A33");
      face(g, { mouth: false });
      stampOn(g, { 14: ".........yy", 15: ".........yy", 16: "..........y" }, { y: "#B8A860" });
    },
  },
  magpie: {
    draw: g => {
      // 윤기 도는 청록 날개와 꼬리가 까치를 노멀 새들과 가른다.
      const pal = { c: "#2E7FC0", 1: "#2E7FC0", 2: "#4AC0B0" };
      stamp(g, { 9: "................12", 10: ".................12", 11: ".................122", 12: "..................12", 13: "..................122", 14: "..................12", 15: "..................1", 16: "..................1" }, pal);
      stamp(g, g.frame ? { 8: ".cc..............cc", 9: "cc2..............2cc", 10: "c22..............22c", 11: ".c2..............2c" } : { 10: ".cc..............cc", 11: "cc2..............2cc", 12: "c22..............22c", 13: ".c2..............2c" }, pal);
      nut(g, g.body); cap(g, ["#3E4A62", "#24293A", "#14161F"], { dots: [[6, 6], [7, 5], [13, 6]], dot: "#4AC0B0" });
      stampOn(g, { 15: "....wwwwwwwwwwww", 16: "....wwwwwwwwwwww", 17: ".....wwwwwwwwww", 18: ".......wwwwww" });
      face(g, { mouth: false });
      stampOn(g, { 14: ".........kk" });
    },
    // 반가운 소식을 물어 온다는 말대로 부리에 편지를 문다.
    post: { 15: "........wwww", 16: "........wrrw", 17: "........wwww" }, pal: { w: "#FFF8EA", r: "#D9443A" },
    frames: 2, beat: 2,
  },
  snake: {
    draw: g => {
      const pal = { 1: "#8CBF52", 2: "#5E8B3C" };
      stamp(g, { 1: "........1111", 2: ".......1k11k1", 3: ".......111111", 4: "........2222" }, pal);
      nut(g, g.body); cap(g, ["#9CCB5A", "#6E9E3A", "#4E7428"], { scale: true });
      stampOn(g, { 6: "....y...yy...y", 8: "..y....y..y....y" }, { y: "#F2D46A" });
      face(g);
    },
    post: { 0: "........r..r" }, pal: { r: "#D9443A" },
  },
  mandarin: {
    draw: g => {
      stamp(g, { 8: ".o................o", 9: "oo................oo", 10: "oo................oo", 11: ".o................o" }, { o: "#F08A3A" });
      nut(g, g.body); cap(g, ["#7A5AB0", "#5A3E8A", "#3A2660"]);
      stampOn(g, { 8: "...ww..........ww", 9: "..www..........www" });
      face(g, { mouth: "#D9443A" });
    },
  },
  kingfisher: {
    draw: g => {
      stamp(g, g.frame ? WINGS_UP : WINGS(), { c: "#2A9AD8" });
      nut(g, g.body); cap(g, ["#5AC8F0", "#2A9AD8", "#1A6AA8"], { scale: true });
      stampOn(g, { 13: "........wwww", 14: ".........kk", 15: ".........kk", 16: "..........k" });
      face(g, { mouth: false });
    },
    // 물속으로 뛰어든다는 말대로 물고기를 물고 나온다.
    post: f => f ? { 16: "........ssss.s", 17: ".......ssssss", 18: "........ssss.s" } : {}, pal: { s: "#E8F0F8" },
    frames: 2, beat: 3,
  },
  marten: {
    draw: g => {
      stamp(g, { 3: "..333..........333", 4: "..343..........343", ...(g.frame ? { 9: ".................11", 10: "..................11", 11: "..................11", 12: "..................11", 13: "..................11", 14: ".................11", 15: ".................11", 16: ".................1", 17: "..................1" } : { 9: "................11", 10: ".................11", 11: ".................11", 12: "..................11", 13: "..................11", 14: "..................11", 15: "..................11", 16: "..................1", 17: "..................1" }) }, { 1: "#2A1E16", 3: "#3A2A20", 4: "#E8B860" });
      nut(g, g.body); cap(g, ["#4A3424", "#33231A", "#1E140E"]);
      stampOn(g, { 15: "......yyyyyyyy", 16: ".....yyyyyyyyyy", 17: "......yyyyyyyy", 18: "........yyyy" }, { y: "#F2C860" }); stampOn(g, MUZZLE);
      face(g, { mouth: false });
    },
    frames: 2, beat: 2,
  },
  oriole: {
    draw: g => {
      stamp(g, WINGS(), { c: "#2A2A33" });
      nut(g, g.body); cap(g, ["#FFE860", "#F2CC30", "#C49A18"]);
      stampOn(g, { 11: "..kkkkk......kkkkk", 12: "..kkkkk......kkkkk", 13: "...kk..........kk" }, { k: "#2A2A33" });
      face(g, { mouth: "#F08AA8" });
    },
    post: f => [{ 3: "...............kk", 4: "...............k", 5: "..............kk" }, { 0: "................kk", 1: "................k", 2: "...............kk", 4: "..k", 5: "..kk" }, {}][f], pal: { k: "#2A2A33" },
    frames: 3, beat: 2,
  },
  unicorn: {
    draw: g => {
      stamp(g, { 2: "...11..........11", 3: "...121........121", 4: "...121........121" }, { 1: "#FBF2FF", 2: "#F2B8D0" });
      nut(g, OPAL_NUT);
      // 갈기는 모자 자리를 무지개 줄로 칠한다.
      fillIf(g, (px, py) => { const dx = (px - 10) / 8.4, dy = (py - 9.5) / 5.5; if (py <= 10 && dx * dx + dy * dy <= 1) return RAINBOW[(Math.max(0, Math.floor(py - 4)) + g.frame) % RAINBOW.length]; });
      stamp(g, { 0: ".........y", 1: ".........yo", 2: ".........oy", 3: "........yyoy", 4: "........oyyo" }, { y: "#FFFFFF", o: "#F27AB0" });
      face(g);
    },
    post: SPARKLE, pal: { y: "#F5A8D0" },
    frames: RAINBOW.length, beat: 2,
  },
  dragon: {
    draw: g => {
      stamp(g, { 0: "....a.a......a.a", 1: ".....aa......aa", 2: ".....a........a", 3: ".....a........a", 4: ".....a........a", 7: ".r................r", 8: "rr................rr", 9: ".r................r" }, { a: "#F2C14E", r: "#E0583A" });
      nut(g, JADE_NUT); cap(g, JADE_CAP, { scale: true });
      stampOn(g, { 15: ".......wwwwww", 16: ".......wwwwww", 17: "........wwww", 18: "........wwww" }, { w: "#F6E7B0" });
      face(g);
    },
    // 용이라 금빛 수염이 몸 밖으로 뻗고 발치에 여의주를 둔다.
    post: f => f ? { 14: "y..................y", 15: "yy................yy", 16: ".................o", 17: "................bbb", 18: ".................b" } : { 14: "yy................yy", 15: "y..................y", 16: ".................b", 17: "................bob", 18: ".................b" },
    pal: { y: "#F2C14E", b: "#7FC4F0", o: "#FFFFFF" },
    frames: 2, beat: 3,
  },
  whitedeer: {
    draw: g => {
      // 몸통은 그대로 도토리이고, 모자 위로 크게 뻗는 뿔이 유니크 덩치를 낸다.
      stamp(g, ANTLERS, g.frame ? { y: MOON.hi, z: MOON.mid } : { y: MOON.mid, z: MOON.hi });
      nut(g, MOON_NUT); cap(g, ["#FFFFFF", "#E4EEF8", "#B0C4DA"], { dot: MOON.mid, dots: [[9, 5], [10, 6], [9, 6]] });
      stampOn(g, { 14: "...s..........s", 16: "....s........s", 17: "..s............s" }, { s: MOON.mid });
      face(g);
    },
    post: SPARKLE, pal: { y: MOON.mid },
    frames: 2, beat: 3,
  },
  axolotl: {
    draw: g => {
      // 다람쥐 꼬리처럼 몸통 뒤에서 양옆으로 꼬리 세 갈래씩 삐져나온다.
      stamp(g, AXOLOTL_GILLS(g.frame), { 1: AXOLOTL_GILL[0], 2: AXOLOTL_GILL[1], w: FOXFIRE.tip });
      stamp(g, { 0: "...k............k", 1: "...11..........11", 2: "...1p1........1p1", 3: "...1pp1......1pp1" }, { 1: AXOLOTL_GILL[0] });
      nut(g, AXOLOTL_NUT); cap(g, ["#FFF4FA", "#FFE4F2", "#F5B8D8"], { dot: "#D9443A", dots: [[10, 6], [9, 7], [10, 7]] });
      face(g);
    },
    // 여우불이 발치에서 번갈아 뜬다.
    post: f => f ? { 18: "b", 19: "bb" } : { 18: "...................b", 19: "..................bb" },
    pal: { b: FOXFIRE.fire },
    frames: 2, beat: 3,
  },
  tiger: {
    draw: g => {
      const pal = { 3: "#E0742E", f: "#FFF8EE" };
      stamp(g, { 2: "...kkk........kkk", 3: "..k3w3........3w3k", 4: "..3333........3333", 12: ".ff..............ff", 13: "fff..............fff", 14: ".ff..............ff", 15: "..f..............f" }, pal);
      nut(g, g.body); cap(g, ORANGE_CAP);
      // 맨 도토리와 갈리도록 줄무늬가 몸통 양옆을 다 감싸고, 이마에는 王 무늬가 있다.
      stampOn(g, {
        4: ".......ssssss", 5: "....s....ss....s", 6: "...s....ssss....s", 7: ".........ss", 8: ".......ssssss",
        10: "...ss..........ss", 11: "....s..........s", 13: "...sss........sss", 14: "....s..........s",
        16: "...sss........sss", 17: "....s..wwwwww..s", ...MUZZLE, 18: "........wwww",
      }, { s: "#2A2A33" });
      face(g, { mouth: false });
    },
  },
};

// 소개 한 줄에 맞춘 표정. 없으면 기본 점눈이다.
const LOOKS = {
  leopardcat: { eyes: "big", shine: true }, waterdeer: { eyes: "big", mouth: "flat" }, boar: { eyes: "brow" },
  squirrel: { mouth: "smile" }, redsquirrel: { eyes: "big", mouth: "teeth" }, hedgehog: { eyes: "happy", mouth: "grin" }, ladybug: { eyes: "wink", mouth: "smile" },
  snail: { eyes: "sleepy", mouth: "smile" }, mushroom: { eyes: "happy" }, hare: { eyes: "big", mouth: "teeth", shine: true }, caterpillar: { eyes: "happy", mouth: "smile" },
  ant: { mouth: "flat" }, pillbug: { eyes: "sleepy", mouth: "o" }, bushtit: { eyes: "big" }, weevil: { eyes: "wink", mouth: "tongue" },
  snake: { eyes: "tall", mouth: "tongue" }, magpie: { eyes: "happy" }, fox: { eyes: "wink", mouth: "smile" }, stagbeetle: { shine: true, mouth: "flat" },
  otter: { eyes: "line" }, roedeer: { eyes: "big", mouth: "o" }, bee: { eyes: "lash", mouth: "smile" }, butterfly: { eyes: "lash", mouth: "o" },
  firefly: { shine: true, mouth: "smile" }, rhinobeetle: { eyes: "brow", mouth: "flat" }, dragonfly: { eyes: "happy", mouth: "open" },
  snowrabbit: { mouth: "smile" }, cricket: { eyes: "line", mouth: "open" }, crane: { eyes: "big" }, bear: { mouth: "open" }, unicorn: { eyes: "happy", mouth: "smile" }, dragon: { eyes: "big", shine: true, mouth: "open" }, tiger: { eyes: "big", shine: true, mouth: "open" },
  mandarin: { eyes: "happy" }, kingfisher: { eyes: "tall", shine: true }, marten: { eyes: "wink", mouth: "smile" }, oriole: { shine: true },
  goldsquirrel: { eyes: "gem", iris: "#E0742E", mouth: "smile" }, whitedeer: { eyes: "gem", iris: "#3FB4F0", mouth: "dot" }, axolotl: { eyes: "gem", iris: "#C04E8C", mouth: "smile" },
};

const TIER = Object.fromEntries(FRIENDS.map(([, rarity, season, , key]) => [key, { rarity, season }]));
// 노멀만 갈색 도토리이고, 레어부터는 친구마다 자기 색 도토리를 쓴다. 갈색과 헷갈리는 색은 쓰지 않는다.
// 레어는 탁한 자연색, 에픽은 도토리와 먼 쨍한 색으로 칠해 등급이 색으로 갈린다.
const BODY = {
  hedgehog: ["#FAF1E2", "#E9D9C1", "#BDAA8D", "#FFFFFF"], hare: ["#F4E4E6", "#E4C6CB", "#B9979D", "#FCF6F7"],
  bushtit: ["#FFFFFF", "#F0EEF1", "#C7C5CA", "#FFFFFF"], owl: ["#DDD8CF", "#B8B0A3", "#827A71", "#F4F0EA"],
  fox: ["#D99A7E", "#C06F58", "#894937", "#EECDBA"], flyingsquirrel: ["#ECECEC", "#CFCFCF", "#9A9A9A", "#FFFFFF"],
  otter: ["#BFCED2", "#92A5AC", "#62757C", "#E4ECEF"], roedeer: ["#EED7C1", "#DCB699", "#A47F61", "#F8ECE0"],
  tiger: ["#EBCA8C", "#D6A562", "#A07542", "#F6E8C7"], bear: ["#5A534E", "#403B37", "#282422", "#867F79"],
  bee: ["#FFF23A", "#F2E400", "#B8AC00", "#FFFAA0"], butterfly: ["#FFF2A8", "#FFE066", "#D9B23A", "#FFFFFF"],
  frog: ["#A8D86A", "#80B848", "#52862C", "#D8F2B0"], firefly: ["#5A62D8", "#3E46B0", "#262C78", "#8C94F0"],
  squirrel: ["#E1B690", "#CD9266", "#95623F", "#F5E2CA"], dragonfly: ["#F26B5B", "#D9443A", "#9C2A23", "#FFB0A0"],
  snowrabbit: ["#B8E6FF", "#7CCBFF", "#3A98E0", "#E6F6FF"], crane: ["#FFFFFF", "#EFF2F4", "#CCD2D9", "#FFFFFF"],
  mandarin: ["#E8CBAA", "#D1A680", "#A07150", "#F7E9D6"], kingfisher: ["#7FCFF2", "#3AA0DA", "#1F6EA8", "#C8EEFF"],
  marten: ["#B488FF", "#8A5CF0", "#5A30B0", "#DCC8FF"], oriole: ["#FFE860", "#F2CC30", "#C49A18", "#FFF6B0"],
  magpie: ["#6A88F0", "#2440B8", "#142878", "#9AB0FF"],
  leopardcat: ["#D8C8A8", "#BBA886", "#857458", "#EEE4CE"],
  boar: ["#A2968A", "#84786D", "#5A514A", "#C3B9B0"],
  waterdeer: ["#D8BCA0", "#BE9C7E", "#8A6C52", "#EEDCC8"],
};
// 에픽부터는 친구마다 어울리는 몸짓이 있다. draw 와 post 가 frame 번호를 보고 그림을 바꾼다.
function render(key, frame) {
  const s = SPRITES[key], g = emptyGrid();
  g.look = LOOKS[key];
  g.body = BODY[key] ?? ACORN;
  g.frame = frame;
  s.draw(g);
  let out = outline(g);
  for (const c of TIER_RINGS[TIER[key]?.rarity] ?? []) out = outline(out, c);
  return { body: g, out, post: typeof s.post === "function" ? s.post(frame) : s.post };
}
const frameAt = (o, t) => o.frames[(t >> (o.s.beat ?? 2)) % o.frames.length];
function drawSprite(canvas, key) {
  const s = SPRITES[key];
  const { rarity, season } = TIER[key] ?? {};
  canvas.width = canvas.height = N;
  const ctx = canvas.getContext("2d");
  const frames = Array.from({ length: s.frames ?? 1 }, (_, f) => render(key, f));
  if (rarity === "unique") { UNIQUES.push({ ctx, frames, s }); paintUnique(UNIQUES.at(-1), 0); return; }
  if (rarity === "epic") { EPICS.push({ ctx, frames, s, fx: SEASON_PAL[season] ?? ALL_SEASON_PAL }); paintEpic(EPICS.at(-1), 0); return; }
  const { out, post } = frames[0];
  if (post) stamp(out, post, s.pal);
  paint(ctx, out);
}
const paint = (ctx, out) => { ctx.clearRect(0, 0, N, N); out.forEach((row, y) => row.forEach((c, x) => { if (c) { ctx.fillStyle = c; ctx.fillRect(x, y, 1, 1); } })); };

// 유니크는 앱의 황금 도토리처럼 사선 빛이 몸통을 훑고, 둘레 광선이 돌고, 반짝이가 깜빡인다.
const UNIQUES = [];
const SHINE = { hi: "#FFF6D0", mid: "#F2C14E", pause: 20, step: 90 };
const SHINE_CYCLE = 2 * N + SHINE.pause;
const E = N - 1, F2 = N - 2, MID = [N / 2 - 1, N / 2];
const RAYS = [
  [[0, 0], [1, 1], [E, 0], [F2, 1], [0, E], [1, F2], [E, E], [F2, F2]],
  [...MID.flatMap(m => [[m, 0], [0, m], [E, m], [m, E]])],
];
function paintUnique(u, t) {
  const { body, out: base, post } = frameAt(u, t);
  const out = base.map(r => r.slice());
  const band = t % SHINE_CYCLE;
  body.forEach((row, y) => row.forEach((c, x) => {
    if (!c || c === BASE.k) return;
    const d = band - (x + y);
    if (d === 0 || d === 1) out[y][x] = SHINE.hi; else if (d === 3) out[y][x] = SHINE.mid;
  }));
  for (const [x, y] of RAYS[(t >> 3) % 2]) if (!out[y][x]) out[y][x] = SHINE.mid;
  if (post && (t >> 2) % 4 !== 3) stamp(out, post, u.s.pal);
  paint(u.ctx, out);
}
const EPICS = [];
const TWINKLE = 2;
function paintEpic(e, t) {
  const { out: base, post } = frameAt(e, t);
  const out = base.map(r => r.slice());
  if (post) stamp(out, post, e.s.pal);
  const { a, b } = e.fx;
  stamp(out, SEASON_FX, (t >> TWINKLE) % 2 ? { a: b, b: a } : e.fx);
  paint(e.ctx, out);
}
if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
  let t = 0;
  setInterval(() => { t++; UNIQUES.forEach(u => paintUnique(u, t)); EPICS.forEach(e => paintEpic(e, t)); }, SHINE.step);
}
// 앱이 깨는 도토리로 쓰는 첫 장면. 칸마다 색 문자열이고 빈칸은 null 이다.
const grid = key => render(key, 0).out;
return { drawSprite, grid, PAD, LINE: BASE.k, FRIENDS, RARITY };
})();
