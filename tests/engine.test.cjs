const test = require("node:test");
const assert = require("node:assert/strict");
const { plays } = require("../miniprogram/utils/data");
const { frame, project, draw } = require("../miniprogram/utils/engine");
test("每个人数均有可播放战术，教学号码、持球人与坐标完整有效", () => {
  for (const n of [2, 3, 4, 5]) assert.ok(plays.some((p) => p.players === n));
  for (const play of plays) {
    assert.equal(play.numbers.length, play.offensePlayers);
    assert.ok(play.steps.length >= 4);
    for (const step of play.steps) {
      assert.equal(step.positions.length, play.offensePlayers);
      assert.ok(step.ball >= 0 && step.ball < play.offensePlayers);
      for (const p of step.positions) {
        assert.ok(p.x >= 0 && p.x <= 100 && p.y >= 0 && p.y <= 100);
      }
    }
  }
});
test("每个战术的整数进度精确匹配步骤站位，传球中间状态连续且有限", () => {
  for (const play of plays) {
    for (let i = 0; i < play.steps.length; i++) {
      assert.deepEqual(frame(play, i).positions, play.steps[i].positions);
      assert.equal(frame(play, i).index, i);
    }
    for (let t = 0; t < play.steps.length - 1; t += 0.025) {
      const a = frame(play, t);
      const b = frame(play, t + 0.001);
      assert.ok(Number.isFinite(a.ball.x) && Number.isFinite(a.ball.y));
      assert.ok(
        Math.hypot(a.ball.x - b.ball.x, a.ball.y - b.ball.y) < 2,
        "ball continuity: " + play.id + " " + t,
      );
    }
    assert.equal(frame(play, -1).index, 0);
    assert.equal(frame(play, 999).progress, 1);
  }
});
test("全场转换将半场篮筐映射到前场篮筐，快攻保持完整全场路线", () => {
  assert.equal(project({ x: 50, y: 13 }, "full", plays[0]).y, 9);
  const fast = plays.find((p) => p.full);
  assert.deepEqual(project({ x: 50, y: 85 }, "full", fast), { x: 50, y: 85 });
});
test("不同屏幕尺寸和场地模式下，所有战术均完成 Canvas 渲染", () => {
  const ctx = new Proxy(
    {},
    { get: (t, k) => t[k] || (() => {}), set: (t, k, v) => ((t[k] = v), true) },
  );
  for (const play of plays)
    for (const mode of ["half", "full"])
      for (const size of [
        [320, 280],
        [650, 560],
        [320, 430],
      ])
        for (const t of [0, 0.5, play.steps.length - 1]) {
          const s = draw(ctx, ...size, play, t, mode);
          assert.ok(s.progress >= 0 && s.progress <= 1);
        }
});

test("共享模块在生产打包的 CommonJS 包装内仍向浏览器提供战术数据和引擎", () => {
  const fs = require("node:fs");
  const vm = require("node:vm");
  const browser = {};
  for (const name of ["data", "engine"]) {
    const sandbox = { window: browser, module: { exports: {} } };
    vm.runInNewContext(
      fs.readFileSync(require.resolve("../miniprogram/utils/" + name), "utf8"),
      sandbox,
    );
  }
  assert.equal(browser.CourtData.plays.length, 48);
  const play = browser.CourtData.plays[0];
  assert.equal(
    browser.CourtEngine.frame(play, 0).positions.length,
    play.players,
  );
});

test("48 套战术具有唯一编号、明确防守情境与合法防守轨迹", () => {
  assert.equal(plays.length, 48);
  assert.equal(new Set(plays.map((play) => play.id)).size, plays.length);
  for (const play of plays) {
    assert.ok(play.usage && play.defenseLabel && play.reads.length >= 3);
    assert.ok(play.defenderNumbers.length <= play.players);
    assert.equal(new Set(play.numbers).size, play.offensePlayers);
    for (let i = 0; i < play.steps.length; i++) {
      const step = play.steps[i];
      assert.equal(step.defenders.length, play.defenderNumbers.length);
      assert.ok(step.defenseRead);
      assert.deepEqual(frame(play, i).defenders, step.defenders);
      for (const defender of step.defenders) {
        assert.ok(Number.isFinite(defender.x) && Number.isFinite(defender.y));
        assert.ok(
          defender.x >= 0 &&
            defender.x <= 100 &&
            defender.y >= 0 &&
            defender.y <= 100,
        );
      }
      if (i < play.steps.length - 1) {
        const middle = frame(play, i + 0.5).defenders;
        for (let j = 0; j < middle.length; j++) {
          assert.equal(
            middle[j].x,
            (step.defenders[j].x + play.steps[i + 1].defenders[j].x) / 2,
          );
          assert.equal(
            middle[j].y,
            (step.defenders[j].y + play.steps[i + 1].defenders[j].y) / 2,
          );
        }
      }
    }
  }
});

