/* =====================================================================
   ENGINE
   ===================================================================== */
const $ = (sel, el = document) => el.querySelector(sel);
const $$ = (sel, el = document) => [...el.querySelectorAll(sel)];
const app = document.getElementById("app");
const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const draftTag = on => (on && CONFIG.showDraftTags) ? `<span class="draft">Draft: check handbook</span>` : "";

const SKINS = [
  { name: "Light", hex: "#FBDCC4" }, { name: "Light medium", hex: "#EFBE95" }, { name: "Medium", hex: "#F7AA6C" },
  { name: "Tan", hex: "#C98A5A" }, { name: "Brown", hex: "#8D5A3B" }, { name: "Deep brown", hex: "#5C3A28" }
];
const HAIRS = [
  { name: "Black", hex: "#1E1A18" }, { name: "Dark brown", hex: "#371C12" }, { name: "Brown", hex: "#6B4226" },
  { name: "Auburn", hex: "#9A4A22" }, { name: "Blonde", hex: "#D9B266" }, { name: "Grey", hex: "#A8A39D" },
  { name: "Blue", hex: "#3D6FB6" }, { name: "Pink", hex: "#E58BB8" }
];

/* ---- saved progress ------------------------------------------- */
const SAVE_KEY = "pracReady.v1";
let state = { look: { skin: "#F7AA6C", hair: "#371C12" }, done: {}, stars: {}, outfit: null, started: false };
try { const s = JSON.parse(localStorage.getItem(SAVE_KEY)); if (s) state = Object.assign(state, s); } catch (e) {}
function save() { try { localStorage.setItem(SAVE_KEY, JSON.stringify(state)); } catch (e) {} }

/* ---- character recolouring ------------------------------------ */
let BASE = null, MAP = null, CW = 0, CH = 0;
const lookCache = {};
function loadImg(src) { return new Promise((res, rej) => { const i = new Image(); i.onload = () => res(i); i.onerror = rej; i.src = src; }); }
async function initArt() {
  const [a, b] = await Promise.all([loadImg(ASSETS.character), loadImg(ASSETS.map)]);
  CW = a.width; CH = a.height;
  const grab = img => { const c = document.createElement("canvas"); c.width = CW; c.height = CH; const x = c.getContext("2d"); x.drawImage(img, 0, 0); return x.getImageData(0, 0, CW, CH); };
  BASE = grab(a); MAP = grab(b);
}
const hex2rgb = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
function charCanvas(look = state.look, noHair = false) {
  const key = look.skin + look.hair + noHair;
  if (lookCache[key]) return lookCache[key];
  const S0 = [247, 170, 108], H0 = [55, 28, 18], S1 = hex2rgb(look.skin), H1 = hex2rgb(look.hair);
  const dS = S1.map((v, i) => v - S0[i]), dH = H1.map((v, i) => v - H0[i]);
  const c = document.createElement("canvas"); c.width = CW; c.height = CH;
  const x = c.getContext("2d"), out = x.createImageData(CW, CH);
  const b = BASE.data, m = MAP.data, o = out.data;
  for (let p = 0; p < b.length; p += 4) {
    const st = m[p] / 200, ht = m[p + 1] / 180;
    o[p] = b[p] + st * dS[0] + ht * dH[0];
    o[p + 1] = b[p + 1] + st * dS[1] + ht * dH[1];
    o[p + 2] = b[p + 2] + st * dS[2] + ht * dH[2];
    o[p + 3] = noHair && m[p + 2] > 128 ? 0 : b[p + 3];
  }
  x.putImageData(out, 0, 0);
  lookCache[key] = { canvas: c, url: c.toDataURL("image/png") };
  return lookCache[key];
}
function charSVG(outfit = {}, opts = {}) {
  const vb = opts.viewBox || `${VIEW.x} ${VIEW.y} ${VIEW.w} ${VIEW.h}`;
  return `<svg class="char ${opts.cls || ""}" viewBox="${vb}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${esc(opts.label || "Your character")}">
    <image href="${charCanvas(state.look, coversHair(outfit)).url}" x="0" y="0" width="1086" height="1448"/>${facialSVG(state.look)}${outfitSVG(outfit, { skin: state.look.skin })}</svg>`;
}
const coversHair = o => !!(o && o.head && (WARDROBE.find(w => w.id === o.head) || {}).covers);
const youHead = () => charSVG({}, { viewBox: "250 0 580 580", label: "You" });
const speakerSVG = (who, expr) => who === "you" ? youHead() : face(who, expr);

