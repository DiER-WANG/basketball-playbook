const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");
const path = require("node:path");
function loadPage(name) {
  const filename = path.resolve("miniprogram/pages/" + name + "/index.js");
  let page;
  const stored = {};
  let interval = null;
  const wx = {
    getStorageSync: (key) => stored[key],
    setStorageSync: (key, value) => (stored[key] = value),
    setNavigationBarTitle() {},
    navigateTo() {},
    showToast() {},
    previewImage() {},
  };
  const storage = {
    favorites: () => stored.favorites || [],
    toggle: (id) => {
      const current = stored.favorites || [];
      stored.favorites = current.includes(id)
        ? current.filter((x) => x !== id)
        : current.concat(id);
      return stored.favorites;
    },
  };
  const sandbox = {
    Page: (definition) => (page = definition),
    wx,
    require: (ref) =>
      ref.includes("custom-storage")
        ? {
            read: () => stored.customs || [],
            pending: () => stored.pending || null,
            savePending: (draft) => (stored.pending = draft),
            save: (draft) => {
              const items = stored.customs || [];
              const index = items.findIndex((item) => item.id === draft.id);
              if (index >= 0) items[index] = draft;
              else items.push(draft);
              stored.customs = items;
            },
          }
        : ref.includes("storage")
          ? storage
          : require(path.resolve(path.dirname(filename), ref)),
    setInterval: (fn) => ((interval = fn), 1),
    clearInterval: () => (interval = null),
    setTimeout,
    clearTimeout,
  };
  vm.runInNewContext(fs.readFileSync(filename, "utf8"), sandbox);
  page.data = JSON.parse(JSON.stringify(page.data));
  page.setData = function (value, callback) {
    Object.assign(this.data, value);
    if (callback) callback();
  };
  return { page, stored, tick: () => interval && interval() };
}
test("微信战术库正确组合人数、分类、搜索和收藏筛选", () => {
  const { page } = loadPage("library");
  page.onShow();
  assert.equal(page.data.visible.length, 32);
  page.players({ currentTarget: { dataset: { value: 3 } } });
  assert.ok(page.data.visible.every((p) => p.players === 3));
  page.category({ currentTarget: { dataset: { value: "快攻" } } });
  assert.equal(page.data.visible[0].id, "fastbreak");
  page.favorite({ currentTarget: { dataset: { id: "fastbreak" } } });
  page.tab({ currentTarget: { dataset: { value: "favorites" } } });
  assert.equal(page.data.visible.length, 1);
  page.search({ detail: { value: "不会出现的战术" } });
  assert.equal(page.data.visible.length, 0);
});
test("微信战术板切人数、场地、步骤、速度和分享始终保持一致", () => {
  const { page } = loadPage("play");
  page.onLoad({ id: "pick-roll" });
  assert.equal(page.data.players, 2);
  page.initCanvas = () => {};
  for (const n of [2, 3, 4, 5]) {
    page.players({ currentTarget: { dataset: { value: n } } });
    assert.equal(page.data.play.players, n);
    assert.equal(page.data.time, 0);
    assert.ok(page.data.alternatives.every((p) => p.players === n));
  }
  page.mode({ currentTarget: { dataset: { value: "full" } } });
  assert.equal(page.data.mode, "full");
  page.seek({ currentTarget: { dataset: { index: 2 } } });
  assert.equal(page.data.stepIndex, 2);
  page.slider({ detail: { value: 100 } });
  assert.equal(page.data.time, page.data.play.steps.length - 1);
  page.toggle();
  assert.equal(page.data.time, 0);
  assert.equal(page.data.playing, true);
  page.onHide();
  assert.equal(page.data.playing, false);
  page.speed();
  assert.equal(page.data.speed, 1.5);
  page.defense();
  assert.equal(page.data.defense, false);
  page.defense();
  assert.equal(page.data.defense, true);
  page.favorite();
  assert.equal(page.data.saved, true);
  assert.equal(
    new URLSearchParams(page.onShareAppMessage().path.split("?")[1]).get("id"),
    page.data.play.id,
  );
  page.onUnload();
});
test("微信快攻打开时自动使用全场，未知战术链接回退到有效内容", () => {
  const { page } = loadPage("play");
  page.onLoad({ id: "fastbreak" });
  assert.equal(page.data.mode, "full");
  assert.equal(page.data.players, 3);
  page.onLoad({ id: "unknown" });
  assert.equal(page.data.play.id, "pick-roll");
});

test("微信分享链接保留当前战术、场地和防守开关，接收者从初始站位开始", () => {
  const sender = loadPage("play").page;
  sender.onLoad({ id: "spain" });
  sender.initCanvas = () => {};
  sender.mode({ currentTarget: { dataset: { value: "full" } } });
  sender.defense();
  sender.seek({ currentTarget: { dataset: { index: 2 } } });
  const message = sender.onShareAppMessage();
  assert.ok(message.title.includes("西班牙挡拆"));
  const params = Object.fromEntries(
    new URLSearchParams(message.path.split("?")[1]),
  );
  const receiver = loadPage("play").page;
  receiver.onLoad(params);
  assert.equal(receiver.data.play.id, "spain");
  assert.equal(receiver.data.mode, "full");
  assert.equal(receiver.data.defense, false);
  assert.equal(receiver.data.stepIndex, 0);
});

