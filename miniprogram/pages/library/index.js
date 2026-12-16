const customStore = require("../../utils/custom-storage");
const {
  plays,
  categories,
  defenseCategories,
  allCategories,
  offenseCount,
  defenseCount,
} = require("../../utils/data");
const storage = require("../../utils/storage");
const { libraryShare, playShare } = require("../../utils/share");
Page({
  data: {
    categories,
    side: "offense",
    offenseCount,
    defenseCount,
    total: plays.length,
    category: "全部",
    players: 0,
    numbers: [0, 2, 3, 4, 5],
    query: "",
    favoritesOnly: false,
    visible: [],
    favorites: [],
    customTactics: [],
    hasDraft: false,
  },
  onShow() {
    this.setData({ favorites: storage.favorites() });
    try {
      this.setData({
        customTactics: customStore.read(),
        hasDraft: !!customStore.pending(),
      });
    } catch (e) {
      this.setData({ customTactics: [], hasDraft: false });
    }
    this.filter();
  },
  filter() {
    const d = this.data;
    const visible = plays
      .filter(
        (p) =>
          (d.side === "all" || p.side === d.side) &&
          (!d.players || p.players === d.players) &&
          (d.category === "全部" || p.category === d.category) &&
          (!d.favoritesOnly || d.favorites.includes(p.id)) &&
          (!d.query ||
            `${p.name} ${p.en} ${p.usage} ${p.tags.join(" ")}`
              .toLowerCase()
              .includes(d.query.toLowerCase())),
      )
      .map((p) => ({
        ...p,
        saved: d.favorites.includes(p.id),
        numberText: String(p.players).padStart(2, "0"),
      }));
    this.setData({ visible });
  },
  createEditor() {
    wx.navigateTo({ url: "/pages/editor/index?new=1" });
  },
  resumeEditor() {
    wx.navigateTo({ url: "/pages/editor/index" });
  },
  editCustom(e) {
    wx.navigateTo({
      url: `/pages/editor/index?id=${e.currentTarget.dataset.id}`,
    });
  },
  search(e) {
    this.setData({ query: e.detail.value });
    this.filter();
  },
  category(e) {
    this.setData({ category: e.currentTarget.dataset.value });
    this.filter();
  },
  players(e) {
    this.setData({ players: Number(e.currentTarget.dataset.value) });
    this.filter();
  },
  tab(e) {
    const value = e.currentTarget.dataset.value;
    const side =
      value === "favorites"
        ? "all"
        : value === "defense"
          ? "defense"
          : "offense";
    this.setData({
      favoritesOnly: value === "favorites",
      side,
      category: "全部",
      players: 0,
      query: "",
      categories:
        side === "defense"
          ? defenseCategories
          : side === "all"
            ? allCategories
            : categories,
    });
    this.filter();
  },
  open(e) {
    wx.navigateTo({
      url: `/pages/play/index?id=${e.currentTarget.dataset.id}`,
    });
  },
  favorite(e) {
    this.setData({ favorites: storage.toggle(e.currentTarget.dataset.id) });
    this.filter();
  },
  shareTap() {},
  onShareAppMessage(event = {}) {
    const id =
      event.from === "button" &&
      event.target &&
      event.target.dataset &&
      event.target.dataset.id;
    const play = plays.find((item) => item.id === id);
    return play ? playShare(play) : libraryShare();
  },
});
