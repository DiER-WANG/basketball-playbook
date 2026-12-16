import "../miniprogram/utils/editor.js";
const Model = window.CourtEditor;
const KEY = "courtbook-custom-tactics";
const PENDING = "courtbook-editor-draft";
let activeSession = null;
const escape = (value) =>
  String(value ?? "").replace(
    /[&<>"']/g,
    (char) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        char
      ],
  );
export function readCustoms() {
  try {
    const data = JSON.parse(localStorage.getItem(KEY) || "[]");
    return Array.isArray(data)
      ? data
          .filter(
            (item) =>
              item && typeof item.id === "string" && Array.isArray(item.steps),
          )
          .map(Model.normalizeDraft)
      : [];
  } catch (e) {
    return [];
  }
}
export function newBlank() {
  activeSession = new Model.Session(Model.createDraft());
}
export function openCustom(id) {
  const draft = readCustoms().find((item) => item.id === id);
  activeSession = new Model.Session(draft || Model.createDraft());
}
export function myTacticsMarkup() {
  const items = readCustoms();
  return `<div class="my-tactics-heading"><span>保存 ${items.length} 套自定义战术</span><button data-new-editor class="primary-button">＋ 新建空白战术板</button></div><div class="custom-grid">${items.length ? items.map((item) => `<article class="custom-card"><span class="card-en">MY PLAYBOOK</span><h3>${escape(item.name)}</h3><p>${item.players} 人 · ${item.mode === "full" ? "全场" : "半场"} · ${item.steps.length} 个步骤</p><span>${new Date(item.updatedAt).toLocaleDateString("zh-CN")}</span><button data-custom-id="${escape(item.id)}">打开并编辑 ↗</button></article>`).join("") : '<div class="editor-empty"><strong>还没有自己的战术</strong><p>从一块空白球场开始，布置你的第一套配合。</p><button data-new-editor class="primary-button">＋ 开始布置</button></div>'}</div>`;
}
export function mountEditor(root, { toast, onSaved }) {
  if (!activeSession) {
    let pending;
    try {
      pending = JSON.parse(localStorage.getItem(PENDING) || "null");
    } catch (e) {}
    activeSession = new Model.Session(pending || Model.createDraft());
  }
  const session = activeSession;
  let tool = "move",
    gesture = null,
    previewRoute = null,
    playing = false,
    time = session.index,
    last = 0,
    raf = null,
    observer = null,
    disposed = false;
  const $ = (selector) => root.querySelector(selector);
  function persist() {
    try {
      localStorage.setItem(PENDING, JSON.stringify(session.serialize()));
    } catch (e) {
      toast("草稿暂时无法保存，请导出图片备份");
    }
  }
  function stop() {
    playing = false;
    cancelAnimationFrame(raf);
    session.index = Math.min(session.draft.steps.length - 1, Math.floor(time));
  }
  function mutate(action) {
    stop();
    action();
    time = session.index;
    persist();
    render();
  }
  function selectedLabel() {
    const target = session.selected;
    return !target
      ? "点选球员或篮球"
      : target.kind === "ball"
        ? "已选中篮球"
        : `已选中${target.kind === "defense" ? "防守 X" : "进攻 "}${target.index + 1}`;
  }
  function render() {
    observer?.disconnect();
    const d = session.draft;
    root.innerHTML = `<div class="editor-heading"><div><span class="eyebrow">MY COURT. MY PLAY.</span><h2>空白战术板</h2><p>自由布置站位，画出你的下一次配合。</p></div><div class="editor-save-actions"><button id="editor-export">导出图片</button><button id="editor-save" class="primary-button">保存战术</button></div></div><div class="editor-layout"><section class="editor-court-panel"><div class="editor-settings"><div><span>人数</span>${[2, 3, 4, 5].map((n) => `<button data-editor-players="${n}" class="${d.players === n ? "selected" : ""}">${n} 人</button>`).join("")}</div><div><button data-editor-mode="half" class="${d.mode === "half" ? "selected" : ""}">半场</button><button data-editor-mode="full" class="${d.mode === "full" ? "selected" : ""}">全场</button><button id="editor-defense" class="${d.defense ? "selected" : ""}">${d.defense ? "✓ " : "○ "}防守者</button></div></div><div class="editor-toolbar">${[
      ["move", "移动"],
      ["run", "跑位 →"],
      ["pass", "传球 ⇢"],
      ["screen", "掩护 ⊥"],
    ]
      .map(
        ([type, label]) =>
          `<button data-editor-tool="${type}" class="${tool === type ? "selected" : ""}">${label}</button>`,
      )
      .join(
        "",
      )}<button id="editor-undo" ${session.history.length ? "" : "disabled"}>撤销</button><button id="editor-clear">清除路线</button></div><div class="editor-canvas-wrap ${d.mode}"><canvas id="editor-court" aria-label="自定义战术布置球场"></canvas></div><div class="editor-entities"><span>进攻</span>${Array.from({ length: d.players }, (_, i) => `<button data-entity="offense" data-index="${i}" aria-label="选择进攻球员 ${i + 1}">${i + 1}</button>`).join("")}<button data-entity="ball" data-index="0" class="ball-entity">篮球</button>${d.defense ? `<span>防守</span>${Array.from({ length: d.players }, (_, i) => `<button data-entity="defense" data-index="${i}" class="defense-entity" aria-label="选择防守球员 ${i + 1}">X${i + 1}</button>`).join("")}` : ""}</div><div class="editor-instruction"><strong id="editor-selection">${selectedLabel()}</strong><span>${tool === "move" ? "拖动球员或篮球；也可先选中，再点击球场放置。" : "在球场按住并拖动，松开后生成路线。"}</span></div><div class="editor-preview-controls"><button id="editor-preview" class="primary-button" ${d.steps.length < 2 ? "disabled" : ""}>${playing ? "暂停预览" : "播放预览"}</button><span id="editor-play-step">步骤 ${session.index + 1} / ${d.steps.length}</span><button id="editor-reset">重置本步</button></div></section><aside class="editor-detail"><label class="editor-field">战术名称<input id="editor-name" ${playing ? "disabled" : ""} maxlength="40" value="${escape(d.name)}" placeholder="给你的战术起个名字"></label><div class="editor-step-heading"><h3>战术步骤</h3><button id="editor-add">＋ 添加</button></div><div class="editor-step-list">${d.steps.map((step, index) => `<button data-editor-step="${index}" class="${session.index === index ? "selected" : ""}"><span>${String(index + 1).padStart(2, "0")}</span>${escape(step.title)}</button>`).join("")}</div><label class="editor-field">当前步骤名称<input id="editor-step-title" ${playing ? "disabled" : ""} maxlength="24" value="${escape(session.step.title)}"></label><button id="editor-remove" class="subtle-button" ${d.steps.length === 1 ? "disabled" : ""}>删除当前步骤</button><div class="editor-help"><h4>怎么布置一套战术？</h4><p>1. 拖动球员，设置初始站位。</p><p>2. 用跑位、传球和掩护工具标注路线。</p><p>3. 添加下一步，移动球员到新位置。</p><p>4. 播放预览，再命名保存。</p><small>路线用于标注；动画由各步骤的球员站位生成。最多 ${Model.MAX_STEPS} 个步骤。</small></div><p class="editor-local-note">仅保存在当前设备，不会自动同步到其他人的手机。</p></aside></div>`;
    bind();
    setup();
  }
  function bind() {
    root
      .querySelectorAll("[data-editor-players]")
      .forEach(
        (button) =>
          (button.onclick = () =>
            mutate(() => session.setPlayers(+button.dataset.editorPlayers))),
      );
    root
      .querySelectorAll("[data-editor-mode]")
      .forEach(
        (button) =>
          (button.onclick = () =>
            mutate(() => session.setMode(button.dataset.editorMode))),
      );
    root.querySelectorAll("[data-editor-tool]").forEach(
      (button) =>
        (button.onclick = () => {
          stop();
          tool = button.dataset.editorTool;
          render();
        }),
    );
    root.querySelectorAll("[data-editor-step]").forEach(
      (button) =>
        (button.onclick = () => {
          stop();
          session.selectStep(+button.dataset.editorStep);
          time = session.index;
          render();
        }),
    );
    root.querySelectorAll("[data-entity]").forEach(
      (button) =>
        (button.onclick = () => {
          stop();
          session.selected = {
            kind: button.dataset.entity,
            index: +button.dataset.index,
          };
          tool = "move";
          render();
        }),
    );
    $("#editor-defense").onclick = () => mutate(() => session.toggleDefense());
    $("#editor-undo").onclick = () => mutate(() => session.undo());
    $("#editor-clear").onclick = () => mutate(() => session.clearRoutes());
    $("#editor-reset").onclick = () => mutate(() => session.resetStep());
    $("#editor-add").onclick = () =>
      mutate(() => {
        if (!session.addStep()) toast("最多添加 12 个步骤");
      });
    $("#editor-remove").onclick = () => mutate(() => session.removeStep());
    $("#editor-name").onfocus = () => session.checkpoint();
    $("#editor-name").oninput = (event) => {
      session.draft.name = event.target.value;
      persist();
    };
    $("#editor-step-title").onfocus = () => session.checkpoint();
    $("#editor-step-title").oninput = (event) => {
      session.step.title = event.target.value;
      persist();
      root.querySelector(`[data-editor-step="${session.index}"]`).innerHTML =
        `<span>${String(session.index + 1).padStart(2, "0")}</span>${escape(event.target.value)}`;
    };
    $("#editor-save").onclick = () => {
      const draft = session.serialize();
      if (!draft.name.trim()) {
        toast("请填写战术名称");
        return;
      }
      try {
        const items = readCustoms();
        const index = items.findIndex((item) => item.id === draft.id);
        if (index >= 0) items[index] = draft;
        else items.unshift(draft);
        localStorage.setItem(KEY, JSON.stringify(items));
        persist();
        onSaved();
        toast("已保存到「我的战术」");
      } catch (e) {
        toast("保存失败，请检查设备存储或导出图片");
      }
    };
    $("#editor-export").onclick = () => {
      stop();
      draw();
      const canvas = $("#editor-court");
      const a = document.createElement("a");
      a.download = (session.draft.name.trim() || "我的战术") + ".png";
      a.href = canvas.toDataURL("image/png");
      a.click();
      toast("已导出当前步骤图片");
      render();
    };
    $("#editor-preview").onclick = () => {
      if (playing) {
        stop();
        render();
        return;
      }
      if (session.draft.steps.length < 2) return;
      time =
        session.index >= session.draft.steps.length - 1 ? 0 : session.index;
      playing = true;
      last = performance.now();
      render();
      raf = requestAnimationFrame(tick);
    };
    const canvas = $("#editor-court");
    const locate = (event) => {
      const rect = canvas.getBoundingClientRect();
      return Model.point({
        x: ((event.clientX - rect.left) / rect.width) * 100,
        y: ((event.clientY - rect.top) / rect.height) * 100,
      });
    };
    canvas.onpointerdown = (event) => {
      if (event.button !== 0) return;
      event.preventDefault();
      if (playing) stop();
      const p = locate(event);
      canvas.setPointerCapture(event.pointerId);
      if (tool === "move") {
        session.selected = session.hit(p) || session.selected;
        if (!session.selected) {
          toast("先点选一个球员或篮球");
          return;
        }
        session.checkpoint();
        gesture = { target: session.selected };
        session.move(session.selected, p);
        $("#editor-selection").textContent = selectedLabel();
        draw();
      } else {
        gesture = { from: p };
        previewRoute = { type: tool, from: p, to: p };
      }
    };
    canvas.onpointermove = (event) => {
      if (!gesture) return;
      const p = locate(event);
      if (tool === "move") session.move(gesture.target, p);
      else previewRoute = { type: tool, from: gesture.from, to: p };
      draw();
    };
    canvas.onpointerup = (event) => {
      if (!gesture) return;
      if (tool !== "move") {
        if (!session.addRoute(tool, gesture.from, locate(event)))
          toast("路线过短或本步路线已达上限");
      }
      gesture = null;
      previewRoute = null;
      persist();
      render();
    };
    canvas.onpointercancel = () => {
      gesture = null;
      previewRoute = null;
      persist();
      render();
    };
  }
  let context, width, height;
  function setup() {
    observer = new ResizeObserver(() => {
      const canvas = $("#editor-court");
      if (!canvas || disposed) return;
      const rect = canvas.getBoundingClientRect();
      const dpr = devicePixelRatio || 1;
      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;
      context = canvas.getContext("2d");
      context.scale(dpr, dpr);
      width = rect.width;
      height = rect.height;
      draw();
    });
    observer.observe($("#editor-court"));
  }
  function draw() {
    if (!context || disposed) return;
    const play = Model.asPlay(session.draft);
    if (previewRoute)
      play.steps[session.index].routes = [
        ...play.steps[session.index].routes,
        previewRoute,
      ];
    window.CourtEngine.draw(
      context,
      width,
      height,
      play,
      playing ? time : session.index,
      session.draft.mode,
      false,
      session.draft.defense,
    );
  }
  function tick(now) {
    if (!playing || disposed) return;
    const max = session.draft.steps.length - 1;
    time = Math.min(max, time + (now - last) / 2000);
    last = now;
    session.index = Math.floor(time);
    draw();
    $("#editor-play-step").textContent =
      `步骤 ${session.index + 1} / ${session.draft.steps.length}`;
    root
      .querySelectorAll("[data-editor-step]")
      .forEach((button) =>
        button.classList.toggle(
          "selected",
          +button.dataset.editorStep === session.index,
        ),
      );
    if (time >= max) {
      stop();
      render();
      return;
    }
    raf = requestAnimationFrame(tick);
  }
  render();
  return () => {
    disposed = true;
    cancelAnimationFrame(raf);
    observer?.disconnect();
    persist();
  };
}
