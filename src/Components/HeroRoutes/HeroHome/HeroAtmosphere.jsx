import { useEffect, useRef } from "react";

/**
 * Ambient light for the hero: sparse platinum motes drifting up through the
 * photograph like dust in late sun, plus a few out-of-focus bokeh discs.
 * Depth-layered parallax follows the cursor; motes part softly around it.
 * Canvas + pre-rendered sprites, paused when off-screen.
 */
const TINT = "232, 239, 247"; // platinum from the existing palette

function makeSprite(size, stops) {
  const c = document.createElement("canvas");
  c.width = c.height = size;
  const g = c.getContext("2d");
  const grad = g.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  stops.forEach(([o, a]) => grad.addColorStop(o, `rgba(${TINT}, ${a})`));
  g.fillStyle = grad;
  g.fillRect(0, 0, size, size);
  return c;
}

export default function HeroAtmosphere({ active }) {
  const canvasRef = useRef(null);
  const activeRef = useRef(active);
  useEffect(() => {
    activeRef.current = active;
  }, [active]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext("2d");
    const host = canvas.parentElement.closest("section") || canvas.parentElement;

    const mote = makeSprite(64, [[0, 1], [0.18, 0.85], [0.45, 0.22], [1, 0]]);
    const bokeh = makeSprite(128, [[0, 0.55], [0.62, 0.42], [0.86, 0.18], [1, 0]]);

    let w = 0;
    let h = 0;
    let dpr = 1;
    let motes = [];
    let discs = [];
    const mouse = { x: -9999, y: -9999, px: 0, py: 0, tx: 0, ty: 0 };

    const rand = (a, b) => a + Math.random() * (b - a);
    const spawnMote = (anywhere) => {
      const z = Math.pow(Math.random(), 1.6); // most motes far away, a few close
      return {
        x: rand(0, w),
        y: anywhere ? rand(0, h) : h + rand(10, 60),
        z,
        r: 1.2 + z * 3.4,
        vy: 0.08 + z * 0.32,
        sway: rand(0.25, 0.9),
        phase: rand(0, Math.PI * 2),
        tw: rand(0.6, 1.4),
        ox: 0,
        oy: 0,
      };
    };
    const spawnDisc = () => ({
      x: rand(0, w),
      y: rand(h * 0.05, h * 0.85),
      r: rand(18, 54),
      a: rand(0.05, 0.11),
      vx: rand(-0.05, 0.05),
      vy: rand(-0.06, -0.015),
      phase: rand(0, Math.PI * 2),
      z: rand(0.8, 1.4),
    });

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = rect.width;
      h = rect.height;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.round(Math.min(110, Math.max(36, (w * h) / 15000)));
      motes = Array.from({ length: count }, () => spawnMote(true));
      discs = Array.from({ length: w < 640 ? 4 : 8 }, spawnDisc);
    };

    const onMove = (e) => {
      if (e.pointerType && e.pointerType !== "mouse") return;
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
      mouse.tx = (mouse.x / rect.width - 0.5) * 2;
      mouse.ty = (mouse.y / rect.height - 0.5) * 2;
    };
    const onLeave = () => {
      mouse.x = mouse.y = -9999;
      mouse.tx = mouse.ty = 0;
    };

    let raf = 0;
    let visible = true;
    let last = performance.now();
    let fade = 0;

    const frame = (now) => {
      raf = requestAnimationFrame(frame);
      const dt = Math.min(48, now - last) / 16.667;
      last = now;
      const t = now / 1000;

      fade += ((activeRef.current ? 1 : 0) - fade) * 0.02 * dt;
      mouse.px += (mouse.tx - mouse.px) * 0.04 * dt;
      mouse.py += (mouse.ty - mouse.py) * 0.04 * dt;

      ctx.clearRect(0, 0, w, h);
      if (fade < 0.01) return;
      ctx.globalCompositeOperation = "lighter";

      // Bokeh — deep background, strongest parallax
      for (const d of discs) {
        d.x += d.vx * dt;
        d.y += d.vy * dt;
        if (d.y < -d.r * 2) Object.assign(d, spawnDisc(), { y: h + d.r });
        const breathe = 0.75 + 0.25 * Math.sin(t * 0.5 + d.phase);
        const dx = d.x - mouse.px * 34 * d.z;
        const dy = d.y - mouse.py * 22 * d.z;
        ctx.globalAlpha = d.a * breathe * fade;
        ctx.drawImage(bokeh, dx - d.r, dy - d.r, d.r * 2, d.r * 2);
      }

      // Motes
      for (const m of motes) {
        m.y -= m.vy * dt;
        const sway = Math.sin(t * m.sway + m.phase) * (6 + m.z * 10);

        // part around the cursor
        const bx = m.x + sway;
        const ddx = bx - mouse.x;
        const ddy = m.y - mouse.y;
        const dist2 = ddx * ddx + ddy * ddy;
        if (dist2 < 140 * 140) {
          const dist = Math.sqrt(dist2) || 1;
          const push = (1 - dist / 140) * 2.2 * (0.4 + m.z);
          m.ox += (ddx / dist) * push * dt;
          m.oy += (ddy / dist) * push * dt;
        }
        m.ox *= Math.pow(0.94, dt);
        m.oy *= Math.pow(0.94, dt);

        if (m.y < -20) Object.assign(m, spawnMote(false));

        const x = bx + m.ox - mouse.px * 16 * m.z;
        const y = m.y + m.oy - mouse.py * 10 * m.z;
        // fade in from the floor, out near the top
        const edge = Math.min(1, (h - m.y) / 140, m.y / (h * 0.35));
        const twinkle = 0.55 + 0.45 * Math.sin(t * m.tw * 2 + m.phase);
        ctx.globalAlpha = Math.max(0, (0.22 + m.z * 0.6) * twinkle * edge * fade);
        const s = m.r * 2.6;
        ctx.drawImage(mote, x - s / 2, y - s / 2, s, s);
      }
      ctx.globalAlpha = 1;
      ctx.globalCompositeOperation = "source-over";
    };

    const start = () => {
      if (raf || !visible) return;
      last = performance.now();
      raf = requestAnimationFrame(frame);
    };
    const stop = () => {
      cancelAnimationFrame(raf);
      raf = 0;
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) start();
      else stop();
    });
    io.observe(canvas);
    host.addEventListener("pointermove", onMove);
    host.addEventListener("pointerleave", onLeave);
    start();

    return () => {
      stop();
      ro.disconnect();
      io.disconnect();
      host.removeEventListener("pointermove", onMove);
      host.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return <canvas ref={canvasRef} className="absolute inset-0 w-full h-full pointer-events-none" aria-hidden="true" />;
}
