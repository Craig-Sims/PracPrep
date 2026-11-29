/* =====================================================================
   ART: wardrobe items, faces and helpers. All drawn as SVG in the
   character's coordinate space (the drawing is 1086 x 1448).
   ===================================================================== */

const INK = "#161616";
const LW = 7;
const STROKE = `stroke="${INK}" stroke-width="${LW}" stroke-linejoin="round" stroke-linecap="round"`;
const VIEW = { x: 0, y: -90, w: 1086, h: 1580 };

/* ---- path helpers ------------------------------------------------ */
// Mirror a left-half outline (first and last points on the axis) into a full outline.
function sym(left, axis) {
  const mid = left.slice(1, -1).reverse().map(p => [2 * axis - p[0], p[1], p[2]]);
  return left.concat(mid);
}
// Smooth closed path through points. A third value of 1 marks a sharp corner.
function smooth(pts, closed = true, t = 0.18) {
  const n = pts.length;
  const P = i => pts[(i + n) % n];
  let d = `M${P(0)[0]} ${P(0)[1]}`;
  const last = closed ? n : n - 1;
  for (let i = 0; i < last; i++) {
    const p0 = P(i - 1), p1 = P(i), p2 = P(i + 1), p3 = P(i + 2);
    const sharp1 = p1[2] || (!closed && i === 0);
    const sharp2 = p2[2] || (!closed && i + 1 === n - 1);
    const c1 = sharp1 ? [p1[0], p1[1]] : [p1[0] + (p2[0] - p0[0]) * t, p1[1] + (p2[1] - p0[1]) * t];
    const c2 = sharp2 ? [p2[0], p2[1]] : [p2[0] - (p3[0] - p1[0]) * t, p2[1] - (p3[1] - p1[1]) * t];
    d += ` C${c1[0].toFixed(1)} ${c1[1].toFixed(1)} ${c2[0].toFixed(1)} ${c2[1].toFixed(1)} ${p2[0]} ${p2[1]}`;
  }
  return d + (closed ? " Z" : "");
}
const mirrorG = (axis, inner) => `<g transform="translate(${2 * axis},0) scale(-1,1)">${inner}</g>`;

/* ---- body outlines --------------------------------------------- */
const TEE_SHORT = sym([[542, 478], [500, 452, 1], [440, 462], [398, 482], [372, 510], [360, 540], [322, 648, 1], [400, 672, 1], [436, 590, 1], [416, 700], [404, 846, 1], [542, 862]], 542);
const TEE_LONG = sym([[542, 478], [500, 452, 1], [440, 462], [398, 482], [372, 510], [356, 560], [330, 640], [302, 720], [276, 780], [252, 822, 1], [322, 846, 1], [360, 760], [398, 676], [436, 590, 1], [416, 700], [404, 846, 1], [542, 862]], 542);
const PANTS = sym([[540, 790, 1], [402, 790, 1], [394, 880], [386, 1000], [374, 1150], [368, 1340, 1], [468, 1344, 1], [478, 1200], [496, 1060], [540, 962, 1]], 540);

function torsoSkin(skin) {
  const pts = sym([[542, 466], [448, 458], [428, 480], [422, 540], [432, 592, 1], [424, 700], [412, 812, 1], [542, 818]], 542);
  const side = `M432 592 C428 640 425 670 424 700 C420 740 416 780 412 812`;
  return `<path d="${smooth(pts)}" fill="${skin}"/>
    <path d="${side}" fill="none" ${STROKE}/>${mirrorG(542, `<path d="${side}" fill="none" ${STROKE}/>`)}`;
}
function thighSkin(skin, top) {
  const L = `M392 ${top} L541 ${top} L541 906 L527 966 L393 968 Z`;
  const lines = `<path d="M391 ${top} C392 900 393 940 393 968" fill="none" ${STROKE}/><path d="M538 908 C534 930 530 948 527 968" fill="none" ${STROKE}/>`;
  return `<path d="${L}" fill="${skin}"/>${mirrorG(540, `<path d="${L}" fill="${skin}"/>`)}${lines}${mirrorG(540, lines)}`;
}

/* ---- shoes ------------------------------------------------------ */
function pair(inner) { return inner + mirrorG(533, inner); }
const SHOE = [[376, 1348, 1], [452, 1346, 1], [462, 1400], [458, 1448, 1], [300, 1454, 1], [282, 1426], [294, 1400], [330, 1376], [364, 1362]];

