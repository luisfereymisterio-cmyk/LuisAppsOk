const SHIFT_SECONDS = 48 * 60;
const DEMAND = 60;
const BASE_CYCLE = 144;
const MAX_PARTS = 28;

class FactorySimulation {
  constructor() {
    this.reset();
  }

  start() {
    this.running = true;
  }

  reset() {
    this.running = false;
    this.elapsed = 0;
    this.delivered = 0;
    this.scrap = 0;
    this.nextId = 1;
    this.spawnClock = 0;
    this.operators = 3;
    this.pace = 1;
    this.qualityMode = false;
    this.parts = [];
    this.stationLoad = [0, 0, 0, 0, 0];
  }

  adjustOperators(delta) {
    this.operators = clamp(this.operators + delta, 1, 6);
  }

  adjustPace(delta) {
    this.pace = clamp(Math.round((this.pace + delta) * 10) / 10, 0.6, 1.6);
  }

  toggleQualityMode() {
    this.qualityMode = !this.qualityMode;
  }

  tick(deltaSeconds) {
    if (!this.running) return this.snapshot();

    this.elapsed = Math.min(SHIFT_SECONDS, this.elapsed + deltaSeconds * 10);
    this.spawnClock -= deltaSeconds * 10;

    const feedInterval = this.taktTime() / this.pace;

    if (this.spawnClock <= 0 && this.parts.length < MAX_PARTS && this.elapsed < SHIFT_SECONDS) {
      this.parts.push({
        id: this.nextId,
        progress: 0,
        lane: this.nextId % 3,
        defective: Math.random() < (this.qualityMode ? 0.02 : 0.055)
      });
      this.nextId += 1;
      this.spawnClock = feedInterval;
    }

    const speed = deltaSeconds * 10 / this.actualCycle();
    for (const part of this.parts) {
      part.progress += speed;
    }

    const finished = this.parts.filter((part) => part.progress >= 1);
    this.parts = this.parts.filter((part) => part.progress < 1);

    for (const part of finished) {
      if (part.defective && !this.qualityMode) {
        this.scrap += 1;
      } else {
        this.delivered += 1;
      }
    }

    this.stationLoad = this.stationLoad.map((_, index) => {
      const stationStart = index / 5;
      const stationEnd = (index + 1) / 5;
      const active = this.parts.filter((part) => part.progress >= stationStart && part.progress < stationEnd).length;
      return clamp(active / 3, 0, 1);
    });

    if (this.elapsed >= SHIFT_SECONDS || this.delivered >= DEMAND) {
      this.running = false;
    }

    return this.snapshot();
  }

  snapshot() {
    const taktTime = this.taktTime();
    const actualCycle = this.actualCycle();
    const expected = Math.floor(this.elapsed / taktTime);
    const late = Math.max(0, Math.min(DEMAND, expected) - this.delivered);
    const imbalance = Math.abs(actualCycle - taktTime) / taktTime;
    const overproductionRisk = actualCycle < taktTime * 0.86 ? this.parts.length * 2 : 0;
    const score = Math.max(0, Math.round(100 - late * 5 - this.scrap * 4 - imbalance * 26 - overproductionRisk));

    return {
      running: this.running,
      elapsed: this.elapsed,
      demand: DEMAND,
      taktTime,
      actualCycle,
      delivered: this.delivered,
      wip: this.parts.length,
      late,
      scrap: this.scrap,
      score,
      operators: this.operators,
      pace: this.pace,
      qualityMode: this.qualityMode,
      stationLoad: [...this.stationLoad],
      parts: this.parts.map((part) => ({ ...part }))
    };
  }

  taktTime() {
    return SHIFT_SECONDS / DEMAND;
  }

  actualCycle() {
    const capacity = this.operators / 3;
    const inspectionDrag = this.qualityMode ? 1.1 : 1;
    const wipDrag = this.parts.length > 15 ? 1 + (this.parts.length - 15) * 0.018 : 1;
    return (BASE_CYCLE / capacity) * inspectionDrag * wipDrag;
  }
}

function clamp(value, min, max) {
  return Math.max(min, Math.min(max, value));
}

const simulation = new FactorySimulation();

class CanvasRenderer {
  constructor() {
    this.canvas = document.createElement("canvas");
    this.canvas.width = 1200;
    this.canvas.height = 700;
    this.context = this.canvas.getContext("2d");
    document.getElementById("game").appendChild(this.canvas);
    this.snapshot = simulation.snapshot();
    this.lastTime = performance.now();

    this.resize();
    window.addEventListener("resize", () => this.resize());
    requestAnimationFrame((time) => this.frame(time));
  }