/* ---- drag helper (mouse + touch) ------------------------------- */
function draggable(el, { ghost, onDrop, onTap, onMove }) {
  el.addEventListener("pointerdown", e => {
    if (e.button !== undefined && e.button !== 0) return;
    const sx = e.clientX, sy = e.clientY; let g = null, moved = false;
    el.setPointerCapture?.(e.pointerId);
    const move = ev => {
      if (!moved && Math.hypot(ev.clientX - sx, ev.clientY - sy) < 8) return;
      if (!moved) { moved = true; g = ghost ? ghost() : el.cloneNode(true); g.classList.add("ghost"); document.body.appendChild(g); }
      g.style.left = ev.clientX + "px"; g.style.top = ev.clientY + "px";
      onMove && onMove(ev.clientX, ev.clientY);
    };
    const up = ev => {
      el.removeEventListener("pointermove", move); el.removeEventListener("pointerup", up); el.removeEventListener("pointercancel", up);
      if (g) g.remove();
      if (moved) onDrop && onDrop(ev.clientX, ev.clientY); else onTap && onTap();
    };
    el.addEventListener("pointermove", move); el.addEventListener("pointerup", up); el.addEventListener("pointercancel", up);
  });
  el.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); onTap && onTap(); } });
}
const hit = (el, x, y) => { const r = el.getBoundingClientRect(); return x >= r.left && x <= r.right && y >= r.top && y <= r.bottom; };

/* ---- feedback panel ------------------------------------------- */
function feedback({ good, who = "mentor", expr, title, lines = [], why, next, nextLabel = "Next" }) {
  const wrap = document.createElement("div");
  wrap.className = "fb-wrap";
  wrap.innerHTML = `<div class="fb ${good ? "good" : "bad"}" role="dialog" aria-live="assertive">
    <div class="fb-head"><div class="avatar">${speakerSVG(who, expr || (good ? "happy" : "horrified"))}</div>
      <div class="fb-badge"><span class="ico">${good ? "✓" : "✗"}</span>${esc(title || (good ? "Nailed it!" : "Oh no."))}</div></div>
    ${lines.length === 1 ? `<p style="font-size:18px">${esc(lines[0])}</p>` : `<ul>${lines.map(l => `<li>${esc(l)}</li>`).join("")}</ul>`}
    ${why ? `<div class="why"><b>Why it matters:</b> ${esc(why)}</div>` : ""}
    <div class="row" style="justify-content:flex-end"><button class="btn blue">${esc(nextLabel)} →</button></div></div>`;
  document.body.appendChild(wrap);
  const b = $("button", wrap); b.focus();
  b.onclick = () => { wrap.remove(); next && next(); };
}

function confetti(n = 90) {
  const cols = ["#2F6FDE", "#F5B800", "#1F3A68", "#FF7AB8", "#fff"];
  for (let i = 0; i < n; i++) {
    const d = document.createElement("div"); d.className = "confetti";
    d.style.left = Math.random() * 100 + "vw"; d.style.background = cols[i % cols.length];
    d.style.border = "2px solid #161616"; d.style.animationDuration = (1.8 + Math.random() * 1.8) + "s";
    d.style.animationDelay = Math.random() * .5 + "s";
    document.body.appendChild(d); setTimeout(() => d.remove(), 4500);
  }
}


/* ---- save info post-it ---------------------------------------- */
function saveNote() {
  return `<aside class="postit" aria-label="How saving works"><b>📌 Heads up: how saving works</b>
    <ul><li>Your progress saves on <b>this device and browser only</b>. Switch devices and you start again.</li>
    <li>Private or incognito windows forget everything when you close them.</li>
    <li>Clearing your browser data wipes your progress.</li>
    <li>Leave halfway through a stage and you'll restart that stage. Finished stages stay done.</li>
    <li>Nothing is sent to your uni. Your certificate is your proof, so download it!</li></ul></aside>`;
}

/* =====================================================================
   SCREENS
   ===================================================================== */
const GOOD_OUTFIT = { top: "shirt", bottom: "chinos", feet: "sneakers", badge: "lanyard" };

