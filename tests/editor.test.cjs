const test = require("node:test");
const assert = require("node:assert/strict");
const Model = require("../miniprogram/utils/editor");
const engine = require("../miniprogram/utils/engine");
test("空白战术只有初始站位，无预设路线；修改人数保留已有球员位置", () => {
  const session = new Model.Session(Model.createDraft(3));
  assert.equal(session.draft.steps.length, 1);
  assert.equal(session.step.routes.length, 0);
  assert.equal(session.draft.defense, false);
  session.checkpoint();
  session.move({ kind: "offense", index: 0 }, { x: 32, y: 45 });
  session.setPlayers(5);
  assert.deepEqual(session.step.positions[0], { x: 32, y: 45 });
  assert.equal(session.step.positions.length, 5);
  session.setPlayers(2);
  assert.equal(session.step.defenders.length, 2);
  assert.equal(session.step.positions.length, 2);
});
test("跑位/传球/掩护路线可撤销，短线不入库，坐标限制在球场", () => {
  const session = new Model.Session(Model.createDraft());
  for (const type of ["run", "pass", "screen"])
    assert.equal(
      session.addRoute(type, { x: 20, y: 70 }, { x: 40, y: 30 }),
      true,
    );
  assert.equal(session.step.routes.length, 3);
  assert.equal(
    session.addRoute("run", { x: 20, y: 20 }, { x: 21, y: 21 }),
    false,
  );
  session.clearRoutes();
  assert.equal(session.step.routes.length, 0);
  session.undo();
  assert.equal(session.step.routes.length, 3);
  session.undo();
  assert.equal(session.step.routes.length, 2);
  session.checkpoint();
  session.move({ kind: "ball", index: 0 }, { x: -100, y: 200 });
  assert.deepEqual(session.step.ball, { x: 8, y: 92 });
  session.undo();
  assert.deepEqual(session.step.ball, { x: 50, y: 70 });
});
test("复制步骤后可独立修改，动画插值恢复球员与自由篮球位置", () => {
  const session = new Model.Session(Model.createDraft(2, "full"));
  session.addRoute("run", { x: 15, y: 80 }, { x: 40, y: 50 });
  session.addStep();
  assert.equal(session.index, 1);
  assert.equal(session.step.routes.length, 0);
  session.move({ kind: "offense", index: 0 }, { x: 45, y: 30 });
  session.move({ kind: "ball", index: 0 }, { x: 65, y: 20 });
  assert.deepEqual(session.draft.steps[0].positions[0], { x: 15, y: 80 });
  const play = Model.asPlay(session.draft);
  assert.deepEqual(engine.frame(play, 0.5).positions[0], { x: 30, y: 55 });
  assert.deepEqual(engine.frame(play, 0.5).ball, { x: 57.5, y: 45 });
  assert.deepEqual(engine.project({ x: 50, y: 80 }, "full", play), {
    x: 50,
    y: 80,
  });
  assert.equal(session.draft.steps[0].routes.length, 1);
});
test("步骤最多12个，删除与重置可撤销，至少保留一个步骤", () => {
  const session = new Model.Session(Model.createDraft());
  assert.equal(session.removeStep(), false);
  for (let i = 1; i < 12; i++) assert.equal(session.addStep(), true);
  assert.equal(session.addStep(), false);
  session.removeStep();
  assert.equal(session.draft.steps.length, 11);
  session.undo();
  assert.equal(session.draft.steps.length, 12);
  session.checkpoint();
  session.move({ kind: "offense", index: 2 }, { x: 77, y: 22 });
  session.resetStep();
  session.undo();
  assert.deepEqual(session.step.positions[2], { x: 77, y: 22 });
});
test("保存/读取保留完整布置，损坏输入被安全规范化", () => {
  const session = new Model.Session(Model.createDraft(4));
  session.draft.name = "我的底线配合";
  session.toggleDefense();
  session.addRoute("pass", { x: 50, y: 70 }, { x: 30, y: 24 });
  session.addStep();
  const loaded = Model.normalizeDraft(
    JSON.parse(JSON.stringify(session.serialize())),
  );
  assert.equal(loaded.name, "我的底线配合");
  assert.equal(loaded.steps.length, 2);
  assert.equal(loaded.defense, true);
  assert.equal(loaded.steps[0].routes[0].type, "pass");
  const malformed = Model.normalizeDraft({
    players: 900,
    steps: [
      { positions: [{ x: Infinity, y: -500 }], routes: [{ type: "script" }] },
    ],
  });
  assert.equal(malformed.players, 5);
  assert.deepEqual(malformed.steps[0].positions[0], { x: 15, y: 8 });
  assert.equal(malformed.steps[0].routes.length, 0);
});
test("隐藏防守时不会选中防守者，开启后可命中，球的命中优先", () => {
  const session = new Model.Session(Model.createDraft(2));
  assert.equal(session.hit({ x: 15, y: 60 }), null);
  session.toggleDefense();
  assert.deepEqual(session.hit({ x: 15, y: 60 }), {
    kind: "defense",
    index: 0,
  });
  session.move({ kind: "ball", index: 0 }, { x: 15, y: 80 });
  assert.deepEqual(session.hit({ x: 15, y: 80 }), { kind: "ball", index: 0 });
});

test("人数增加时新增球员不覆盖原来的默认站位", () => {
  for (const n of [2, 3, 4]) {
    const session = new Model.Session(Model.createDraft(n));
    const previous = JSON.parse(JSON.stringify(session.step.positions));
    session.setPlayers(5);
    assert.deepEqual(session.step.positions.slice(0, n), previous);
    for (const list of [session.step.positions, session.step.defenders]) {
      assert.equal(new Set(list.map((p) => `${p.x},${p.y}`)).size, 5);
    }
  }
});