test("对手显隐保留主演示方，不改变攻防与篮球的动画状态", () => {
  for (const play of plays) {
    const labels = [];
    const ctx = new Proxy(
      { fillText: (label) => labels.push(String(label)) },
      {
        get: (target, key) => target[key] || (() => {}),
        set: (target, key, value) => ((target[key] = value), true),
      },
    );
    const visible = draw(ctx, 400, 350, play, 2.5, "half", true, true);
    assert.equal(
      labels.filter((label) => label.startsWith("X")).length,
      play.defenderNumbers.length,
    );
    labels.length = 0;
    const hidden = draw(ctx, 400, 350, play, 2.5, "half", true, false);
    assert.equal(
      labels.filter((label) => label.startsWith("X")).length,
      play.isDefense ? play.defenderNumbers.length : 0,
    );
    assert.equal(
      labels.length,
      play.isDefense ? play.defenderNumbers.length : play.offensePlayers,
    );
    assert.deepEqual(visible.positions, hidden.positions);
    assert.deepEqual(visible.ball, hidden.ball);
  }
});

test("防守库16套独立示例覆盖人数、联防和全场压迫，手工轮转完整", () => {
  const data = require("../miniprogram/utils/data");
  const defensive = plays.filter((play) => play.isDefense);
  assert.equal(data.offenseCount, 32);
  assert.equal(data.defenseCount, 16);
  assert.equal(defensive.length, 16);
  for (const n of [2, 3, 4, 5])
    assert.ok(defensive.some((play) => play.players === n));
  for (const play of defensive) {
    for (const step of play.steps)
      for (let i = 0; i < step.defenders.length; i++)
        for (let j = i + 1; j < step.defenders.length; j++)
          assert.ok(
            Math.hypot(
              step.defenders[i].x - step.defenders[j].x,
              step.defenders[i].y - step.defenders[j].y,
            ) >= 6,
            "Defense markers should remain distinct: " + play.id,
          );
    assert.equal(play.side, "defense");
    assert.equal(play.defensePolicy, "manual");
    assert.equal(play.defenderNumbers.length, play.players);
    assert.equal(play.numbers.length, play.offensePlayers);
    assert.ok(data.defenseCategories.includes(play.category));
    assert.ok(play.steps.every((step) => step.action !== "shot"));
    if (play.full) assert.equal(play.courtRequirement, "full");
  }
  const retreat = defensive.find((play) => play.id === "def-retreat");
  assert.equal(retreat.players, 2);
  assert.equal(retreat.offensePlayers, 3);
});

test("换防示例交换实际对位，沉退和延误展示相应职责", () => {
  const distance = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
  const switched = plays.find((play) => play.id === "def-switch").steps[2];
  assert.ok(
    distance(switched.defenders[0], switched.positions[1]) <
      distance(switched.defenders[0], switched.positions[0]),
  );
  assert.ok(
    distance(switched.defenders[1], switched.positions[0]) <
      distance(switched.defenders[1], switched.positions[1]),
  );
  const drop = plays.find((play) => play.id === "def-drop").steps[2];
  assert.ok(drop.defenders[0].y > drop.positions[0].y);
  assert.ok(drop.defenders[1].y < drop.positions[0].y);
  const recovered = plays.find((play) => play.id === "def-hedge").steps[3];
  assert.ok(
    distance(recovered.defenders[1], recovered.positions[1]) <
      distance(recovered.defenders[1], recovered.positions[0]),
  );
});

test("联防初始站位满足2–3、3–2与1–3–1的区域分工", () => {
  const zone23 = plays.find((play) => play.id === "def-zone23").steps[0]
    .defenders;
  assert.equal(zone23.filter((p) => p.y > 45).length, 2);
  assert.equal(zone23.filter((p) => p.y < 45).length, 3);
  const zone32 = plays.find((play) => play.id === "def-zone32").steps[0]
    .defenders;
  assert.equal(zone32.filter((p) => p.y > 45).length, 3);
  assert.equal(zone32.filter((p) => p.y < 45).length, 2);
  const zone131 = plays.find((play) => play.id === "def-zone131").steps[0]
    .defenders;
  assert.equal(zone131.filter((p) => p.y > 55).length, 1);
  assert.equal(zone131.filter((p) => p.y < 30).length, 1);
});

test("防守示范的跑位箭头沿防守者轨迹绘制", () => {
  const play = plays.find((play) => play.id === "def-switch");
  function trace(paths) {
    const moves = [];
    const ctx = new Proxy(
      { moveTo: (x, y) => moves.push([x, y]) },
      {
        get: (target, key) => target[key] || (() => {}),
        set: (target, key, value) => ((target[key] = value), true),
      },
    );
    draw(ctx, 400, 350, play, 0, "half", paths, true);
    return moves;
  }
  const baseline = trace(false),
    withPaths = trace(true);
  const start = play.steps[0].defenders[1];
  const expected = [start.x * 4, start.y * 3.5];
  assert.ok(
    withPaths.some(
      (point) => point[0] === expected[0] && point[1] === expected[1],
    ),
  );
  assert.ok(
    !baseline.some(
      (point) => point[0] === expected[0] && point[1] === expected[1],
    ),
  );
});

test("全场示范进入前场后保持合法控球路径", () => {
  for (const play of plays.filter((p) => p.full)) {
    let entered = false;
    for (const step of play.steps) {
      const holder = step.positions[step.ball];
      if (!holder) continue;
      if (holder.y < 50) entered = true;
      if (entered)
        assert.ok(
          holder.y <= 50,
          play.id + " has an unexplained backcourt return",
        );
    }
  }
});