function titleScreen() {
  app.innerHTML = `<div class="title-wrap">
    <h1 class="logo">Prac <span>Ready!</span></h1>
    <div class="tagline">${esc(CONFIG.tagline)}</div>
    <div class="hero">${charSVG(state.outfit || GOOD_OUTFIT, { label: "A very prac-ready pre-service teacher" })}</div>
    <div class="row" style="justify-content:center">
      <button class="btn big blue" id="go">${state.started ? "Continue" : "Start"} →</button>
    </div>
    ${saveNote()}
    <p class="muted" style="max-width:480px">Four stages: before prac, during prac, the supervisor visit and after prac. Get every stage 100% right to earn your Prac Ready certificate. Replay as many times as you like.</p>
  </div>`;
  $("#go").onclick = () => state.started ? mapScreen() : creatorScreen();
}

function creatorScreen() {
  const draw = () => {
    app.innerHTML = `<div class="topbar"><span class="stage-name">Make your character</span></div>
    <div class="creator">
      <div class="card">${charSVG({}, { label: "Your character" })}</div>
      <div class="card">
        <h2>Who's going on prac?</h2>
        <p class="muted">Pick a look. You can change it any time from the map.</p>
        <h3 style="font-size:18px;margin-top:14px">Skin tone</h3>
        <div class="swatches" id="skins">${SKINS.map(s => `<button class="sw" style="background:${s.hex}" aria-label="${s.name}" aria-pressed="${s.hex === state.look.skin}" data-v="${s.hex}"></button>`).join("")}</div>
        <h3 style="font-size:18px;margin-top:14px">Hair colour</h3>
        <div class="swatches" id="hairs">${HAIRS.map(s => `<button class="sw" style="background:${s.hex}" aria-label="${s.name}" aria-pressed="${s.hex === state.look.hair}" data-v="${s.hex}"></button>`).join("")}</div>
        <h3 style="font-size:18px;margin-top:14px">Facial hair</h3>
        <div class="row" id="facial">${FACIAL.map(f => `<button class="pill" aria-pressed="${(state.look.facial || "None") === f}" data-v="${f}">${f}</button>`).join("")}</div>
        <p class="muted" style="margin-top:16px">Yes, you're in your undies. Getting dressed is Stage 1.</p>
        <button class="btn big blue" id="done" style="margin-top:6px">Looking good →</button>
      </div></div>`;
    $$("#skins .sw").forEach(b => b.onclick = () => { state.look.skin = b.dataset.v; save(); draw(); });
    $$("#hairs .sw").forEach(b => b.onclick = () => { state.look.hair = b.dataset.v; save(); draw(); });
    $$("#facial .pill").forEach(b => b.onclick = () => { state.look.facial = b.dataset.v; save(); draw(); });
    $("#done").onclick = () => { state.started = true; save(); mapScreen(); };
  };
  draw();
}

function mapScreen() {
  const allStars = STAGES.every(s => state.stars[s.id]);
  app.innerHTML = `<div class="center"><h1 class="logo" style="font-size:clamp(36px,8vw,56px)">Prac <span>Ready!</span></h1>
    <div class="progress-strip" aria-label="Stars earned">${STAGES.map(s => state.stars[s.id] ? "⭐" : "☆").join("")}</div>
    <p class="muted">${allStars ? "All four stars. You're officially Prac Ready." : "Earn a star by getting a stage 100% right. Four stars unlocks your certificate."}</p></div>
    <div class="map">${STAGES.map((s, i) => {
      const unlocked = i === 0 || state.done[STAGES[i - 1].id];
      const status = state.stars[s.id] ? "⭐" : state.done[s.id] ? "🔁" : unlocked ? "▶️" : "🔒";
      return `<button class="card stage-card" data-i="${i}" ${unlocked ? "" : "disabled"} aria-label="Stage ${i + 1}: ${esc(s.title)}">
        <span class="stage-num">${i + 1}</span><span><h3>${esc(s.title)}</h3><span class="muted">${esc(s.subtitle)} · ${s.levels.length} challenges${state.done[s.id] && !state.stars[s.id] ? " · replay for 100%" : ""}</span></span>
        <span class="status">${status}</span></button>`;
    }).join("")}</div>
    <div class="row" style="justify-content:center;margin-top:22px">
      ${allStars ? `<button class="btn big" id="cert">🏆 Get my certificate</button>` : ""}
      <button class="btn white small" id="look">Change my look</button>
      <button class="btn white small" id="home">Title screen</button>
    </div>
    ${saveNote()}
    <div class="center" style="margin-top:18px"><button class="linkbtn" id="reset">Reset all progress</button></div>`;
  $$(".stage-card").forEach(b => b.onclick = () => startStage(+b.dataset.i));
  $("#look").onclick = creatorScreen;
  $("#home").onclick = titleScreen;
  if (allStars) $("#cert").onclick = certScreen;
  const r = $("#reset"); let armed = false;
  r.onclick = () => {
    if (!armed) { armed = true; r.textContent = "Tap again to really reset everything"; return; }
    state = { look: state.look, done: {}, stars: {}, outfit: null, started: true }; save(); mapScreen();
  };
  window.scrollTo(0, 0);
}

