type Vec2 = { x: number; y: number };

type Ctx2D = CanvasRenderingContext2D & {
  running?: boolean;
  frame?: number;
};

interface OscillatorInit {
  phase?: number;
  offset?: number;
  frequency?: number;
  amplitude?: number;
}

class Oscillator {
  phase: number;
  offset: number;
  frequency: number;
  amplitude: number;
  private _value = 0;

  constructor(e: OscillatorInit = {}) {
    this.phase = e.phase ?? 0;
    this.offset = e.offset ?? 0;
    this.frequency = e.frequency ?? 0.001;
    this.amplitude = e.amplitude ?? 1;
  }

  update(): number {
    this.phase += this.frequency;
    this._value = this.offset + Math.sin(this.phase) * this.amplitude;
    return this._value;
  }

  value(): number {
    return this._value;
  }
}

class ParticleNode {
  x = 0;
  y = 0;
  vx = 0;
  vy = 0;
}

interface LineInit {
  spring: number;
}

const E = {
  debug: true,
  friction: 0.5,
  trails: 80,
  size: 50,
  dampening: 0.025,
  tension: 0.99,
};

class Line {
  spring: number;
  friction: number;
  nodes: ParticleNode[] = [];

  constructor(e: LineInit) {
    this.spring = e.spring + 0.1 * Math.random() - 0.05;
    this.friction = E.friction + 0.01 * Math.random() - 0.005;
    for (let i = 0; i < E.size; i++) {
      const t = new ParticleNode();
      t.x = pos.x;
      t.y = pos.y;
      this.nodes.push(t);
    }
  }

  update() {
    let e = this.spring;
    let t = this.nodes[0];
    t.vx += (pos.x - t.x) * e;
    t.vy += (pos.y - t.y) * e;

    for (let i = 0, a = this.nodes.length; i < a; i++) {
      t = this.nodes[i];
      if (i > 0) {
        const n = this.nodes[i - 1];
        t.vx += (n.x - t.x) * e;
        t.vy += (n.y - t.y) * e;
        t.vx += n.vx * E.dampening;
        t.vy += n.vy * E.dampening;
      }
      t.vx *= this.friction;
      t.vy *= this.friction;
      t.x += t.vx;
      t.y += t.vy;
      e *= E.tension;
    }
  }

  draw(ctx: Ctx2D) {
    if (this.nodes.length < 2) return;

    let n = this.nodes[0].x;
    let i = this.nodes[0].y;

    ctx.beginPath();
    ctx.moveTo(n, i);

    let a = 1;
    const o = this.nodes.length - 2;
    for (; a < o; a++) {
      const e = this.nodes[a];
      const t = this.nodes[a + 1];
      n = 0.5 * (e.x + t.x);
      i = 0.5 * (e.y + t.y);
      ctx.quadraticCurveTo(e.x, e.y, n, i);
    }

    const e = this.nodes[a];
    const t = this.nodes[a + 1];
    ctx.quadraticCurveTo(e.x, e.y, t.x, t.y);
    ctx.stroke();
    ctx.closePath();
  }
}

let ctx: Ctx2D | null = null;
let osc: Oscillator;
let pos: Vec2 = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
let lines: Line[] = [];
let rafId: number | null = null;

function render() {
  if (!ctx || !ctx.running) return;

  ctx.globalCompositeOperation = "source-over";
  ctx.clearRect(0, 0, ctx.canvas.width, ctx.canvas.height);
  ctx.globalCompositeOperation = "lighter";

  ctx.strokeStyle = `hsla(${Math.round(osc.update())},100%,50%,0.025)`;
  ctx.lineWidth = 10;

  for (let t = 0; t < E.trails; t++) {
    const line = lines[t];
    line.update();
    line.draw(ctx);
  }

  ctx.frame = (ctx.frame ?? 0) + 1;
  rafId = window.requestAnimationFrame(render);
}

function buildLines() {
  lines = [];
  for (let i = 0; i < E.trails; i++) {
    lines.push(new Line({ spring: 0.45 + (i / E.trails) * 0.025 }));
  }
}

function pointerUpdater(e: MouseEvent | TouchEvent) {
  if ("touches" in e) {
    if (e.touches.length > 0) {
      pos.x = e.touches[0].pageX;
      pos.y = e.touches[0].pageY;
    }
  } else {
    pos.x = e.clientX;
    pos.y = e.clientY;
  }
  e.preventDefault?.();
}

function onPointerBootstrap(e: MouseEvent | TouchEvent) {
  document.removeEventListener("mousemove", onPointerBootstrap as any);
  document.removeEventListener("touchstart", onPointerBootstrap as any);

  document.addEventListener("mousemove", pointerUpdater as any, {
    passive: false,
  });
  document.addEventListener("touchmove", pointerUpdater as any, {
    passive: false,
  });
  document.addEventListener(
    "touchstart",
    (te: TouchEvent) => {
      if (te.touches.length === 1) {
        pos.x = te.touches[0].pageX;
        pos.y = te.touches[0].pageY;
      }
    },
    { passive: true }
  );

  pointerUpdater(e);
  buildLines();
  render();
}

function resizeCanvas() {
  if (!ctx) return;
  ctx.canvas.width = window.innerWidth - 20;
  ctx.canvas.height = window.innerHeight;
}

export function renderCanvas() {
  const el = document.getElementById("canvas") as HTMLCanvasElement | null;
  if (!el) {
    if (E.debug) console.warn("[canvas] #canvas not found");
    return;
  }
  const context = el.getContext("2d");
  if (!context) {
    if (E.debug) console.warn("[canvas] 2D context not available");
    return;
  }
  ctx = context as Ctx2D;
  ctx.running = true;
  ctx.frame = 1;

  osc = new Oscillator({
    phase: Math.random() * 2 * Math.PI,
    amplitude: 85,
    frequency: 0.0015,
    offset: 285,
  });

  document.addEventListener("mousemove", onPointerBootstrap as any, {
    passive: false,
  });
  document.addEventListener("touchstart", onPointerBootstrap as any, {
    passive: false,
  });

  document.body.addEventListener("orientationchange", resizeCanvas);
  window.addEventListener("resize", resizeCanvas);

  window.addEventListener("focus", () => {
    if (ctx && !ctx.running) {
      ctx.running = true;
      render();
    }
  });

  window.addEventListener("blur", () => {
    if (ctx) ctx.running = false;
    if (rafId !== null) {
      cancelAnimationFrame(rafId);
      rafId = null;
    }
  });

  pos = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
  resizeCanvas();
}

export function destroyCanvas() {
  document.removeEventListener("mousemove", onPointerBootstrap as any);
  document.removeEventListener("touchstart", onPointerBootstrap as any);
  document.removeEventListener("mousemove", pointerUpdater as any);
  document.removeEventListener("touchmove", pointerUpdater as any);
  document.body.removeEventListener("orientationchange", resizeCanvas);
  window.removeEventListener("resize", resizeCanvas);
  window.removeEventListener("focus", () => {});
  window.removeEventListener("blur", () => {});
  if (rafId !== null) cancelAnimationFrame(rafId);
  if (ctx) ctx.running = false;
  ctx = null;
}
