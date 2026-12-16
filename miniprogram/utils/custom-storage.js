const { normalizeDraft } = require("./editor");
const KEY = "courtbook-custom-tactics";
function read() {
  const value = wx.getStorageSync(KEY);
  return Array.isArray(value)
    ? value
        .filter(
          (item) =>
            item && typeof item.id === "string" && Array.isArray(item.steps),
        )
        .map(normalizeDraft)
    : [];
}
function save(draft) {
  const value = normalizeDraft(draft);
  if (!value.name.trim()) throw new Error("请先填写战术名称");
  const items = read();
  const index = items.findIndex((item) => item.id === value.id);
  if (index >= 0) items[index] = value;
  else items.unshift(value);
  wx.setStorageSync(KEY, items);
  return value;
}
function pending() {
  return wx.getStorageSync("courtbook-editor-draft") || null;
}
function savePending(draft) {
  wx.setStorageSync("courtbook-editor-draft", normalizeDraft(draft));
}
module.exports = { read, save, pending, savePending };