/* ---- stage runner --------------------------------------------- */
let run = null;
function startStage(i) { run = { si: i, li: 0, results: [] }; renderLevel(); }
function levelDone(correct) { run.results.push(correct); run.li++; run.li < STAGES[run.si].levels.length ? renderLevel() : stageEnd(); }

function chrome(level) {
  const st = STAGES[run.si];
  return `<div class="topbar">
    <button class="btn white small" id="back" aria-label="Back to map">← Map</button>
    <span class="stage-name">Stage ${run.si + 1}: ${esc(st.title)}</span>
    <span class="dots" aria-label="Challenge ${run.li + 1} of ${st.levels.length}">${st.levels.map((_, i) => `<span class="dot ${i < run.li ? "done" : i === run.li ? "now" : ""}"></span>`).join("")}</span></div>
    <div class="level-title">${esc(level.title)}${draftTag(level.draft)}</div>`;
}
function renderLevel() {
  const level = STAGES[run.si].levels[run.li];
  ({ choice: choiceLevel, dressup: dressLevel, sort: sortLevel, sequence: seqLevel })[level.type](level);
  $("#back").onclick = mapScreen;
  window.scrollTo(0, 0);
}

/* ---- choice --------------------------------------------------- */
function choiceLevel(L) {
  const p = PEOPLE[L.speaker] || PEOPLE.mentor;
  const opts = shuffle(L.options);
  app.innerHTML = chrome(L) + `
    <div class="scene"><div class="avatar">${speakerSVG(L.speaker, "neutral")}</div>
      <div style="flex:1"><div class="who">${esc(p.name)}${p.role ? ", " + esc(p.role) : ""}</div><div class="bubble">${esc(L.prompt)}</div></div></div>
    <div class="options">${opts.map((o, i) => `<button class="opt" data-i="${i}">${esc(o.text)}</button>`).join("")}</div>`;
  $$(".opt").forEach(b => b.onclick = () => {
    const o = opts[+b.dataset.i];
    $$(".opt").forEach(x => x.disabled = true);
    b.classList.add(o.correct ? "picked-good" : "picked-bad");
    const reactor = L.speaker === "you" || L.speaker === "phone" ? (L.speaker === "phone" ? "phone" : "mentor") : L.speaker;
    setTimeout(() => feedback({ good: o.correct, who: reactor, expr: o.face, lines: [o.reaction], why: L.why, next: () => levelDone(o.correct) }), 250);
  });
}