/* ---- wardrobe --------------------------------------------------- */
// slot: top | bottom | full | feet | head | neck.  ok: appropriate for prac.
const WARDROBE = [
  { id: "shirt", slot: "top", name: "Collared shirt", ok: true, thumb: [300, 430, 480, 450],
    svg: () => `<path d="${smooth(TEE_SHORT)}" fill="#4A86D6" ${STROKE}/>
      <path d="M500 452 L470 500 L520 512 L542 478 L564 512 L614 500 L584 452" fill="#fff" ${STROKE}/>
      <path d="M542 500 L542 850" fill="none" ${STROKE}/>
      ${[560, 630, 700, 770].map(y => `<circle cx="556" cy="${y}" r="7" fill="#fff" stroke="${INK}" stroke-width="4"/>`).join("")}
      <path d="M450 580 h52 v46 h-52 z" fill="#3B73BF" ${STROKE}/>` },
  { id: "polo", slot: "top", name: "Polo shirt", ok: true, thumb: [300, 430, 480, 450],
    svg: () => `<path d="${smooth(TEE_SHORT)}" fill="#1F3A68" ${STROKE}/>
      <path d="M500 452 L486 490 L542 486 L598 490 L584 452 Q542 476 500 452 Z" fill="#F5B800" ${STROKE}/>
      <path d="M528 486 L528 570 L556 570 L556 486" fill="#1F3A68" ${STROKE}/>
      <circle cx="542" cy="512" r="5" fill="#fff"/><circle cx="542" cy="544" r="5" fill="#fff"/>
      <path d="M624 580 l10 20 22 3 -16 15 4 22 -20 -11 -20 11 4 -22 -16 -15 22 -3 z" fill="#F5B800" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
      <path d="M330 640 L398 662 M754 640 L686 662" stroke="#F5B800" stroke-width="8"/>` },
  { id: "jumper", slot: "top", name: "Knit jumper", ok: true, thumb: [230, 430, 620, 450],
    svg: () => `<path d="${smooth(TEE_LONG)}" fill="#E8A92C" ${STROKE}/>
      <path d="M500 452 Q542 500 584 452" fill="none" ${STROKE}/>
      <path d="M410 640 Q542 660 674 640 M410 670 Q542 690 674 670" fill="none" stroke="#1F3A68" stroke-width="10"/>
      <path d="M408 812 Q542 832 676 812" fill="none" stroke="${INK}" stroke-width="4"/>
      <path d="M266 800 L326 824 M818 800 L758 824" stroke="${INK}" stroke-width="4"/>` },
  { id: "slogan", slot: "top", name: "Slogan tee", ok: false, thumb: [300, 430, 480, 450],
    reaction: "Your shirt says SEND NAPS. Year 3 took it as an instruction. Nobody did any maths.",
    svg: () => `<path d="${smooth(TEE_SHORT)}" fill="#FF7AB8" ${STROKE}/>
      <path d="M500 452 Q542 500 584 452" fill="none" ${STROKE}/>
      <text x="542" y="640" text-anchor="middle" font-family="Impact, 'Arial Black', sans-serif" font-size="64" fill="#fff" stroke="${INK}" stroke-width="4" paint-order="stroke">SEND</text>
      <text x="542" y="710" text-anchor="middle" font-family="Impact, 'Arial Black', sans-serif" font-size="64" fill="#fff" stroke="${INK}" stroke-width="4" paint-order="stroke">NAPS</text>
      <text x="542" y="770" text-anchor="middle" font-size="44">😴</text>` },
  { id: "crop", slot: "top", name: "Crop top", ok: false, thumb: [380, 430, 330, 420],
    reaction: "Midriff Monday is not a school event. Your mentor has quietly handed you a cardigan.",
    svg: (c) => `${torsoSkin(c.skin)}
      <path d="M520 742 q8 10 0 18" fill="none" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>
      <path d="M460 462 L452 560 M624 462 L632 560" stroke="${INK}" stroke-width="7"/>
      <path d="${smooth(sym([[542, 566], [446, 556, 1], [434, 650, 1], [542, 664]], 542))}" fill="#7CE34B" ${STROKE}/>
      <text x="542" y="628" text-anchor="middle" font-family="Impact, 'Arial Black', sans-serif" font-size="46" fill="#161616">PARTY</text>` },
  { id: "swimsuit", slot: "full", name: "Swimsuit and goggles", ok: false, thumb: [360, 430, 360, 500],
    reaction: "Bold choice. The Year 3s are thrilled. The principal has requested a meeting. Possibly with a lawyer.",
    svg: (c) => `${torsoSkin(c.skin)}${thighSkin(c.skin, 846)}
      <defs><pattern id="sw" width="60" height="60" patternUnits="userSpaceOnUse"><rect width="60" height="60" fill="#1FB5C9"/><rect y="0" width="60" height="20" fill="#F5B800"/></pattern></defs>
      <path d="${smooth(sym([[542, 548], [498, 502], [486, 460, 1], [458, 460, 1], [446, 540], [436, 594], [424, 700], [414, 800], [404, 862, 1], [470, 882], [528, 904], [542, 906, 1]], 542))}" fill="url(#sw)" ${STROKE}/>
      <path d="M392 168 Q540 150 688 168" fill="none" stroke="#1F3A68" stroke-width="14"/>
      <ellipse cx="470" cy="168" rx="46" ry="34" fill="#9FE3FF" ${STROKE}/>
      <ellipse cx="610" cy="168" rx="46" ry="34" fill="#9FE3FF" ${STROKE}/>
      <path d="M516 168 h48" ${STROKE}/>` },
  { id: "chinos", slot: "bottom", name: "Chinos", ok: true, thumb: [330, 770, 420, 600],
    svg: () => `<path d="${smooth(PANTS)}" fill="#C9A66B" ${STROKE}/>
      <path d="M402 820 L678 820" stroke="${INK}" stroke-width="5"/>
      <path d="M540 820 L540 900" stroke="${INK}" stroke-width="5"/>
      <path d="M430 850 Q460 880 478 850 M650 850 Q620 880 602 850" fill="none" stroke="${INK}" stroke-width="5"/>` },
  { id: "skirt", slot: "bottom", name: "Knee-length skirt", ok: true, thumb: [320, 770, 440, 380],
    svg: () => `<path d="M404 792 L676 792 L724 1104 Q540 1136 356 1104 Z" fill="#1F3A68" ${STROKE}/>
      <path d="M404 822 L676 822" stroke="#F5B800" stroke-width="6"/>
      <path d="M470 840 L446 1110 M540 840 L540 1120 M610 840 L634 1110" stroke="#2D4F8A" stroke-width="5"/>` },
  { id: "hotpants", slot: "bottom", name: "Hot pants", ok: false, thumb: [360, 770, 360, 220],
    reaction: "The school dress code has been printed, highlighted and left on your desk. Twice.",
    svg: (c) => `${thighSkin(c.skin, 852)}
      <path d="M402 792 L678 792 L688 868 Q610 878 541 902 Q470 878 392 868 Z" fill="#5B8FD9" ${STROKE}/>
      <path d="M402 822 L678 822" stroke="${INK}" stroke-width="5"/>
      <path d="M398 864 l10 12 8 -10 8 12 8 -10 M682 864 l-10 12 -8 -10 -8 12 -8 -10" fill="none" stroke="#fff" stroke-width="4"/>` },
  { id: "pjs", slot: "bottom", name: "Duck pyjama pants", ok: false, thumb: [330, 770, 420, 600],
    reaction: "Ducks are adorable. Pyjamas at work are not. You look like you've wandered in from a sleepover.",
    svg: () => `<defs><pattern id="duck" width="90" height="90" patternUnits="userSpaceOnUse"><rect width="90" height="90" fill="#A9D4FF"/><circle cx="40" cy="50" r="16" fill="#F5B800"/><circle cx="54" cy="36" r="10" fill="#F5B800"/><path d="M62 36 l10 3 -10 3z" fill="#E8761C"/><circle cx="56" cy="34" r="2" fill="#161616"/></pattern></defs>
      <path d="${smooth(PANTS)}" fill="url(#duck)" ${STROKE}/>
      <path d="M402 812 L678 812" stroke="${INK}" stroke-width="5"/>
      <path d="M520 812 q-6 40 -20 50 M560 812 q6 40 20 50" fill="none" stroke="#fff" stroke-width="6"/>` },
  { id: "sneakers", slot: "feet", name: "Sneakers", ok: true, thumb: [250, 1290, 590, 190],
    svg: () => pair(`<path d="${smooth(SHOE)}" fill="#FFFFFF" ${STROKE}/>
      <path d="M284 1426 L460 1424 L458 1448 L300 1454 Z" fill="#2F6FDE" ${STROKE}/>
      <path d="M340 1378 L366 1398 M360 1366 L386 1386 M384 1356 L408 1374" stroke="${INK}" stroke-width="5"/>`) },
  { id: "leather", slot: "feet", name: "Leather shoes", ok: true, thumb: [250, 1290, 590, 190],
    svg: () => pair(`<path d="${smooth(SHOE)}" fill="#3A2418" ${STROKE}/>
      <path d="M300 1410 Q320 1396 350 1398" fill="none" stroke="#fff" stroke-width="6" opacity=".7"/>
      <path d="M282 1430 L460 1430" stroke="${INK}" stroke-width="5"/>`) },
  { id: "stilettos", slot: "feet", name: "Stilettos", ok: false, thumb: [230, 1290, 630, 210],
    reaction: "Fire drill in 3, 2, 1... You are now lying on the oval. The Year 2s are stepping over you.",
    svg: () => pair(`<path d="${smooth([[392, 1380, 1], [450, 1372, 1], [458, 1418, 1], [460, 1486, 1], [448, 1486, 1], [438, 1434, 1], [330, 1446], [260, 1452, 1], [302, 1412], [352, 1388]])}" fill="#E0389A" ${STROKE}/>
      <path d="M378 1342 L452 1340" stroke="#E0389A" stroke-width="12" stroke-linecap="round"/><path d="M378 1342 L452 1340" stroke="${INK}" stroke-width="3" fill="none"/>`) },
  { id: "thongs", slot: "feet", name: "Thongs", ok: false, thumb: [250, 1290, 590, 190],
    reaction: "Closed-in shoes are a safety requirement. Also, a Year 1 just stood on your toe. It hurt.",
    svg: () => pair(`<path d="M280 1432 Q370 1440 462 1430 L462 1456 Q370 1466 286 1458 Z" fill="#F5B800" ${STROKE}/>
      <path d="M326 1410 L376 1384 L436 1392" fill="none" stroke="#1F3A68" stroke-width="12" stroke-linecap="round"/>`) },
  { id: "uggs", slot: "feet", name: "Ugg boots", ok: false, thumb: [250, 1180, 590, 300],
    reaction: "Cosy? Yes. Your mentor said \"I love that you're comfortable\" in a voice that means no.",
    svg: () => pair(`<path d="${smooth([[362, 1214, 1], [470, 1214, 1], [468, 1330], [462, 1448, 1], [296, 1454, 1], [280, 1424], [298, 1394], [352, 1362], [362, 1320]])}" fill="#C79A63" ${STROKE}/>
      <path d="${smooth([[352, 1196], [416, 1186], [480, 1196], [484, 1234], [416, 1244], [348, 1234]])}" fill="#FFF3DC" ${STROKE}/>`) },
  { id: "sunhat", slot: "head", name: "Wide-brim hat", ok: true, thumb: [190, -90, 700, 260],
    svg: () => `<ellipse cx="538" cy="116" rx="330" ry="54" fill="#C9B27C" ${STROKE}/>
      <path d="M384 116 C380 -30 696 -30 692 116 Z" fill="#C9B27C" ${STROKE}/>
      <path d="M386 86 C470 100 610 100 690 86 L692 112 C610 124 470 124 384 112 Z" fill="#1F3A68" ${STROKE}/>` },
  { id: "partyhat", slot: "head", name: "Party hat", ok: false, thumb: [420, -110, 240, 210],
    reaction: "There is no party. There is only Year 9 maths.",
    svg: () => `<path d="M470 76 L540 -64 L612 76 Z" fill="#FF7AB8" ${STROKE}/>
      <path d="M500 16 L580 16 M486 46 L596 46" stroke="#F5B800" stroke-width="12"/>
      <circle cx="540" cy="-70" r="22" fill="#F5B800" ${STROKE}/>` },
  { id: "headphones", slot: "head", name: "Huge headphones", ok: false, thumb: [280, -60, 520, 460],
    reaction: "You can't hear the students. Honestly, that's the only upside.",
    svg: () => `<path d="M352 300 C330 -40 750 -40 728 300" fill="none" stroke="${INK}" stroke-width="40" stroke-linecap="round"/>
      <path d="M352 300 C330 -40 750 -40 728 300" fill="none" stroke="#E0389A" stroke-width="24" stroke-linecap="round"/>
      <rect x="320" y="238" width="86" height="134" rx="34" fill="#E0389A" ${STROKE}/>
      <rect x="676" y="238" width="86" height="134" rx="34" fill="#E0389A" ${STROKE}/>` },
  { id: "lanyard", slot: "neck", name: "School lanyard", ok: true, thumb: [440, 430, 200, 340],
    svg: () => `<path d="M506 456 L528 640 M578 456 L556 640" stroke="#2F6FDE" stroke-width="12" stroke-linecap="round"/>
      <rect x="496" y="636" width="92" height="112" rx="10" fill="#fff" ${STROKE}/>
      <rect x="496" y="636" width="92" height="26" rx="6" fill="#2F6FDE" stroke="${INK}" stroke-width="5"/>
      <circle cx="542" cy="694" r="18" fill="#E8C9A6" stroke="${INK}" stroke-width="4"/>
      <path d="M516 730 h52" stroke="${INK}" stroke-width="5"/>` },
  { id: "bling", slot: "neck", name: "Gold chain", ok: false, thumb: [440, 430, 200, 300],
    reaction: "It clanks every time you write on the board. Year 7 now calls you \"Big Bling\". It will follow you forever.",
    svg: () => `<path d="M500 458 Q510 600 542 640 Q574 600 584 458" fill="none" stroke="${INK}" stroke-width="24" stroke-linecap="round"/>
      <path d="M500 458 Q510 600 542 640 Q574 600 584 458" fill="none" stroke="#F5B800" stroke-width="14" stroke-linecap="round" stroke-dasharray="14 8"/>
      <circle cx="542" cy="672" r="44" fill="#F5B800" ${STROKE}/>
      <text x="542" y="694" text-anchor="middle" font-family="Impact, 'Arial Black', sans-serif" font-size="60" fill="${INK}">$</text>` }
];
const SLOT_ORDER = ["bottom", "top", "full", "neck", "feet", "head"];
const SLOT_LABELS = { top: "Tops", bottom: "Bottoms", full: "Tops", feet: "Shoes", head: "Hats and extras", neck: "Hats and extras" };