  resize() {
    const parent = this.canvas.parentElement;
    const scale = Math.min(parent.clientWidth / 1200, parent.clientHeight / 700);
    this.canvas.style.width = `${1200 * scale}px`;
    this.canvas.style.height = `${700 * scale}px`;
  }

  frame(time) {
    const delta = Math.min(0.05, (time - this.lastTime) / 1000);
    this.lastTime = time;
    this.snapshot = simulation.tick(delta);
    updateHud(this.snapshot);
    this.draw(time);
    requestAnimationFrame((nextTime) => this.frame(nextTime));
  }

  draw(time) {
    const ctx = this.context;
    ctx.clearRect(0, 0, 1200, 700);
    this.drawBackground(ctx);
    this.drawLine(ctx, time);
    this.drawParts(ctx);
    this.drawDemandBoard(ctx);
  }

  drawBackground(ctx) {
    const gradient = ctx.createLinearGradient(0, 0, 1200, 700);
    gradient.addColorStop(0, "#122323");
    gradient.addColorStop(1, "#0d1717");
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, 1200, 700);

    ctx.fillStyle = "rgba(114, 214, 189, 0.08)";
    for (let x = 0; x <= 1200; x += 80) {
      ctx.fillRect(x, 0, 1, 700);
    }
    for (let y = 0; y <= 700; y += 80) {
      ctx.fillRect(0, y, 1200, 1);
    }
  }

  drawLine(ctx, time) {
    roundedRect(ctx, 40, 472, 1120, 96, 8, "#203535", "#5f8581");
    const pulse = this.snapshot.running ? 0.62 + Math.sin(time / 170) * 0.18 : 0.55;
    ctx.fillStyle = `rgba(124, 143, 130, ${pulse})`;
    roundedRect(ctx, 75, 508, 1050, 24, 4, ctx.fillStyle);

    ctx.fillStyle = "#cce3d8";
    ctx.font = "700 18px Arial";
    ctx.fillText("Entrada", 72, 116);
    ctx.fillText("Cliente", 1010, 116);
    roundedRect(ctx, 58, 449, 24, 86, 4, "#67b7a8");
    roundedRect(ctx, 1113, 432, 34, 120, 4, "#f0b45a");

    for (let i = 0; i < 5; i += 1) {
      const x = 175 + i * 210;
      const busy = this.snapshot.stationLoad[i] > 0.45;
      const y = busy ? 386 + Math.sin(time / 90 + i) * 2 : 390;
      this.drawStation(ctx, x, y, i + 1, this.snapshot.stationLoad[i]);
    }
  }

  drawStation(ctx, x, y, label, load) {
    roundedRect(ctx, x - 64, y - 56, 128, 112, 6, "#d8c77a", "#6d5a2e", 3);
    roundedRect(ctx, x - 44, y - 59, 88, 14, 3, "#4d736f");
    ctx.fillStyle = "#152524";
    ctx.font = "900 30px Arial";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(`E${label}`, x, y - 8);

    for (const offset of [-42, 0, 42]) {
      ctx.beginPath();
      ctx.arc(x + offset, y + 34, 10, 0, Math.PI * 2);
      ctx.fillStyle = load > 0.45 ? "#72d6bd" : "#59c0a5";
      ctx.fill();
    }
    ctx.textAlign = "start";
    ctx.textBaseline = "alphabetic";
  }

  drawParts(ctx) {
    for (const part of this.snapshot.parts) {
      const x = 76 + part.progress * 1036;
      const y = 520 - part.lane * 22;
      ctx.save();
      ctx.globalAlpha = part.defective ? 0.58 : 1;
      ctx.translate(x, y);
      if (part.defective) ctx.scale(0.86, 0.86);
      roundedRect(ctx, -21, -13, 42, 26, 5, "#95d0c2", "#183534", 2);
      roundedRect(ctx, -14, -10, 12, 7, 2, "#f7f0cc");
      roundedRect(ctx, 3, 4, 14, 5, 2, "#36625d");
      ctx.restore();
    }
  }

  drawDemandBoard(ctx) {
    roundedRect(ctx, 730, 56, 390, 92, 8, "rgba(10, 19, 18, 0.72)", "rgba(114, 214, 189, 0.26)");
    ctx.fillStyle = "#a9c4ba";
    ctx.font = "800 14px Arial";
    ctx.fillText("Pulso del cliente", 754, 86);
    ctx.fillStyle = "#f5f0dc";
    ctx.font = "900 30px Arial";
    ctx.fillText(`${this.snapshot.delivered}/${this.snapshot.demand} unidades`, 754, 122);
  }
}