/* ---- dress-up ------------------------------------------------- */
function dressLevel(L) {
  const outfit = {};
  const groups = [["Tops", ["top", "full"]], ["Bottoms", ["bottom"]], ["Shoes", ["feet"]], ["Headwear and extras", ["head", "neck", "tie", "badge", "face", "eyes", "undies"]]];
  const inGroup = (w, slots) => slots.includes(w.slot);
  const thumb = w => `<svg viewBox="${w.thumb.join(" ")}" xmlns="http://www.w3.org/2000/svg">${w.thumbSvg || w.svg({ skin: state.look.skin })}</svg>`;
  app.innerHTML = chrome(L) + `<p>${esc(L.prompt)}</p>
    <div class="dress">
      <div class="mirror" id="mirror"></div>
      <div class="wardrobe">${groups.map(([label, slots]) => `<h4>${label}</h4><div class="items">${shuffle(WARDROBE.filter(w => inGroup(w, slots))).map(w =>
        `<div class="item" tabindex="0" role="button" data-id="${w.id}" aria-label="${esc(w.name)}">${thumb(w)}${esc(w.name)}</div>`).join("")}</div>`).join("")}
        <div class="row" style="margin-top:18px">
          <button class="btn white small" id="clear">Undress</button>
          <button class="btn big blue" id="go">Head to school →</button></div></div></div>`;
  const mirror = $("#mirror");
  const paint = (cls = "") => {
    mirror.innerHTML = charSVG(outfit, { cls, label: "You, getting dressed" });
    $$(".item").forEach(el => el.classList.toggle("on", Object.values(outfit).includes(el.dataset.id)));
  };
  const wear = id => {
    const w = WARDROBE.find(x => x.id === id);
    if (outfit[w.slot] === id) { delete outfit[w.slot]; return paint(); }
    if (w.slot === "full") { delete outfit.top; delete outfit.bottom; }
    if (w.slot === "top" || w.slot === "bottom") delete outfit.full;
    if (w.slot === "head" || w.slot === "neck") { /* one hat and one neck item */ }
    outfit[w.slot] = id; paint("cheer");
  };
  $$(".item").forEach(el => draggable(el, {
    ghost: () => { const g = document.createElement("div"); g.innerHTML = thumb(WARDROBE.find(w => w.id === el.dataset.id)); return g; },
    onMove: (x, y) => mirror.classList.toggle("drop-hot", hit(mirror, x, y)),
    onDrop: (x, y) => { mirror.classList.remove("drop-hot"); if (hit(mirror, x, y)) wear(el.dataset.id); },
    onTap: () => wear(el.dataset.id)
  }));
  $("#clear").onclick = () => { Object.keys(outfit).forEach(k => delete outfit[k]); paint(); };
  $("#go").onclick = () => {
    const worn = Object.values(outfit).map(id => WARDROBE.find(w => w.id === id));
    const bad = worn.filter(w => !w.ok);
    const lines = bad.map(w => `${w.name}: ${w.reaction}`);
    if (!(outfit.top || outfit.full) || !(outfit.bottom || outfit.full))
      lines.unshift("You've turned up in your underwear. The front office has called security, your university and possibly your mum.");
    if (!outfit.feet) lines.push("No shoes? Closed-in shoes are a safety requirement. There are drawing pins everywhere.");
    const good = lines.length === 0;
    if (good) { state.outfit = { ...outfit }; save(); }
    paint(good ? "cheer" : ["stilettos", "platforms"].includes(outfit.feet) ? "topple" : "wobble");
    $$(".item, #go, #clear").forEach(b => { b.style.pointerEvents = "none"; });
    setTimeout(() => feedback({
      good, who: "mentor", expr: good ? "happy" : bad.length > 1 || !outfit.top && !outfit.full ? "horrified" : "shocked",
      title: good ? "Dressed for success!" : "Wardrobe malfunction.",
      lines: good ? ["Neat, professional, closed-in shoes. Your mentor nods approvingly. A rare and precious nod."] : lines,
      why: L.why, next: () => levelDone(good)
    }), good ? 700 : 1500);
  };
  paint();
}

/* ---- sort ----------------------------------------------------- */
function sortLevel(L) {
  const items = shuffle(L.items).map((it, i) => ({ ...it, k: i, at: null }));
  let sel = null;
  app.innerHTML = chrome(L) + `<p>${esc(L.prompt)}</p><div class="pool" id="pool"></div>
    <div class="bins">${L.bins.map(b => `<div class="bin" data-bin="${b.id}" role="button" tabindex="0" aria-label="${esc(b.label)}"><h4>${esc(b.label)}</h4></div>`).join("")}</div>
    <div class="row" style="justify-content:flex-end;margin-top:16px"><button class="btn big blue" id="check" disabled>Check →</button></div>`;
  const bins = $$(".bin");
  const place = (it, bin) => { it.at = bin; sel = null; draw(); };
  const draw = () => {
    const chip = it => `<div class="chip ${sel === it.k ? "sel" : ""}" tabindex="0" role="button" data-k="${it.k}">${esc(it.text)}${draftTag(it.draft)}</div>`;
    $("#pool").innerHTML = items.filter(i => !i.at).map(chip).join("") || `<span class="muted">All sorted. Hit check!</span>`;
    bins.forEach(b => { $$(".chip", b).forEach(c => c.remove()); b.insertAdjacentHTML("beforeend", items.filter(i => i.at === b.dataset.bin).map(chip).join("")); });
    $("#check").disabled = items.some(i => !i.at);
    $$(".chip").forEach(c => {
      const it = items[+c.dataset.k];
      draggable(c, {
        onMove: (x, y) => bins.forEach(b => b.classList.toggle("hot", hit(b, x, y))),
        onDrop: (x, y) => { bins.forEach(b => b.classList.remove("hot")); const b = bins.find(b => hit(b, x, y)); if (b) place(it, b.dataset.bin); else if (hit($("#pool"), x, y)) place(it, null); },
        onTap: () => { if (it.at) place(it, null); else { sel = sel === it.k ? null : it.k; draw(); } }
      });
    });
  };
  bins.forEach(b => {
    const go = () => { if (sel !== null) place(items[sel], b.dataset.bin); };
    b.addEventListener("click", e => { if (!e.target.closest(".chip")) go(); });
    b.addEventListener("keydown", e => { if ((e.key === "Enter" || e.key === " ") && !e.target.closest(".chip")) { e.preventDefault(); go(); } });
  });
  $("#check").onclick = () => {
    const wrong = items.filter(i => i.at !== i.bin);
    $$(".chip").forEach(c => { const it = items[+c.dataset.k]; const ok = it.at === it.bin; c.classList.add(ok ? "right" : "wrong"); c.insertAdjacentHTML("afterbegin", `<span class="mark">${ok ? "✓" : "✗"}</span>`); c.style.pointerEvents = "none"; });
    $("#check").disabled = true;
    const label = id => L.bins.find(b => b.id === id).label;
    setTimeout(() => feedback({
      good: !wrong.length, who: "mentor", expr: wrong.length ? (wrong.length > 2 ? "horrified" : "shocked") : "happy",
      title: wrong.length ? `${wrong.length} in the wrong pile.` : "All sorted!",
      lines: wrong.length ? wrong.map(w => `"${w.text}" belongs in ${label(w.bin)}. ${w.reaction}`) : ["Every card in the right pile. Your mentor is impressed and slightly suspicious."],
      why: L.why, next: () => levelDone(!wrong.length)
    }), 600);
  };
  draw();
}