test("战术库卡片分享指向选中的战术，首页分享和无效入口回退到战术库", () => {
  const page = loadPage("library").page;
  const specific = page.onShareAppMessage({
    from: "button",
    target: { dataset: { id: "blob-box" } },
  });
  assert.ok(specific.title.includes("底线球 Box"));
  assert.equal(
    new URLSearchParams(specific.path.split("?")[1]).get("id"),
    "blob-box",
  );
  assert.equal(page.onShareAppMessage().path, "/pages/library/index");
  assert.equal(
    page.onShareAppMessage({
      from: "button",
      target: { dataset: { id: "unknown" } },
    }).path,
    "/pages/library/index",
  );
  const detail = loadPage("play").page;
  detail.onLoad({ id: "unknown", mode: "invalid", defense: "invalid" });
  assert.equal(detail.data.play.id, "pick-roll");
  assert.equal(detail.data.mode, "half");
  assert.equal(detail.data.defense, true);
});

test("微信自定义战术可添加步骤、撤销、保存并从本机恢复", () => {
  const { page, stored } = loadPage("editor");
  page.onLoad({ new: "1" });
  assert.equal(page.data.draft.steps.length, 1);
  assert.equal(page.data.draft.players, 5);
  page.rename({ detail: { value: "我设计的传切" } });
  page.addStep();
  assert.equal(page.data.index, 1);
  page.session.checkpoint();
  page.session.move({ kind: "offense", index: 0 }, { x: 45, y: 24 });
  page.sync();
  page.undo();
  assert.equal(page.data.draft.steps[1].positions[0].x, 15);
  page.defense();
  assert.equal(page.data.draft.defense, true);
  page.save();
  assert.equal(stored.customs[0].name, "我设计的传切");
  assert.equal(stored.customs[0].steps.length, 2);
  page.onHide();
  assert.equal(stored.pending.name, "我设计的传切");
  page.onLoad({ id: stored.customs[0].id });
  assert.equal(page.data.draft.name, "我设计的传切");
});

test("微信画布触摸按相对坐标移动球员并绘制路线，撤销保留此前站位", () => {
  const { page } = loadPage("editor");
  page.onLoad({ new: "1" });
  page.width = 400;
  page.height = 350;
  page.touchStart({ touches: [{ x: 60, y: 280 }] });
  page.touchMove({ touches: [{ x: 200, y: 175 }] });
  page.touchEnd({ changedTouches: [{ x: 200, y: 175 }] });
  assert.equal(page.data.draft.steps[0].positions[0].x, 50);
  assert.equal(page.data.draft.steps[0].positions[0].y, 50);
  page.chooseTool({ currentTarget: { dataset: { value: "run" } } });
  page.touchStart({ touches: [{ x: 200, y: 175 }] });
  page.touchMove({ touches: [{ x: 280, y: 105 }] });
  page.touchEnd({ changedTouches: [{ x: 280, y: 105 }] });
  assert.equal(page.data.draft.steps[0].routes.length, 1);
  assert.equal(page.data.draft.steps[0].routes[0].to.x, 70);
  page.undo();
  assert.equal(page.data.draft.steps[0].routes.length, 0);
  assert.equal(page.data.draft.steps[0].positions[0].x, 50);
});

test("微信防守分区只展示16套防守战术，收藏可跨进攻防守类型", () => {
  const { page } = loadPage("library");
  page.onShow();
  page.tab({ currentTarget: { dataset: { value: "defense" } } });
  assert.equal(page.data.visible.length, 16);
  assert.equal(page.data.side, "defense");
  assert.ok(page.data.visible.every((play) => play.isDefense));
  page.category({ currentTarget: { dataset: { value: "挡拆防守" } } });
  assert.equal(page.data.visible.length, 5);
  page.favorite({ currentTarget: { dataset: { id: "def-switch" } } });
  page.tab({ currentTarget: { dataset: { value: "favorites" } } });
  assert.equal(page.data.visible.length, 1);
  assert.equal(page.data.visible[0].id, "def-switch");
});

test("微信防守详情保持同侧战术选择，全场压迫不允许错误半场模式", () => {
  const { page } = loadPage("play");
  page.onLoad({ id: "def-press221", mode: "half" });
  page.initCanvas = () => {};
  assert.equal(page.data.mode, "full");
  page.mode({ currentTarget: { dataset: { value: "half" } } });
  assert.equal(page.data.mode, "full");
  page.players({ currentTarget: { dataset: { value: 2 } } });
  assert.equal(page.data.play.isDefense, true);
  assert.equal(page.data.players, 2);
  assert.ok(
    page.data.alternatives.every(
      (play) => play.isDefense && play.players === 2,
    ),
  );
  assert.ok(page.onShareAppMessage().title.includes("防守"));
});