const ids = {
  shiftState: "shiftState",
  coachTip: "coachTip",
  taktValue: "taktValue",
  cycleValue: "cycleValue",
  balanceGauge: "balanceGauge",
  demandValue: "demandValue",
  deliveredValue: "deliveredValue",
  wipValue: "wipValue",
  lateValue: "lateValue",
  scrapValue: "scrapValue",
  scoreValue: "scoreValue",
  operatorValue: "operatorValue",
  paceValue: "paceValue",
  qualityButton: "qualityButton"
};

const el = Object.fromEntries(
  Object.entries(ids).map(([key, id]) => [key, document.getElementById(id)])
);

function bindButton(id, handler) {
  document.getElementById(id)?.addEventListener("click", handler);
}

bindButton("startButton", () => simulation.start());
bindButton("resetButton", () => simulation.reset());
bindButton("operatorDown", () => simulation.adjustOperators(-1));
bindButton("operatorUp", () => simulation.adjustOperators(1));
bindButton("paceDown", () => simulation.adjustPace(-0.1));
bindButton("paceUp", () => simulation.adjustPace(0.1));
bindButton("qualityButton", () => simulation.toggleQualityMode());

function updateHud(snapshot) {
  el.shiftState.textContent = snapshot.running ? `Minuto ${Math.floor(snapshot.elapsed / 60)} de 48` : "Turno en pausa";
  el.taktValue.textContent = `${snapshot.taktTime.toFixed(1)}s`;
  el.cycleValue.textContent = `${snapshot.actualCycle.toFixed(1)}s`;
  el.demandValue.textContent = `${snapshot.demand}`;
  el.deliveredValue.textContent = `${snapshot.delivered}`;
  el.wipValue.textContent = `${snapshot.wip}`;
  el.lateValue.textContent = `${snapshot.late}`;
  el.scrapValue.textContent = `${snapshot.scrap}`;
  el.scoreValue.textContent = `${snapshot.score}`;
  el.operatorValue.textContent = `${snapshot.operators}`;
  el.paceValue.textContent = `${snapshot.pace.toFixed(2)}x`;
  el.qualityButton.textContent = snapshot.qualityMode ? "Inspección reforzada" : "Inspección normal";
  el.qualityButton.classList.toggle("is-on", snapshot.qualityMode);

  const ratio = snapshot.actualCycle / snapshot.taktTime;
  const gauge = Math.max(0, Math.min(100, 50 + (1 - ratio) * 70));
  el.balanceGauge.style.width = `${gauge}%`;
  el.balanceGauge.className = "gauge-fill";
  if (ratio > 1.08) el.balanceGauge.classList.add("danger");
  if (ratio < 0.86) el.balanceGauge.classList.add("warning");

  if (!snapshot.running) {
    el.coachTip.textContent = "Inicia el turno y observa si la línea entrega al ritmo del cliente.";
  } else if (ratio > 1.08) {
    el.coachTip.textContent = "Tu ciclo es mayor que el takt: agrega capacidad o reduce pérdidas.";
  } else if (ratio < 0.86) {
    el.coachTip.textContent = "Vas demasiado rápido: sube WIP y riesgo de sobreproducción.";
  } else if (snapshot.late > 0) {
    el.coachTip.textContent = "Hay atraso acumulado. Mantén el balance hasta recuperar entregas.";
  } else {
    el.coachTip.textContent = "Buen balance: el cliente marca el pulso y la línea responde.";
  }
}

updateHud(simulation.snapshot());

function roundedRect(ctx, x, y, width, height, radius, fill, stroke, lineWidth = 1) {
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.lineTo(x + width - radius, y);
  ctx.quadraticCurveTo(x + width, y, x + width, y + radius);
  ctx.lineTo(x + width, y + height - radius);
  ctx.quadraticCurveTo(x + width, y + height, x + width - radius, y + height);
  ctx.lineTo(x + radius, y + height);
  ctx.quadraticCurveTo(x, y + height, x, y + height - radius);
  ctx.lineTo(x, y + radius);
  ctx.quadraticCurveTo(x, y, x + radius, y);
  ctx.closePath();
  ctx.fillStyle = fill;
  ctx.fill();
  if (stroke) {
    ctx.strokeStyle = stroke;
    ctx.lineWidth = lineWidth;
    ctx.stroke();
  }
}

new CanvasRenderer();