/* ---- sequence ------------------------------------------------- */
function seqLevel(L) {
  let order = L.steps.map((_, i) => i);
  do { order = shuffle(order); } while (order.every((v, i) => v === i));
  app.innerHTML = chrome(L) + `<p>${esc(L.prompt)}</p><ol class="seq" id="seq"></ol>
    <div class="row" style="justify-content:flex-end"><button class="btn big blue" id="check">Check order →</button></div>`;
  const list = $("#seq");
  const draw = () => {
    list.innerHTML = order.map((s, pos) => `<li data-pos="${pos}"><span class="n">${pos + 1}</span><span class="handle" aria-hidden="true">☰</span>
      <span class="txt">${esc(L.steps[s])}</span><span class="arrows"><button aria-label="Move up" data-d="-1">▲</button><button aria-label="Move down" data-d="1">▼</button></span></li>`).join("");
    $$("li", list).forEach(li => {
      const pos = +li.dataset.pos;
      $$(".arrows button", li).forEach(b => b.onclick = () => { const t = pos + +b.dataset.d; if (t < 0 || t >= order.length) return; [order[pos], order[t]] = [order[t], order[pos]]; draw(); });
      draggable($(".handle", li), {
        ghost: () => { const g = li.cloneNode(true); g.style.width = li.offsetWidth + "px"; g.style.listStyle = "none"; li.classList.add("dragging"); return g; },
        onDrop: (x, y) => {
          li.classList.remove("dragging");
          const others = $$("li", list);
          let target = others.findIndex(o => { const r = o.getBoundingClientRect(); return y < r.top + r.height / 2; });
          if (target === -1) target = others.length;
          const [m] = order.splice(pos, 1); order.splice(target > pos ? target - 1 : target, 0, m); draw();
        }
      });
    });
  };
  $("#check").onclick = () => {
    const ok = order.every((v, i) => v === i);
    $$("li", list).forEach((li, i) => { li.classList.add(order[i] === i ? "right" : "wrong"); $(".n", li).textContent = order[i] === i ? "✓" : "✗"; $(".arrows", li).remove(); });
    $("#check").disabled = true;
    const fail = L.failReactions[Math.floor(Math.random() * L.failReactions.length)];
    setTimeout(() => feedback({
      good: ok, who: "mentor", expr: ok ? "happy" : "horrified", title: ok ? "Perfect order!" : "Not quite.",
      lines: ok ? [L.successReaction] : [fail, "The right order is: " + L.steps.map((s, i) => `${i + 1}. ${s}`).join("  ")],
      why: L.why, next: () => levelDone(ok)
    }), 600);
  };
  draw();
}

