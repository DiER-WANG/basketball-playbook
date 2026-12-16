import {
  mountEditor,
  myTacticsMarkup,
  readCustoms,
  newBlank,
  openCustom,
} from "./editor.js";
import brandLogo from "../assets/brand/courtbook-mark-light.svg?raw";
import "../miniprogram/utils/data.js";
import "../miniprogram/utils/engine.js";
const {
  plays,
  categories,
  defenseCategories,
  allCategories,
  offenseCount,
  defenseCount,
} = window.CourtData;
const engine = window.CourtEngine;
const $ = (s) => document.querySelector(s);
const icons = {
  ball: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3v18M5.5 5.5c7 1 12 6 13 13M18.5 5.5c-7 1-12 6-13 13"/>',
  grid: '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
  book: '<path d="M12 6c-3-2-6-2-9-1v15c3-1 6-1 9 1 3-2 6-2 9-1V5c-3-1-6-1-9 1v15"/>',
  star: '<path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1 6.2-5.5-2.9-5.5 2.9 1-6.2L3 9.6l6.2-.9z"/>',
  search: '<circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 5 5"/>',
  arrow: '<path d="M5 12h14m-5-5 5 5-5 5"/>',
  play: '<path d="m8 5 11 7-11 7z"/>',
  pause: '<path d="M8 5v14M16 5v14"/>',
  reset: '<path d="M4 10a8 8 0 1 1 2 8M4 4v6h6"/>',
  chevron: '<path d="m8 5 7 7-7 7"/>',
  tip: '<path d="M9 18h6m-5 3h4M8 14a6 6 0 1 1 8 0l-1 2H9z"/>',
  share:
    '<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="m9 10 6-3m-6 7 6 3"/>',
  people:
    '<circle cx="9" cy="7" r="3"/><path d="M3 20v-3a6 6 0 0 1 12 0v3m2-16a3 3 0 0 1 0 6m4 10v-3a6 6 0 0 0-4-5"/>',
  court:
    '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M12 4v16M3 8h4v8H3m18-8h-4v8h4"/><circle cx="12" cy="12" r="3"/>',
  shield:
    '<path d="M12 3 3 7v5c0 5 9 10 9 10s9-5 9-10V7z"/><path d="m8 12 3 3 5-6"/>',
  close: '<path d="m6 6 12 12M18 6 6 18"/>',
};
const icon = (name, cls = "") =>
  `<svg class="icon ${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[name] || icons.ball}</svg>`;
let saved = [];
try {
  saved = JSON.parse(localStorage.getItem("courtbook-favorites") || "[]");
} catch (e) {}
if (!Array.isArray(saved)) saved = [];
const initialParams = new URL(location.href).searchParams;
const requested = initialParams.get("play");
if (initialParams.get("custom")) openCustom(initialParams.get("custom"));
let editorCleanup = null;
let play = plays.find((p) => p.id === requested) || plays[0];
let mode = play.full ? "full" : "half",
  number = play.players,
  side = play.side,
  category = "全部",
  query = "",
  view = initialParams.has("editor")
    ? "editor"
    : initialParams.has("mine")
      ? "mine"
      : "board",
  time = 0,
  playing = false,
  speed = 1,
  paths = true,
  defense = true,
  last = 0,
  raf,
  resizeObserver;
const escape = (s) =>
  s.replace(
    /[&<>"']/g,
    (c) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        c
      ],
  );
