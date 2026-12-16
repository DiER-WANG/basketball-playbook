(function () {
  const MAX_STEPS = 12;
  const MAX_ROUTES = 60;
  const clamp = (value, min, max) => Math.max(min, Math.min(max, value));
  const clone = (value) => JSON.parse(JSON.stringify(value));
  function point(value, fallback = { x: 50, y: 75 }) {
    return {
      x: clamp(Number.isFinite(value?.x) ? value.x : fallback.x, 8, 92),
      y: clamp(Number.isFinite(value?.y) ? value.y : fallback.y, 8, 92),
    };
  }
  function blankStep(players, index = 0) {
    return {
      title: index === 0 ? "初始站位" : `步骤 ${index + 1}`,
      positions: Array.from({ length: players }, (_, i) => ({
        x: 15 + (i * 70) / (players - 1),
        y: 80,
      })),
      defenders: Array.from({ length: players }, (_, i) => ({
        x: 15 + (i * 70) / (players - 1),
        y: 60,
      })),
      ball: { x: 50, y: 70 },
      routes: [],
    };
  }
  function createDraft(players = 5, mode = "half") {
    const n = clamp(Math.floor(Number(players) || 5), 2, 5);
    return {
      version: 1,
      id:
        "custom-" +
        Date.now().toString(36) +
        "-" +
        Math.random().toString(36).slice(2, 8),
      name: "未命名战术",
      players: n,
      mode: mode === "full" ? "full" : "half",
      defense: false,
      steps: [blankStep(n)],
      updatedAt: Date.now(),
    };
  }
  function normalizeDraft(value) {
    const fresh = createDraft();
    if (!value || typeof value !== "object") return fresh;
    const players = clamp(Math.floor(Number(value.players) || 5), 2, 5);
    const source =
      Array.isArray(value.steps) && value.steps.length
        ? value.steps.slice(0, MAX_STEPS)
        : [blankStep(players)];
    return {
      version: 1,
      id:
        typeof value.id === "string" &&
        /^custom-[a-z0-9-]{1,80}$/.test(value.id)
          ? value.id
          : fresh.id,
      name:
        typeof value.name === "string" ? value.name.slice(0, 40) : fresh.name,
      players,
      mode: value.mode === "full" ? "full" : "half",
      defense: value.defense === true,
      updatedAt: Number.isFinite(value.updatedAt)
        ? value.updatedAt
        : Date.now(),
      steps: source.map((step, index) => {
        const initial = blankStep(players, index);
        const data = step && typeof step === "object" ? step : {};
        return {
          title:
            typeof data.title === "string"
              ? data.title.slice(0, 24)
              : initial.title,
          positions: initial.positions.map((p, i) =>
            point(data.positions?.[i], p),
          ),
          defenders: initial.defenders.map((p, i) =>
            point(data.defenders?.[i], p),
          ),
          ball: point(data.ball, initial.ball),
          routes: (Array.isArray(data.routes) ? data.routes : [])
            .slice(0, MAX_ROUTES)
            .filter(
              (route) =>
                route && ["run", "pass", "screen"].includes(route.type),
            )
            .map((route) => ({
              type: route.type,
              from: point(route.from),
              to: point(route.to),
            })),
        };
      }),
    };
  }
  function asPlay(draft) {
    const steps = draft.steps.map((step) => ({
      title: step.title,
      description: "自定义站位",
      positions: step.positions,
      defenders: step.defenders,
      ball: 0,
      ballPosition: step.ball,
      routes: step.routes,
      action: "move",
    }));
    if (steps.length === 1) steps.push(clone(steps[0]));
    return {
      id: draft.id,
      name: draft.name,
      players: draft.players,
      numbers: Array.from({ length: draft.players }, (_, i) => i + 1),
      defenderNumbers: Array.from({ length: draft.players }, (_, i) => i + 1),
      full: draft.mode === "full",
      duration: (steps.length - 1) * 2,
      steps,
    };
  }
  class Session {
    constructor(draft) {
      this.draft = normalizeDraft(draft || createDraft());
      this.index = 0;
      this.history = [];
      this.selected = { kind: "offense", index: 0 };
    }
    get step() {
      return this.draft.steps[this.index];
    }
    checkpoint() {
      this.history.push({ draft: clone(this.draft), index: this.index });
      if (this.history.length > 40) this.history.shift();
    }
    undo() {
      const state = this.history.pop();
      if (!state) return false;
      this.draft = state.draft;
      this.index = state.index;
      this.selected = null;
      return true;
    }
    selectStep(index) {
      if (index >= 0 && index < this.draft.steps.length) this.index = index;
    }
    move(target, position) {
      if (!target) return;
      const p = point(position);
      if (target.kind === "ball") this.step.ball = p;
      else {
        const list =
          target.kind === "defense" ? this.step.defenders : this.step.positions;
        if (list[target.index]) list[target.index] = p;
      }
    }
    hit(position) {
      if (
        Math.hypot(
          position.x - this.step.ball.x,
          position.y - this.step.ball.y,
        ) < 5
      )
        return { kind: "ball", index: 0 };
      for (const kind of this.draft.defense
        ? ["offense", "defense"]
        : ["offense"]) {
        const list =
          kind === "offense" ? this.step.positions : this.step.defenders;
        const index = list.findIndex(
          (p) => Math.hypot(position.x - p.x, position.y - p.y) < 6,
        );
        if (index >= 0) return { kind, index };
      }
      return null;
    }
    addRoute(type, from, to) {
      if (
        !["run", "pass", "screen"].includes(type) ||
        Math.hypot(from.x - to.x, from.y - to.y) < 3
      )
        return false;
      if (this.step.routes.length >= MAX_ROUTES) return false;
      this.checkpoint();
      this.step.routes.push({ type, from: point(from), to: point(to) });
      return true;
    }
    addStep() {
      if (this.draft.steps.length >= MAX_STEPS) return false;
      this.checkpoint();
      const next = clone(this.step);
      next.title = `步骤 ${this.draft.steps.length + 1}`;
      next.routes = [];
      this.draft.steps.splice(this.index + 1, 0, next);
      this.index++;
      return true;
    }
    removeStep() {
      if (this.draft.steps.length === 1) return false;
      this.checkpoint();
      this.draft.steps.splice(this.index, 1);
      this.index = Math.min(this.index, this.draft.steps.length - 1);
      return true;
    }
    setPlayers(players) {
      const n = clamp(Math.floor(Number(players) || 5), 2, 5);
      if (n === this.draft.players) return;
      this.checkpoint();
      this.draft.players = n;
      const resize = (existing, defaults) => {
        const result = existing.slice(0, n);
        while (result.length < n) {
          const preferred = defaults[result.length];
          const available = [preferred, ...defaults].find((candidate) =>
            result.every(
              (position) =>
                Math.hypot(
                  position.x - candidate.x,
                  position.y - candidate.y,
                ) >= 7,
            ),
          );
          result.push({ ...(available || preferred) });
        }
        return result;
      };
      this.draft.steps = this.draft.steps.map((step, index) => {
        const base = blankStep(n, index);
        return {
          ...step,
          positions: resize(step.positions, base.positions),
          defenders: resize(step.defenders, base.defenders),
        };
      });
      this.selected = null;
    }
    setMode(mode) {
      const next = mode === "full" ? "full" : "half";
      if (next === this.draft.mode) return;
      this.checkpoint();
      this.draft.mode = next;
    }
    toggleDefense() {
      this.checkpoint();
      this.draft.defense = !this.draft.defense;
      if (!this.draft.defense && this.selected?.kind === "defense")
        this.selected = null;
    }
    resetStep() {
      this.checkpoint();
      this.draft.steps[this.index] = blankStep(this.draft.players, this.index);
      this.selected = null;
    }
    clearRoutes() {
      if (!this.step.routes.length) return;
      this.checkpoint();
      this.step.routes = [];
    }
    serialize() {
      const result = normalizeDraft(this.draft);
      result.updatedAt = Date.now();
      return result;
    }
  }
  const api = {
    Session,
    createDraft,
    normalizeDraft,
    asPlay,
    point,
    MAX_STEPS,
  };
  if (typeof module !== "undefined") module.exports = api;
  if (typeof window !== "undefined") window.CourtEditor = api;
})();