/* ---- stage end ------------------------------------------------ */
function stageEnd() {
  const st = STAGES[run.si], right = run.results.filter(Boolean).length, total = run.results.length, perfect = right === total;
  state.done[st.id] = true; if (perfect) state.stars[st.id] = true; save();
  const next = STAGES[run.si + 1];
  app.innerHTML = `<div class="card center" style="max-width:560px;margin:20px auto">
    <div class="big-star">${perfect ? "⭐" : "🔁"}</div>
    <h1>${perfect ? "Stage complete. 100%!" : `${right} out of ${total}`}</h1>
    <p style="font-size:18px">${perfect ? `You've earned the <b>${esc(st.title)}</b> star.` : "You need 100% to earn the star. Every replay shuffles the answers, so no memorising positions."}</p>
    <div style="width:180px;margin:0 auto">${charSVG(state.outfit || {}, { cls: perfect ? "cheer" : "" })}</div>
    <div class="row" style="justify-content:center;margin-top:12px">
      ${perfect ? "" : `<button class="btn big blue" id="again">Replay stage</button>`}
      ${perfect && next ? `<button class="btn big blue" id="next">Next: ${esc(next.title)} →</button>` : ""}
      <button class="btn white" id="map">Back to map</button></div></div>`;
  if (perfect) confetti();
  $("#map").onclick = mapScreen;
  if (!perfect) $("#again").onclick = () => startStage(run.si);
  if (perfect && next) $("#next").onclick = () => startStage(run.si + 1);
  if (perfect && STAGES.every(s => state.stars[s.id])) setTimeout(certScreen, 1400);
}

/* ---- certificate ---------------------------------------------- */
function cyrb53(str, seed = 0) {
  let h1 = 0xdeadbeef ^ seed, h2 = 0x41c6ce57 ^ seed;
  for (let i = 0, ch; i < str.length; i++) { ch = str.charCodeAt(i); h1 = Math.imul(h1 ^ ch, 2654435761); h2 = Math.imul(h2 ^ ch, 1597334677); }
  h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909);
  h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909);
  return 4294967296 * (2097151 & h2) + (h1 >>> 0);
}
function verifyCode(name, id, isoDate) {
  const n = name.trim().replace(/\s+/g, " ").toLowerCase(), s = id.trim().toUpperCase().replace(/\s+/g, "");
  const h = cyrb53(`${n}|${s}|${isoDate}|${CONFIG.verifySecret}`).toString(36).toUpperCase().padStart(11, "0");
  return `PR-${h.slice(0, 4)}-${h.slice(4, 8)}`;
}
const isoToday = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`; };

function certScreen() {
  if (!STAGES.every(s => state.stars[s.id])) return mapScreen();
  app.innerHTML = `<div class="card" style="max-width:620px;margin:10px auto">
    <div class="center"><div class="big-star">🏆</div><h1>You're Prac Ready!</h1>
    <p>All four stages at 100%. Enter your details exactly as they appear in your student record.</p></div>
    <div class="cert-form">
      <label for="nm">Full name</label><input id="nm" autocomplete="name" value="${esc(state.certName || "")}">
      <label for="sid">Student ID</label><input id="sid" inputmode="numeric" value="${esc(state.certId || "")}">
      <button class="btn big blue" id="make">Create my certificate</button>
      <p class="muted" id="msg"></p></div></div><div id="out" style="max-width:900px;margin:20px auto"></div>`;
  $("#make").onclick = async () => {
    const name = $("#nm").value.trim(), sid = $("#sid").value.trim();
    if (name.length < 2 || sid.length < 3) { $("#msg").textContent = "Please enter your full name and student ID."; return; }
    state.certName = name; state.certId = sid; save();
    $("#msg").textContent = "Drawing your certificate...";
    const url = await drawCert(name, sid);
    $("#msg").textContent = "";
    $("#out").innerHTML = `<img class="cert-img" src="${url}" alt="Prac Ready certificate for ${esc(name)}">
      <div class="row" style="justify-content:center;margin-top:16px">
        <a class="btn big blue" download="Prac-Ready-${esc(sid)}.png" href="${url}">Download certificate</a>
        <button class="btn big" id="print">Print / save as PDF</button>
        <button class="btn white" id="map">Back to map</button></div>
      <p class="center muted">Upload your certificate where your unit coordinator asks you to.</p>`;
    $("#print").onclick = () => window.print();
    $("#map").onclick = mapScreen;
    confetti(60);
    $("#out").scrollIntoView({ behavior: "smooth" });
  };
}

