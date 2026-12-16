(function (root) {
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  function frame(play, time) {
    const max = play.steps.length - 1;
    const t = clamp(time, 0, max);
    const i = Math.floor(t);
    const next = Math.min(i + 1, max);
    const f = t - i;
    const ease = f * f * (3 - 2 * f);
    const a = play.steps[i],
      b = play.steps[next];
    const positions = a.positions.map((p, j) => ({
      x: p.x + (b.positions[j].x - p.x) * ease,
      y: p.y + (b.positions[j].y - p.y) * ease,
    }));
    const defenders = (a.defenders || []).map((p, j) => {
      const target = (b.defenders || [])[j] || p;
      return {
        x: p.x + (target.x - p.x) * ease,
        y: p.y + (target.y - p.y) * ease,
      };
    });
    const from = positions[a.ball],
      to = positions[b.ball];
    let ball = { x: from.x + 4, y: from.y - 3 };
    if (a.ball !== b.ball) {
      ball = {
        x: from.x + (to.x - from.x) * ease + 4,
        y: from.y + (to.y - from.y) * ease - 3,
      };
    }
    if (b.action === "shot" && f > 0.35) {
      const k = (f - 0.35) / 0.65;
      ball = {
        x: to.x + 4 + (50 - to.x - 4) * k,
        y: to.y - 3 + ((play.full ? 9 : 13) - to.y + 3) * k,
      };
    }
    if (i === max && a.action === "shot")
      ball = { x: 50, y: play.full ? 9 : 13 };
    if (a.ballPosition && b.ballPosition)
      ball = {
        x: a.ballPosition.x + (b.ballPosition.x - a.ballPosition.x) * ease,
        y: a.ballPosition.y + (b.ballPosition.y - a.ballPosition.y) * ease,
      };
    return { positions, defenders, ball, index: i, progress: t / max };
  }
  function project(p, mode, play) {
    if (mode === "full" && !play.full) return { x: p.x, y: 2.5 + p.y * 0.5 };
    if (mode === "half" && play.full) return { x: p.x, y: Math.max(16, p.y) };
    return p;
  }
  function draw(ctx, w, h, play, time, mode, paths = true, defense = true) {
    const full = mode === "full";
    const isDef = play.isDefense === true;
    const X = (x) => (w * x) / 100,
      Y = (y) => (h * y) / 100;
    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = "#e9eee3";
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = "rgba(255,255,255,.28)";
    ctx.lineWidth = 1;
    for (let x = 0; x < w; x += w / 15) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, h);
      ctx.stroke();
    }
    const inset = w * 0.045;
    ctx.strokeStyle = "#a9b69e";
    ctx.lineWidth = 1.6;
    const line = (x1, y1, x2, y2) => {
      ctx.beginPath();
      ctx.moveTo(X(x1), Y(y1));
      ctx.lineTo(X(x2), Y(y2));
      ctx.stroke();
    };
    ctx.strokeRect(inset, inset, w - 2 * inset, h - 2 * inset);
    function end(bottom) {
      ctx.save();
      if (bottom) {
        ctx.translate(0, h);
        ctx.scale(1, -1);
      }
      const scale = full ? 0.5 : 1;
      ctx.strokeStyle = "#a9b69e";
      ctx.lineWidth = 1.6;
      ctx.strokeRect(X(35), Y(5), X(30), Y(43 * scale));
      ctx.beginPath();
      ctx.arc(X(50), Y(5 + 43 * scale), X(15), 0, Math.PI);
      ctx.stroke();
      ctx.save();
      ctx.setLineDash([5, 5]);
      ctx.beginPath();
      ctx.arc(X(50), Y(5 + 43 * scale), X(15), Math.PI, 2 * Math.PI);
      ctx.stroke();
      ctx.restore();
      line(10, 5, 10, full ? 13 : 22);
      line(90, 5, 90, full ? 13 : 22);
      ctx.beginPath();
      ctx.ellipse(
        X(50),
        Y(full ? 8 : 13),
        X(40),
        Y(full ? 34 : 64),
        0,
        0,
        Math.PI,
      );
      ctx.stroke();
      ctx.strokeStyle = "#72826c";
      ctx.lineWidth = 2;
      line(44, full ? 7 : 10, 56, full ? 7 : 10);
      ctx.beginPath();
      ctx.arc(X(50), Y(full ? 9 : 13), w * 0.018, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }
    end(false);
    if (full) {
      end(true);
      line(4.5, 50, 95.5, 50);
      ctx.beginPath();
      ctx.arc(X(50), Y(50), w * 0.14, 0, Math.PI * 2);
      ctx.stroke();
    } else {
      ctx.beginPath();
      ctx.arc(X(50), h - inset, w * 0.14, Math.PI, Math.PI * 2);
      ctx.stroke();
    }
    const state = frame(play, time);
    const current = play.steps[state.index];
    const next = play.steps[Math.min(state.index + 1, play.steps.length - 1)];
    (current.routes || []).forEach((route) => {
      const a = project(route.from, mode, play),
        b = project(route.to, mode, play);
      const angle = Math.atan2(Y(b.y - a.y), X(b.x - a.x));
      ctx.save();
      ctx.strokeStyle = route.type === "pass" ? "#cb8b43" : "#52794c";
      ctx.lineWidth = 2;
      ctx.setLineDash(route.type === "pass" ? [5, 5] : []);
      ctx.beginPath();
      ctx.moveTo(X(a.x), Y(a.y));
      ctx.lineTo(X(b.x), Y(b.y));
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.beginPath();
      if (route.type === "screen") {
        ctx.moveTo(X(b.x) + 9 * Math.sin(angle), Y(b.y) - 9 * Math.cos(angle));
        ctx.lineTo(X(b.x) - 9 * Math.sin(angle), Y(b.y) + 9 * Math.cos(angle));
      } else {
        ctx.moveTo(
          X(b.x) - 9 * Math.cos(angle - 0.45),
          Y(b.y) - 9 * Math.sin(angle - 0.45),
        );
        ctx.lineTo(X(b.x), Y(b.y));
        ctx.lineTo(
          X(b.x) - 9 * Math.cos(angle + 0.45),
          Y(b.y) - 9 * Math.sin(angle + 0.45),
        );
      }
      ctx.stroke();
      ctx.restore();
    });
    if (paths && state.index < play.steps.length - 1) {
      const routePositions = isDef ? current.defenders : current.positions;
      const routeNext = isDef ? next.defenders : next.positions;
      routePositions.forEach((p, j) => {
        const q = routeNext[j];
        if (Math.hypot(p.x - q.x, p.y - q.y) < 4) return;
        const a = project(p, mode, play),
          b = project(q, mode, play);
        ctx.save();
        ctx.strokeStyle = "#64866b";
        ctx.lineWidth = 1.8;
        ctx.setLineDash([6, 5]);
        ctx.beginPath();
        ctx.moveTo(X(a.x), Y(a.y));
        ctx.lineTo(X(b.x), Y(b.y));
        ctx.stroke();
        ctx.setLineDash([]);
        const ang = Math.atan2(Y(b.y - a.y), X(b.x - a.x));
        ctx.beginPath();
        ctx.moveTo(X(b.x), Y(b.y));
        ctx.lineTo(
          X(b.x) - 9 * Math.cos(ang - 0.45),
          Y(b.y) - 9 * Math.sin(ang - 0.45),
        );
        ctx.moveTo(X(b.x), Y(b.y));
        ctx.lineTo(
          X(b.x) - 9 * Math.cos(ang + 0.45),
          Y(b.y) - 9 * Math.sin(ang + 0.45),
        );
        ctx.stroke();
        ctx.restore();
      });
    }
    const radius = clamp(w * 0.032, 10, 21);
    const drawDefenders = () =>
      state.defenders.forEach((position, j) => {
        const q = project(position, mode, play);
        ctx.save();
        ctx.beginPath();
        ctx.arc(X(q.x), Y(q.y), isDef ? radius : radius * 0.82, 0, Math.PI * 2);
        ctx.fillStyle = isDef ? (j === 0 ? "#245b46" : "#eef4e4") : "#f6e7e2";
        ctx.fill();
        ctx.strokeStyle = isDef ? "#91ac7c" : "#b87667";
        ctx.lineWidth = 1.5;
        ctx.stroke();
        ctx.fillStyle = isDef ? (j === 0 ? "#ffffff" : "#42663a") : "#a45f50";
        ctx.font = `600 ${radius * (isDef ? 0.85 : 0.65)}px sans-serif`;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText("X" + play.defenderNumbers[j], X(q.x), Y(q.y) + 1);
        ctx.restore();
      });
    const drawAttackers = () =>
      state.positions.forEach((p, j) => {
        const q = project(p, mode, play);
        ctx.save();
        ctx.shadowColor = "#244f4030";
        ctx.shadowBlur = 10;
        ctx.shadowOffsetY = 3;
        ctx.beginPath();
        ctx.arc(X(q.x), Y(q.y), isDef ? radius * 0.82 : radius, 0, Math.PI * 2);
        ctx.fillStyle = isDef ? "#f6e7e2" : j === 0 ? "#245b46" : "#ffffff";
        ctx.fill();
        ctx.shadowBlur = 0;
        ctx.strokeStyle = isDef ? "#d3ad9b" : j === 0 ? "#245b46" : "#d4ddcd";
        ctx.stroke();
        ctx.fillStyle = isDef ? "#a66b57" : j === 0 ? "white" : "#39563e";
        ctx.font = `600 ${isDef ? radius * 0.82 : radius}px sans-serif`;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(String(play.numbers[j]), X(q.x), Y(q.y) + 1);
        ctx.restore();
      });
    if (isDef) {
      if (defense) drawAttackers();
      drawDefenders();
    } else {
      if (defense) drawDefenders();
      drawAttackers();
    }
    const ball = project(state.ball, mode, play);
    ctx.beginPath();
    ctx.arc(X(ball.x), Y(ball.y), radius * 0.43, 0, Math.PI * 2);
    ctx.fillStyle = "#dc8a45";
    ctx.fill();
    ctx.strokeStyle = "#8f5429";
    ctx.lineWidth = 1;
    ctx.stroke();
    return state;
  }
  const api = { frame, project, draw };
  if (typeof module !== "undefined") module.exports = api;
  if (typeof window !== "undefined") window.CourtEngine = api;
})(typeof window !== "undefined" ? window : this);
