function favorites() {
  try {
    const value = wx.getStorageSync("courtbook-favorites");
    return Array.isArray(value) ? value : [];
  } catch (e) {
    return [];
  }
}
function toggle(id) {
  const list = favorites();
  const next = list.includes(id)
    ? list.filter((x) => x !== id)
    : list.concat(id);
  wx.setStorageSync("courtbook-favorites", next);
  return next;
}
module.exports = { favorites, toggle };