async function drawCert(name, sid) {
  try { await document.fonts.ready; } catch (e) {}
  const iso = isoToday(), code = verifyCode(name, sid, iso);
  const pretty = new Date().toLocaleDateString("en-AU", { day: "numeric", month: "long", year: "numeric" });
  const W = 1600, H = 1130, F = getComputedStyle(document.body).fontFamily;
  const make = async withOutfit => {
    const c = document.createElement("canvas"); c.width = W; c.height = H; const x = c.getContext("2d");
    x.fillStyle = "#FFF6E0"; x.fillRect(0, 0, W, H);
    x.fillStyle = "rgba(31,58,104,.08)"; for (let i = 0; i < W; i += 28) for (let j = 0; j < H; j += 28) { x.beginPath(); x.arc(i, j, 2.5, 0, 7); x.fill(); }
    x.lineWidth = 18; x.strokeStyle = "#1F3A68"; x.strokeRect(24, 24, W - 48, H - 48);
    x.lineWidth = 6; x.strokeStyle = "#F5B800"; x.strokeRect(52, 52, W - 104, H - 104);
    // character
    const cx = 1040, cy = 160, cw = 400, ch = cw * 1448 / 1086;
    x.fillStyle = "#EAF2FF"; x.beginPath(); x.arc(cx + cw / 2, cy + ch / 2, 262, 0, 7); x.fill();
    x.drawImage(charCanvas(state.look, coversHair(state.outfit)).canvas, cx, cy, cw, ch);
    if (withOutfit) {
      const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1086" height="1448" viewBox="0 0 1086 1448">${facialSVG(state.look)}${outfitSVG(state.outfit || {}, { skin: state.look.skin })}</svg>`;
      const img = await loadImg("data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg));
      x.drawImage(img, cx, cy, cw, ch);
    }
    // text
    x.textBaseline = "alphabetic"; x.fillStyle = "#161616";
    x.font = `800 96px ${F}`; x.lineWidth = 8; x.strokeStyle = "#161616";
    x.save(); x.translate(110, 200); x.rotate(-0.03);
    x.fillStyle = "#161616"; x.fillText("Prac", 6, 6); x.fillText("Prac", 0, 0); x.fillStyle = "#F5B800"; x.strokeText("Prac", 0, 0); x.fillText("Prac", 0, 0);
    const pw = x.measureText("Prac ").width;
    x.fillStyle = "#161616"; x.fillText("Ready!", pw + 6, 6); x.strokeText("Ready!", pw, 0); x.fillStyle = "#2F6FDE"; x.fillText("Ready!", pw, 0);
    x.restore();
    x.fillStyle = "#1F3A68"; x.font = `700 36px ${F}`; x.fillText("Certificate of Completion", 112, 270);
    x.fillStyle = "#161616"; x.font = `400 30px ${F}`; x.fillText("This certifies that", 112, 350);
    let size = 76; x.font = `800 ${size}px ${F}`; while (x.measureText(name).width > 940 && size > 36) { size -= 4; x.font = `800 ${size}px ${F}`; }
    x.fillText(name, 112, 440);
    x.fillStyle = "#F5B800"; x.fillRect(112, 462, Math.min(940, x.measureText(name).width), 8);
    x.fillStyle = "#161616"; x.font = `600 30px ${F}`; x.fillText(`Student ID: ${sid}`, 112, 515);
    x.font = `400 28px ${F}`;
    x.fillText("completed all four stages of Prac Ready with 100% accuracy,", 112, 575);
    x.fillText("and therefore definitely knows:", 112, 613);
    CERT_POINTS.forEach((p, i) => {
      const y = 672 + i * 52;
      x.fillStyle = "#2F6FDE"; x.beginPath(); x.arc(130, y - 10, 17, 0, 7); x.fill(); x.lineWidth = 3; x.strokeStyle = "#161616"; x.stroke();
      x.fillStyle = "#fff"; x.font = `800 22px ${F}`; x.fillText("✓", 121, y - 2);
      x.fillStyle = "#161616"; x.font = `600 28px ${F}`; x.fillText(p, 162, y);
    });
    x.fillStyle = "#1F3A68"; x.font = `600 26px ${F}`;
    x.fillText(`Date: ${pretty}`, 112, 1010); x.fillText(`Verification code: ${code}`, 112, 1050);
    x.textAlign = "right"; x.font = `600 24px ${F}`; x.fillText(`${CONFIG.university} School of Education`, W - 100, 1050);
    return c.toDataURL("image/png");
  };
  try { return await make(true); } catch (e) { return await make(false); }
}

/* ---- boot ----------------------------------------------------- */
initArt().then(titleScreen).catch(e => { app.innerHTML = `<div class="card">Sorry, the game couldn't load (${esc(e.message || e)}).</div>`; });