function filtered() {
  return plays.filter(
    (p) =>
      (side === "all" || p.side === side) &&
      (number === 0 || p.players === number) &&
      (category === "全部" || p.category === category) &&
      (!query ||
        `${p.name} ${p.en} ${p.usage} ${p.tags.join(" ")}`
          .toLowerCase()
          .includes(query.toLowerCase())) &&
      (view !== "favorites" || saved.includes(p.id)),
  );
}
function thumbnail(p) {
  return `<svg viewBox="0 0 130 94" class="mini-court"><rect x="5" y="5" width="120" height="84" rx="2"/><path d="M45 5v38h40V5M15 5v17m100-17v17M15 22a50 50 0 0 0 100 0M45 43a20 20 0 0 0 40 0"/><circle cx="65" cy="15" r="3"/>${p.steps[0].positions.map((v, j) => `<circle class="mini-player ${j === 0 ? "first" : ""}" cx="${v.x * 1.1 + 10}" cy="${v.y * 0.78 + 8}" r="5"/>`).join("")}<path class="mini-path" d="m65 66 18-12m-3 1 3-1-1 4"/></svg>`;
}
function render() {
  editorCleanup?.();
  editorCleanup = null;
  cancelAnimationFrame(raf);
  resizeObserver?.disconnect();
  $("#app").innerHTML = `
<aside class="sidebar"><a class="brand" href="${import.meta.env.BASE_URL}"><span class="brand-symbol" aria-hidden="true">${brandLogo.replace('viewBox="0 0 256 256"', 'viewBox="40 40 176 176"')}</span><div>COURTBOOK<span>篮球战术手册</span></div></a><div class="side-label">你的篮球工具箱</div><nav><button data-view="board" class="${view === "board" && !play.isDefense ? "active" : ""}">${icon("court")}战术实验室<span class="nav-dot"></span></button><button data-view="library" class="${view === "library" ? "active" : ""}">${icon("book")}全部战术<span class="nav-count">${plays.length}</span></button><button data-view="favorites" class="${view === "favorites" ? "active" : ""}">${icon("star")}我的收藏<span class="nav-count">${saved.length}</span></button><button data-defense-library class="${view === "board" && play.isDefense ? "active" : ""}">${icon("shield")}防守战术<span class="nav-count">${defenseCount}</span></button><button data-view="editor" class="${view === "editor" ? "active" : ""}">${icon("court")}自定义战术板</button><button data-view="mine" class="${view === "mine" ? "active" : ""}">${icon("grid")}我的战术<span class="nav-count">${readCustoms().length}</span></button></nav><div class="side-bottom"><div class="side-tip">${icon("ball")}<span>好的配合，<br>从读懂战术开始。</span></div><div class="side-version"><span class="status-dot"></span> WECHAT MINI PROGRAM <span>v1.0</span></div></div></aside>
<div class="workspace"><header class="topbar"><div class="breadcrumb">我的篮球工具箱 ${icon("chevron")} <span>${view === "board" ? (play.isDefense ? "防守战术" : "战术实验室") : view === "library" ? "全部战术" : view === "editor" ? "自定义战术板" : view === "mine" ? "我的战术" : "我的收藏"}</span></div><div class="header-right"><span class="edition">THE PLAYBOOK / VOL. 01</span><div class="avatar">CB</div></div></header><main>
${view === "editor" ? "" : `<section class="hero"><div class="hero-copy"><div class="eyebrow"><span></span> PLAY SMART. PLAY TOGETHER.</div><h1>把战术看懂，<span>把配合打出来。</span></h1><p>从两人挡拆到团队配合，让每一次跑位都有意义。</p><div class="hero-pills"><span>${icon("book")}${plays.length} 套常用战术</span><span>${icon("people")}2–5 人自由切换</span><span>${icon("court")}全场 / 半场演示</span></div></div><div class="hero-art"><svg viewBox="0 0 300 200"><g transform="translate(30 12) rotate(-12 120 90)"><rect x="0" y="0" width="240" height="170" rx="7"/><path d="M85 0v69h70V0M24 0v30m192-30v30M24 30a97 97 0 0 0 192 0M85 69a35 35 0 0 0 70 0M100 13h40"/><circle cx="120" cy="23" r="6"/><path class="art-path" d="M103 127Q130 112 151 76m-9 4 9-4-3 10"/><circle class="art-player" cx="101" cy="130" r="14"/><text x="101" y="135">1</text><circle class="art-white" cx="158" cy="102" r="14"/><text x="158" y="107">5</text><circle class="art-ball" cx="112" cy="123" r="7"/></g></svg><span>THE GAME IS BETTER TOGETHER.</span></div></section>`}
${
  view === "editor"
    ? ""
    : `<div class="section-heading"><div><h2>${view === "board" ? (play.isDefense ? "防守战术" : "战术实验室") : view === "library" ? "常用战术库" : view === "editor" ? "自定义战术板" : view === "mine" ? "我的战术" : "我的战术收藏"}</h2><span>${view === "board" ? "选一个配合，在球场上看它发生。" : view === "editor" ? "自由拖动与画线，把想法放到球场上。" : "每一次默契，都从一个好战术开始。"}</span></div><span class="section-index">${view === "board" ? "01 / THE TACTICS LAB" : "02 / YOUR PLAYBOOK"}</span></div>
`
}
${
  view === "editor"
    ? '<div id="editor-host"></div>'
    : view === "mine"
      ? myTacticsMarkup()
      : `<div class="lab-layout ${view !== "board" ? "library-layout" : ""}"><section class="play-library"><div class="library-top"><button class="blank-entry" data-new-editor>＋ 空白战术板</button><h3>${view === "board" ? "选择战术" : "筛选战术"}<span id="play-count">${filtered().length}</span></h3><label class="search">${icon("search")}<input id="search" placeholder="搜索战术名称…" value="${escape(query)}" aria-label="搜索战术"></label></div><div class="side-filter">${[
          ["all", "全部"],
          ["offense", "进攻"],
          ["defense", "防守"],
        ]
          .map(
            ([value, label]) =>
              `<button data-side="${value}" class="${side === value ? "selected" : ""}">${label}</button>`,
          )
          .join(
            "",
          )}</div><div class="filter-label">${side === "defense" ? "防守人数" : side === "all" ? "演示人数" : "进攻人数"}</div><div class="number-filter">${[...(view !== "board" ? [0] : []), 2, 3, 4, 5].map((n) => `<button data-number="${n}" class="${number === n ? "selected" : ""}">${n ? n + " 人" : "全部"}</button>`).join("")}</div><div class="category-filter">${(side === "defense" ? defenseCategories : side === "all" ? allCategories : categories).map((c) => `<button class="${category === c ? "selected" : ""}" data-category="${c}">${c}</button>`).join("")}</div><div id="play-list" class="play-list">${playList()}</div><div class="library-note">${icon("tip")}人数决定配合，空间创造机会。</div></section>
${view === "board" ? boardMarkup() : `<section class="card-grid">${cards()}</section>`}</div>
`
}
<footer><span>COURTBOOK <i>©</i> 2026</span><span>为每一个热爱篮球的人而做 <b>•</b> LESS GUESSWORK. MORE TEAMWORK.</span>${icon("ball")}</footer></main></div><div id="toast" role="status"></div>`;
  bind();
  if (view === "board") setupCanvas();
  if (view === "editor")
    editorCleanup = mountEditor($("#editor-host"), {
      toast,
      onSaved: () => {
        const count = document.querySelector('[data-view="mine"] .nav-count');
        if (count) count.textContent = readCustoms().length;
      },
    });
}
function playList() {
  const list = filtered();
  return list.length
    ? list
        .map(
          (p) =>
            `<button class="play-option ${play.id === p.id && view === "board" ? "selected" : ""}" data-play="${p.id}"><div class="play-option-top"><span class="play-name">${p.name}</span><span class="play-level">${p.difficulty}</span></div><span class="play-en">${p.en}</span><div class="option-bottom"><span>${p.players} 人${p.isDefense ? "防守" : "配合"} <i>·</i> ${p.category}</span>${icon("arrow")}</div></button>`,
        )
        .join("")
    : '<div class="empty">暂无匹配战术<br><small>试试其他人数或分类</small></div>';
}
function cards() {
  return filtered().length
    ? filtered()
        .map(
          (p) =>
            `<article class="tactic-card">${thumbnail(p)}<div class="card-content"><span class="card-en">${p.en}</span><h3>${p.name}<button data-save="${p.id}" class="save ${saved.includes(p.id) ? "saved" : ""}" aria-label="收藏${p.name}">${icon("star")}</button></h3><p>${p.description}</p><div class="card-tags"><span>${p.players} 人</span><span>${p.category}</span><span>${p.difficulty}</span></div><button class="card-open" data-play="${p.id}">查看战术 ${icon("arrow")}</button></div></article>`,
        )
        .join("")
    : '<div class="empty">这里还没有战术<br><small>点击战术旁的星星，把喜欢的配合收进来。</small></div>';
}
function boardMarkup() {
  return `<div class="board-area"><div class="detail-heading"><div><div class="detail-eyebrow">${play.en}<span>${play.difficulty}</span></div><h2>${play.name}<span>${play.players} 人${play.isDefense ? "防守" : "配合"}</span></h2></div><div class="detail-actions"><button data-save="${play.id}" class="save ${saved.includes(play.id) ? "saved" : ""}" aria-label="${saved.includes(play.id) ? "取消收藏" : "收藏战术"}">${icon("star")}</button><button id="share" aria-label="分享战术">${icon("share")}</button></div></div><div class="board-grid"><div class="court-panel"><div class="court-toolbar"><span><i></i> 动态战术板</span><div class="court-modes"><button data-mode="half" ${play.courtRequirement === "full" ? "disabled" : ""} class="${mode === "half" ? "selected" : ""}">半场</button><button data-mode="full" class="${mode === "full" ? "selected" : ""}">全场</button></div></div><div class="court-container ${mode}"><div class="court-caption">${mode === "half" ? "HALF COURT" : "FULL COURT"}<span>${mode === "half" ? "15 × 14 M" : "15 × 28 M"}</span></div><canvas id="court" aria-label="${play.name}动态战术演示"></canvas><span class="court-watermark">COURTBOOK</span></div><div class="legend">${play.isDefense ? '<span><i class="player-dot"></i>防守 X</span><span><i class="defender-dot"></i>进攻对手</span>' : '<span><i class="player-dot"></i>发起人</span><span><i class="teammate-dot"></i>队友</span><span><i class="defender-dot"></i>防守 X</span>'}<span><i class="ball-dot"></i>篮球</span><button id="paths" class="${paths ? "checked" : ""}"><span class="checkbox">${paths ? "✓" : ""}</span>${play.isDefense ? "防守轮转" : "跑位路线"}</button></div><div class="defense-controls"><button id="defense" aria-pressed="${defense}" class="${defense ? "checked" : ""}"><span class="checkbox">${defense ? "✓" : ""}</span>${play.isDefense ? "显示进攻方" : "显示防守者"}</button><span>${play.offensePlayers} 攻 / ${play.defenderNumbers.length} 防 · 教学示意</span></div><div class="defense-context ${play.isDefense ? "team-defense-context" : ""}" ${defense || play.isDefense ? "" : "hidden"}><strong>${play.defenseLabel}</strong><p id="defense-read">${play.steps[Math.floor(time)].defenseRead}</p></div><div class="player-controls"><button id="reset" class="reset" title="重新开始">${icon("reset")}</button><button id="play" class="play-button">${icon(playing ? "pause" : "play")}<span>${playing ? "暂停演示" : "播放演示"}</span></button><button id="speed" class="speed">${speed}× <span>⌄</span></button><div id="timer">${Math.floor(
    (time / (play.steps.length - 1)) * play.duration,
  )
    .toString()
    .padStart(
      2,
      "0",
    )}<span> / ${play.duration.toString().padStart(2, "0")} 秒</span></div></div><input id="timeline" class="timeline" type="range" min="0" max="${play.steps.length - 1}" step="0.001" value="${time}" aria-label="演示进度"><div class="timeline-label"><span>${play.isDefense ? "初始防守" : "初始站位"}</span><span>${play.steps.length} 个步骤 · 点击右侧步骤跳转</span><span>${play.isDefense ? "轮转完成" : "完成进攻"}</span></div></div><aside class="explanation"><div class="explanation-title"><h3>${play.isDefense ? "防守拆解" : "战术拆解"}</h3><span>STEP BY STEP</span></div><p class="explanation-intro">${play.description}</p><div class="usage-label">${play.usage}</div><div class="steps">${play.steps.map((s, i) => `<button class="step ${Math.floor(time) === i ? "current" : ""}" data-step="${i}"><span class="step-number">${(i + 1).toString().padStart(2, "0")}</span><div><h4>${s.title}<i></i></h4><p>${s.description}</p></div></button>`).join("")}</div><div class="coach-tip"><h4>${icon("tip")}教练提示</h4><p>${play.tip}</p></div><div class="read-options"><h4>${play.isDefense ? "面对进攻变化怎么防" : "其他防守下怎么选"}</h4>${play.reads.map((read) => `<p>${read}</p>`).join("")}</div><div class="explanation-foot"><span>预设防守教学示意</span><span>${play.isDefense ? "实战需根据对手调整" : "不代表必然得分"}</span></div></aside></div><div class="learning-note"><span class="note-icon">✦</span><div><strong>${play.full ? "跑起来，让优势发生。" : "先看懂，再上场。"}</strong><span>${play.full && mode === "half" ? "使用全场模式，查看完整轮转路线。" : "试着暂停在每一步，想想自己在球场上该站在哪里。"}</span></div><span class="note-number">${play.offensePlayers} 攻 / ${play.defenderNumbers.length} 防</span></div></div>`;
}
function select(id) {
  play = plays.find((p) => p.id === id);
  number = play.players;
  side = play.side;
  defense = true;
  time = 0;
  playing = false;
  if (play.full) mode = "full";
  view = "board";
  history.replaceState(null, "", `?play=${play.id}`);
  render();
}
function bind() {
  document.querySelectorAll("[data-view]").forEach(
    (b) =>
      (b.onclick = () => {
        view = b.dataset.view;
        side = view === "board" ? "offense" : "all";
        if (view === "board" && play.isDefense)
          play =
            plays.find(
              (item) =>
                item.side === "offense" && item.players === play.players,
            ) || plays[0];
        number = view === "board" ? play.players : 0;
        category = "全部";
        query = "";
        playing = false;
        history.replaceState(
          null,
          "",
          view === "editor"
            ? "?editor=1"
            : view === "mine"
              ? "?mine=1"
              : `?play=${play.id}`,
        );
        render();
      }),
  );
  document.querySelectorAll("[data-defense-library]").forEach(
    (button) =>
      (button.onclick = () => {
        side = "defense";
        view = "board";
        play = plays.find((item) => item.isDefense && item.players === 5);
        number = play.players;
        category = "全部";
        query = "";
        time = 0;
        playing = false;
        defense = true;
        mode = play.full ? "full" : "half";
        history.replaceState(null, "", `?play=${play.id}`);
        render();
      }),
  );
  document.querySelectorAll("[data-side]").forEach(
    (button) =>
      (button.onclick = () => {
        side = button.dataset.side;
        category = "全部";
        query = "";
        playing = false;
        if (view === "board" && side !== "all" && play.side !== side) {
          play =
            plays.find(
              (item) => item.side === side && item.players === number,
            ) || plays.find((item) => item.side === side);
          number = play.players;
          time = 0;
          defense = true;
          mode = play.full ? "full" : "half";
          history.replaceState(null, "", `?play=${play.id}`);
        }
        render();
      }),
  );
  document.querySelectorAll("[data-new-editor]").forEach(
    (button) =>
      (button.onclick = () => {
        newBlank();
        view = "editor";
        playing = false;
        history.replaceState(null, "", "?editor=1");
        render();
      }),
  );
  document.querySelectorAll("[data-custom-id]").forEach(
    (button) =>
      (button.onclick = () => {
        openCustom(button.dataset.customId);
        view = "editor";
        history.replaceState(
          null,
          "",
          `?editor=1&custom=${button.dataset.customId}`,
        );
        render();
      }),
  );
  if (view === "editor" || view === "mine") return;
  document.querySelectorAll("[data-number]").forEach(
    (b) =>
      (b.onclick = () => {
        number = +b.dataset.number;
        category = "全部";
        query = "";
        if (view === "board") {
          play = plays.find(
            (p) => p.players === number && (side === "all" || p.side === side),
          );
          time = 0;
          playing = false;
          if (play.full) mode = "full";
          history.replaceState(null, "", `?play=${play.id}`);
        }
        render();
      }),
  );
  document.querySelectorAll("[data-category]").forEach(
    (b) =>
      (b.onclick = () => {
        category = b.dataset.category;
        render();
      }),
  );
  document
    .querySelectorAll("[data-play]")
    .forEach((b) => (b.onclick = () => select(b.dataset.play)));
  document.querySelectorAll("[data-save]").forEach(
    (b) =>
      (b.onclick = () => {
        const id = b.dataset.save;
        saved = saved.includes(id)
          ? saved.filter((s) => s !== id)
          : [...saved, id];
        try {
          localStorage.setItem("courtbook-favorites", JSON.stringify(saved));
        } catch (e) {}
        render();
        toast(saved.includes(id) ? "已加入我的收藏" : "已取消收藏");
      }),
  );
  $("#search").oninput = (e) => {
    query = e.target.value;
    if (view === "board") {
      $("#play-list").innerHTML = playList();
      $("#play-count").textContent = String(filtered().length);
      document
        .querySelectorAll("[data-play]")
        .forEach((b) => (b.onclick = () => select(b.dataset.play)));
    } else {
      const cursor = e.target.selectionStart;
      render();
      $("#search").focus();
      $("#search").setSelectionRange(cursor, cursor);
    }
  };
  if (view !== "board") return;
  document.querySelectorAll("[data-mode]").forEach(
    (b) =>
      (b.onclick = () => {
        mode = b.dataset.mode;
        render();
      }),
  );
  document.querySelectorAll("[data-step]").forEach(
    (b) =>
      (b.onclick = () => {
        playing = false;
        time = +b.dataset.step;
        update();
      }),
  );
  $("#defense").onclick = () => {
    defense = !defense;
    render();
  };
  $("#paths").onclick = () => {
    paths = !paths;
    render();
  };
  $("#reset").onclick = () => {
    playing = false;
    time = 0;
    update();
  };
  $("#play").onclick = () => {
    playing = !playing;
    if (playing && time >= play.steps.length - 1) time = 0;
    last = performance.now();
    update();
    if (playing) raf = requestAnimationFrame(tick);
  };
  $("#speed").onclick = () => {
    speed = [0.5, 1, 1.5, 2][([0.5, 1, 1.5, 2].indexOf(speed) + 1) % 4];
    $("#speed").innerHTML = `${speed}× <span>⌄</span>`;
  };
  $("#timeline").oninput = (e) => {
    playing = false;
    time = +e.target.value;
    update();
  };
  $("#share").onclick = async () => {
    const url = new URL(location.href);
    url.searchParams.set("play", play.id);
    try {
      await navigator.clipboard.writeText(url.href);
      toast("战术链接已复制");
    } catch (e) {
      toast("当前战术链接已显示在地址栏");
    }
  };
}
let ctx, width, height;
function setupCanvas() {
  resizeObserver = new ResizeObserver(() => {
    const canvas = $("#court");
    if (!canvas) return;
    const r = canvas.getBoundingClientRect();
    const dpr = devicePixelRatio || 1;
    canvas.width = r.width * dpr;
    canvas.height = r.height * dpr;
    ctx = canvas.getContext("2d");
    ctx.scale(dpr, dpr);
    width = r.width;
    height = r.height;
    update();
  });
  resizeObserver.observe($("#court"));
  if (playing) {
    last = performance.now();
    raf = requestAnimationFrame(tick);
  }
}
function tick(now) {
  if (!playing) return;
  const max = play.steps.length - 1;
  time = Math.min(
    max,
    time + (((now - last) / 1000) * speed * max) / play.duration,
  );
  last = now;
  if (time >= max) playing = false;
  update();
  if (playing) raf = requestAnimationFrame(tick);
}
function update() {
  if (!ctx || !$("#court")) return;
  engine.draw(ctx, width, height, play, time, mode, paths, defense);
  $("#defense-read").textContent = play.steps[Math.floor(time)].defenseRead;
  $("#timeline").value = time;
  $("#timeline").style.setProperty(
    "--progress",
    `${(time / (play.steps.length - 1)) * 100}%`,
  );
  $("#timer").innerHTML = `${Math.floor(
    (time / (play.steps.length - 1)) * play.duration,
  )
    .toString()
    .padStart(
      2,
      "0",
    )}<span> / ${play.duration.toString().padStart(2, "0")} 秒</span>`;
  $("#play").innerHTML =
    `${icon(playing ? "pause" : "play")}<span>${playing ? "暂停演示" : "播放演示"}</span>`;
  document
    .querySelectorAll("[data-step]")
    .forEach((b) =>
      b.classList.toggle(
        "current",
        +b.dataset.step === Math.floor(time + 1e-7),
      ),
    );
}
let toastTimer;
function toast(message) {
  clearTimeout(toastTimer);
  $("#toast").textContent = message;
  $("#toast").classList.add("show");
  toastTimer = setTimeout(() => $("#toast")?.classList.remove("show"), 2400);
}
document.addEventListener("visibilitychange", () => {
  if (document.hidden) {
    playing = false;
    cancelAnimationFrame(raf);
    if (view === "board") update();
  }
});
render();