function outfitSVG(outfit, ctx) {
  return SLOT_ORDER.map(s => outfit[s] ? WARDROBE.find(w => w.id === outfit[s]).svg(ctx) : "").join("");
}

/* ---- faces for other characters -------------------------------- */
// expressions: neutral, happy, shocked, horrified, unimpressed
function face(who, expr = "neutral") {
  const looks = {
    mentor:     { skin: "#D9A27A", hair: "#7A7A7A", extra: "glasses", hairStyle: "bun", top: "#2F6FDE" },
    supervisor: { skin: "#8D5A3B", hair: "#1E1A18", extra: "bowtie", hairStyle: "short", top: "#1F3A68" },
    student:    { skin: "#F2C9A0", hair: "#B5651D", extra: "none", hairStyle: "pony", top: "#F5B800" },
    phone:      null
  };
  if (who === "phone") return phoneSVG(expr);
  const L = looks[who] || looks.mentor;
  const s = `stroke="${INK}" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"`;
  let hairBack = "", hairFront = "";
  if (L.hairStyle === "bun") {
    hairBack = `<circle cx="120" cy="34" r="28" fill="${L.hair}" ${s}/>`; hairFront = `<path d="M48 108 C36 40 204 40 192 108 C176 76 136 66 120 80 C104 66 64 76 48 108 Z" fill="${L.hair}" ${s}/>`;
  } else if (L.hairStyle === "short") {
    hairFront = `<path d="M52 96 C48 36 192 36 188 96 C170 66 70 66 52 96 Z" fill="${L.hair}" ${s}/>`;
  } else {
    hairBack = `<path d="M188 80 C230 100 226 170 200 190 C210 150 200 120 186 104 Z" fill="${L.hair}" ${s}/>`;
    hairFront = `<path d="M50 104 C40 30 200 30 190 104 C160 64 100 90 50 104 Z" fill="${L.hair}" ${s}/>`;
  }
  const eyes = {
    neutral:     { r: 22, p: 7,  py: 0, lid: false },
    happy:       { r: 22, p: 8,  py: 0, lid: false, smile: true },
    shocked:     { r: 27, p: 5,  py: 0, lid: false },
    horrified:   { r: 28, p: 4,  py: -4, lid: false },
    unimpressed: { r: 22, p: 7,  py: 4, lid: true }
  }[expr];
  const eye = (cx) => eyes.smile
    ? `<path d="M${cx - 18} 118 Q${cx} 98 ${cx + 18} 118" fill="none" ${s}/>`
    : `<circle cx="${cx}" cy="116" r="${eyes.r}" fill="#fff" ${s}/><circle cx="${cx}" cy="${116 + eyes.py}" r="${eyes.p}" fill="${INK}"/>` +
      (eyes.lid ? `<path d="M${cx - eyes.r} 112 L${cx + eyes.r} 112 L${cx + eyes.r} ${116 - eyes.r} L${cx - eyes.r} ${116 - eyes.r} Z" fill="${L.skin}"/><path d="M${cx - eyes.r} 112 L${cx + eyes.r} 112" ${s}/>` : "");
  const brows = {
    neutral: `<path d="M74 82 L106 80 M134 80 L166 82" ${s}/>`,
    happy: `<path d="M72 80 Q90 68 108 78 M132 78 Q150 68 168 80" fill="none" ${s}/>`,
    shocked: `<path d="M72 74 Q90 60 108 70 M132 70 Q150 60 168 74" fill="none" ${s}/>`,
    horrified: `<path d="M72 82 L108 70 M132 70 L168 82" ${s}/>`,
    unimpressed: `<path d="M74 86 L106 86 M134 76 Q150 66 166 78" fill="none" ${s}/>`
  }[expr];
  const mouth = {
    neutral: `<path d="M100 172 Q120 180 140 172" fill="none" ${s}/>`,
    happy: `<path d="M88 160 Q120 204 152 160 Z" fill="#fff" ${s}/>`,
    shocked: `<ellipse cx="120" cy="176" rx="16" ry="20" fill="#5a1d1d" ${s}/>`,
    horrified: `<path d="M84 186 Q96 160 108 176 Q120 160 132 176 Q144 160 156 186 Z" fill="#5a1d1d" ${s}/>`,
    unimpressed: `<path d="M98 176 L142 172" ${s}/>`
  }[expr];
  const glasses = L.extra === "glasses" ? `<circle cx="90" cy="116" r="30" fill="none" stroke="${INK}" stroke-width="5"/><circle cx="150" cy="116" r="30" fill="none" stroke="${INK}" stroke-width="5"/><path d="M120 114 h0" ${s}/>` : "";
  const sweat = expr === "horrified" || expr === "shocked" ? `<path d="M190 70 q12 20 0 30 q-12 -10 0 -30 Z" fill="#9FE3FF" ${s}/>` : "";
  const body = `<path d="M40 240 C40 200 70 196 120 196 C170 196 200 200 200 240 Z" fill="${L.top}" ${s}/>` +
    (L.extra === "bowtie" ? `<path d="M100 206 L120 216 L140 206 L140 230 L120 220 L100 230 Z" fill="#F5B800" ${s}/>` : "");
  return `<svg viewBox="0 0 240 240" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${hairBack}${body}
    <circle cx="120" cy="120" r="76" fill="${L.skin}" ${s}/>
    <circle cx="44" cy="124" r="14" fill="${L.skin}" ${s}/><circle cx="196" cy="124" r="14" fill="${L.skin}" ${s}/>
    <circle cx="120" cy="120" r="72" fill="${L.skin}"/>
    ${hairFront}${brows}${eye(90)}${eye(150)}${glasses}
    <path d="M118 136 q10 10 0 16" fill="none" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>${mouth}${sweat}</svg>`;
}
function phoneSVG(expr) {
  const emoji = { happy: "😊", shocked: "😬", horrified: "😱", unimpressed: "😐", neutral: "✉️" }[expr] || "✉️";
  return `<svg viewBox="0 0 240 240" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <rect x="62" y="14" width="116" height="212" rx="22" fill="#1F3A68" stroke="${INK}" stroke-width="6"/>
    <rect x="74" y="36" width="92" height="160" rx="8" fill="#EAF2FF" stroke="${INK}" stroke-width="4"/>
    <text x="120" y="136" text-anchor="middle" font-size="64">${emoji}</text>
    <circle cx="120" cy="210" r="8" fill="#fff"/></svg>`;
}
