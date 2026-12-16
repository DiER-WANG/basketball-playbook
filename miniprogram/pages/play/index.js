const { plays } = require("../../utils/data");
const engine = require("../../utils/engine");
const storage = require("../../utils/storage");
const { playShare } = require("../../utils/share");
Page({
  data: {
    play: null,
    numbers: [2, 3, 4, 5],
    players: 2,
    mode: "half",
    playing: false,
    speed: 1,
    time: 0,
    stepIndex: 0,
    progress: 0,
    paths: true,
    defense: true,
    saved: false,
    alternatives: [],
    selectedAlternative: 0,
  },
  onLoad(options = {}) {
    const play = plays.find((p) => p.id === options.id) || plays[0];
    this.setPlay(play);
    this.setData({
      mode:
        play.courtRequirement === "full"
          ? "full"
          : ["half", "full"].includes(options.mode)
            ? options.mode
            : play.full
              ? "full"
              : "half",
      defense: options.defense !== "0",
    });
  },
  onReady() {
    this.ready = true;
    this.initCanvas();
  },
  onShow() {
    if (this.data.play)
      this.setData({ saved: storage.favorites().includes(this.data.play.id) });
  },
  onHide() {
    this.stop();
  },
  onUnload() {
    this.stop();
    if (this.resizeTimer) clearTimeout(this.resizeTimer);
  },
  onResize() {
    this.stop();
    clearTimeout(this.resizeTimer);
    this.resizeTimer = setTimeout(() => this.initCanvas(), 100);
  },
  setPlay(play) {
    this.stop();
    const alternatives = plays.filter(
      (p) => p.players === play.players && p.side === play.side,
    );
    this.setData(
      {
        play,
        players: play.players,
        time: 0,
        stepIndex: 0,
        progress: 0,
        mode: play.full ? "full" : this.data.mode,
        saved: storage.favorites().includes(play.id),
        alternatives,
        selectedAlternative: alternatives.findIndex((p) => p.id === play.id),
      },
      () => {
        if (this.ready) this.initCanvas();
      },
    );
    wx.setNavigationBarTitle({ title: play.name + " · 战术板" });
  },
  initCanvas() {
    wx.createSelectorQuery()
      .in(this)
      .select("#court")
      .fields({ node: true, size: true })
      .exec((res) => {
        if (!res[0]) return;
        const { node, width, height } = res[0];
        const info = wx.getWindowInfo();
        node.width = width * info.pixelRatio;
        node.height = height * info.pixelRatio;
        const ctx = node.getContext("2d");
        ctx.scale(info.pixelRatio, info.pixelRatio);
        this.canvas = node;
        this.ctx = ctx;
        this.width = width;
        this.height = height;
        this.render();
      });
  },
  render() {
    if (this.ctx)
      engine.draw(
        this.ctx,
        this.width,
        this.height,
        this.data.play,
        this.data.time,
        this.data.mode,
        this.data.paths,
        this.data.defense,
      );
  },
  stop() {
    if (this.timer) clearInterval(this.timer);
    this.timer = null;
    if (this.data.playing) this.setData({ playing: false });
  },
  toggle() {
    if (this.data.playing) {
      this.stop();
      return;
    }
    if (this.data.time >= this.data.play.steps.length - 1)
      this.setData({ time: 0, stepIndex: 0, progress: 0 });
    this.setData({ playing: true });
    let last = Date.now();
    this.timer = setInterval(() => {
      const now = Date.now();
      const max = this.data.play.steps.length - 1;
      const time = Math.min(
        max,
        this.data.time +
          (((now - last) / 1000) * this.data.speed * max) /
            this.data.play.duration,
      );
      last = now;
      this.setData({
        time,
        stepIndex: Math.floor(time + 1e-7),
        progress: (time / max) * 100,
      });
      this.render();
      if (time >= max) this.stop();
    }, 33);
  },
  seek(e) {
    this.stop();
    const index = Number(e.currentTarget.dataset.index);
    this.setData({
      time: index,
      stepIndex: index,
      progress: (index / (this.data.play.steps.length - 1)) * 100,
    });
    this.render();
  },
  slider(e) {
    this.stop();
    const time = (e.detail.value / 100) * (this.data.play.steps.length - 1);
    this.setData({
      time,
      stepIndex: Math.floor(time),
      progress: e.detail.value,
    });
    this.render();
  },
  restart() {
    this.stop();
    this.setData({ time: 0, stepIndex: 0, progress: 0 });
    this.render();
  },
  speed() {
    const values = [0.5, 1, 1.5, 2];
    this.setData({
      speed: values[(values.indexOf(this.data.speed) + 1) % values.length],
    });
  },
  mode(e) {
    if (
      this.data.play.courtRequirement === "full" &&
      e.currentTarget.dataset.value === "half"
    ) {
      wx.showToast({ title: "本战术需要全场演示", icon: "none" });
      return;
    }
    this.stop();
    this.setData({ mode: e.currentTarget.dataset.value }, () =>
      this.initCanvas(),
    );
  },
  players(e) {
    const n = Number(e.currentTarget.dataset.value);
    if (n === this.data.players) return;
    this.setPlay(
      plays.find((p) => p.players === n && p.side === this.data.play.side),
    );
  },
  alternative(e) {
    const play = this.data.alternatives[Number(e.detail.value)];
    if (play) this.setPlay(play);
  },
  defense() {
    this.setData({ defense: !this.data.defense });
    this.render();
  },
  paths() {
    this.setData({ paths: !this.data.paths });
    this.render();
  },
  favorite() {
    storage.toggle(this.data.play.id);
    this.setData({ saved: storage.favorites().includes(this.data.play.id) });
  },
  onShareAppMessage() {
    return playShare(this.data.play, this.data.mode, this.data.defense);
  },
});
