const Model = require("../../utils/editor");
const engine = require("../../utils/engine");
const store = require("../../utils/custom-storage");
Page({
  data: {
    draft: null,
    steps: [],
    index: 0,
    numbers: [2, 3, 4, 5],
    entities: [],
    tool: "move",
    playing: false,
    canUndo: false,
    selectedLabel: "拖动球员开始布置",
  },
  onLoad(options = {}) {
    let draft;
    try {
      draft = options.id
        ? store.read().find((item) => item.id === options.id)
        : options.new === "1"
          ? null
          : store.pending();
    } catch (e) {}
    this.session = new Model.Session(draft || Model.createDraft());
    this.time = 0;
    this.sync();
  },
  onReady() {
    this.ready = true;
    this.initCanvas();
  },
  onResize() {
    this.stop();
    this.initCanvas();
  },
  onHide() {
    this.stop();
    this.persist();
  },
  onUnload() {
    this.stop();
    this.persist();
  },
  persist() {
    try {
      store.savePending(this.session.serialize());
    } catch (e) {
      wx.showToast({ title: "草稿保存失败，请导出图片", icon: "none" });
    }
  },
  sync(reinit = false) {
    const selected = this.session.selected;
    this.setData(
      {
        draft: this.session.draft,
        steps: this.session.draft.steps.map((step, index) => ({
          ...step,
          key: index,
        })),
        index: this.session.index,
        entities: Array.from(
          { length: this.session.draft.players },
          (_, i) => i + 1,
        ),
        canUndo: this.session.history.length > 0,
        selectedLabel: !selected
          ? "选择球员或篮球"
          : selected.kind === "ball"
            ? "已选中篮球"
            : `已选中${selected.kind === "defense" ? "防守 X" : "进攻 "}${selected.index + 1}`,
      },
      () => {
        if (reinit) this.initCanvas();
        else this.render();
      },
    );
  },
  initCanvas() {
    if (!this.ready) return;
    wx.createSelectorQuery()
      .in(this)
      .select("#editor-court")
      .fields({ node: true, size: true, rect: true })
      .exec((result) => {
        if (!result[0]) return;
        const { node, width, height, left, top } = result[0];
        const dpr = wx.getWindowInfo().pixelRatio;
        node.width = width * dpr;
        node.height = height * dpr;
        this.canvas = node;
        this.ctx = node.getContext("2d");
        this.ctx.scale(dpr, dpr);
        this.width = width;
        this.height = height;
        this.left = left || 0;
        this.top = top || 0;
        this.render();
      });
  },
  render() {
    if (!this.ctx) return;
    const play = Model.asPlay(this.session.draft);
    if (this.routePreview)
      play.steps[this.session.index].routes = [
        ...play.steps[this.session.index].routes,
        this.routePreview,
      ];
    engine.draw(
      this.ctx,
      this.width,
      this.height,
      play,
      this.data.playing ? this.time : this.session.index,
      this.session.draft.mode,
      false,
      this.session.draft.defense,
    );
  },
  locate(event) {
    const touch = event.touches?.[0] || event.changedTouches?.[0];
    if (!touch || !this.width || !this.height) return null;
    const x = typeof touch.x === "number" ? touch.x : touch.clientX - this.left;
    const y = typeof touch.y === "number" ? touch.y : touch.clientY - this.top;
    return Model.point({
      x: (x / this.width) * 100,
      y: (y / this.height) * 100,
    });
  },
  touchStart(event) {
    this.stop();
    const p = this.locate(event);
    if (!p) return;
    if (this.data.tool === "move") {
      this.session.selected = this.session.hit(p) || this.session.selected;
      if (!this.session.selected) return;
      this.session.checkpoint();
      this.gesture = { target: this.session.selected };
      this.session.move(this.session.selected, p);
      this.sync();
    } else {
      this.gesture = { from: p };
      this.routePreview = { type: this.data.tool, from: p, to: p };
    }
  },
  touchMove(event) {
    if (!this.gesture) return;
    const p = this.locate(event);
    if (!p) return;
    if (this.data.tool === "move") this.session.move(this.gesture.target, p);
    else
      this.routePreview = {
        type: this.data.tool,
        from: this.gesture.from,
        to: p,
      };
    this.render();
  },
  touchEnd(event) {
    if (!this.gesture) return;
    const p = this.locate(event);
    if (this.data.tool !== "move" && p) {
      if (!this.session.addRoute(this.data.tool, this.gesture.from, p))
        wx.showToast({ title: "路线过短或本步路线已达上限", icon: "none" });
    }
    this.gesture = null;
    this.routePreview = null;
    this.persist();
    this.sync();
  },
  touchCancel() {
    this.gesture = null;
    this.routePreview = null;
    this.persist();
    this.sync();
  },
  stop() {
    if (this.timer) clearInterval(this.timer);
    this.timer = null;
    if (this.data.playing) this.setData({ playing: false });
    if (this.session && Number.isFinite(this.time))
      this.session.index = Math.min(
        this.session.draft.steps.length - 1,
        Math.floor(this.time),
      );
  },
  action(callback, reinit = false) {
    this.stop();
    callback();
    this.time = this.session.index;
    this.persist();
    this.sync(reinit);
  },
  players(event) {
    this.action(() =>
      this.session.setPlayers(Number(event.currentTarget.dataset.value)),
    );
  },
  mode(event) {
    this.action(
      () => this.session.setMode(event.currentTarget.dataset.value),
      true,
    );
  },
  defense() {
    this.action(() => this.session.toggleDefense());
  },
  chooseTool(event) {
    this.stop();
    this.setData({ tool: event.currentTarget.dataset.value });
    this.sync();
  },
  entity(event) {
    this.stop();
    this.session.selected = {
      kind: event.currentTarget.dataset.kind,
      index: Number(event.currentTarget.dataset.index),
    };
    this.setData({ tool: "move" });
    this.sync();
  },
  step(event) {
    this.stop();
    this.session.selectStep(Number(event.currentTarget.dataset.index));
    this.time = this.session.index;
    this.sync();
  },
  beginName() {
    this.session.checkpoint();
  },
  rename(event) {
    this.session.draft.name = event.detail.value.slice(0, 40);
    this.persist();
  },
  renameStep(event) {
    this.session.step.title = event.detail.value.slice(0, 24);
    this.persist();
    this.sync();
  },
  undo() {
    this.action(() => this.session.undo());
  },
  clearRoutes() {
    this.action(() => this.session.clearRoutes());
  },
  reset() {
    this.action(() => this.session.resetStep());
  },
  addStep() {
    this.action(() => {
      if (!this.session.addStep())
        wx.showToast({ title: "最多 12 个步骤", icon: "none" });
    });
  },
  removeStep() {
    this.action(() => this.session.removeStep());
  },
  save() {
    this.stop();
    try {
      store.save(this.session.serialize());
      this.persist();
      wx.showToast({ title: "已保存到我的战术", icon: "success" });
    } catch (e) {
      wx.showToast({
        title: e.message || "保存失败，请导出图片",
        icon: "none",
      });
    }
    this.sync();
  },
  preview() {
    if (this.data.playing) {
      this.stop();
      this.sync();
      return;
    }
    if (this.session.draft.steps.length < 2) return;
    this.time =
      this.session.index >= this.session.draft.steps.length - 1
        ? 0
        : this.session.index;
    let last = Date.now();
    this.setData({ playing: true });
    this.timer = setInterval(() => {
      const now = Date.now();
      const max = this.session.draft.steps.length - 1;
      this.time = Math.min(max, this.time + (now - last) / 2000);
      last = now;
      this.session.index = Math.floor(this.time);
      this.setData({ index: this.session.index });
      this.render();
      if (this.time >= max) {
        this.stop();
        this.sync();
      }
    }, 33);
  },
  exportImage() {
    this.stop();
    this.render();
    if (!this.canvas) return;
    wx.canvasToTempFilePath(
      {
        canvas: this.canvas,
        fileType: "png",
        success: (result) => wx.previewImage({ urls: [result.tempFilePath] }),
        fail: () =>
          wx.showToast({ title: "导出失败，请稍后重试", icon: "none" }),
      },
      this,
    );
    this.sync();
  },
});
