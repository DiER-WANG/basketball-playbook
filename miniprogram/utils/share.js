const { plays } = require("./data");
function libraryShare() {
  return {
    title: `COURTBOOK · ${plays.length} 套篮球战术，和队友一起学`,
    path: "/pages/library/index",
  };
}

function playShare(
  play,
  mode = play && play.full ? "full" : "half",
  defense = true,
) {
  if (!play) return libraryShare();
  const court = mode === "full" ? "full" : "half";
  return {
    title: `${play.name} · ${play.players} 人${court === "full" ? "全场" : "半场"}${play.isDefense ? "防守" : "配合"} | COURTBOOK`,
    path: `/pages/play/index?id=${encodeURIComponent(play.id)}&mode=${court}&defense=${defense ? "1" : "0"}`,
  };
}

module.exports = { libraryShare, playShare };
