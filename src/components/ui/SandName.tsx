"use client";

import { useEffect, useRef, useState } from "react";

type Props = {
  text: string;
  /** Start the "sand pouring in" entrance (after the loader). */
  play: boolean;
  className?: string;
};

/** Sand palette: pale cream grains with lime and green specks. */
const PALETTE: [string, number][] = [
  ["#EEF3DE", 0.46],
  ["#DCE8B8", 0.26],
  ["#C6F36A", 0.15],
  ["#9FD67A", 0.09],
  ["#5E8A68", 0.04],
];
const HIGHLIGHT = "#FBFFF0";
const PAD = 40; // canvas bleed around the heading so grains can move outside it
const MAX_GRAINS = 14000;

const easeOut = (t: number) => 1 - Math.pow(1 - t, 3);

function pickColor() {
  let r = Math.random();
  for (let i = 0; i < PALETTE.length; i++) {
    r -= PALETTE[i][1];
    if (r <= 0) return i;
  }
  return 0;
}

/**
 * Renders a heading as thousands of sand grains on a 2D canvas.
 *  - Entrance: grains pour down and settle into the letters, left to right.
 *  - Idle: a gust of wind sweeps across, ruffling and brightening the grains,
 *    while loose grains drift over the surface.
 *  - Pointer: grains scatter away from the cursor and settle back.
 * The real text stays in the DOM (transparent) for layout, SEO and screen readers.
 */
export function SandName({ text, play, className = "" }: Props) {
  const h1Ref = useRef<HTMLHeadingElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const wordRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const playRef = useRef(play);
  const startRef = useRef<number | null>(null);
  const [active, setActive] = useState(false); // canvas has taken over from the DOM text

  useEffect(() => {
    playRef.current = play;
    if (play && startRef.current === null) startRef.current = performance.now();
  }, [play]);

  useEffect(() => {
    const h1 = h1Ref.current;
    const canvas = canvasRef.current;
    if (!h1 || !canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    let visible = true;
    let disposed = false;
    let assembled = false;

    // Grain state (typed arrays keep this fast with ~10k grains)
    let n = 0;
    let hx = new Float32Array(0), hy = hx, x = hx, y = hx, vx = hx, vy = hx, sx = hx, sy = hx, delay = hx;
    let size = 2;
    let buckets: number[][] = [];
    let W = 0, H = 0;

    // Loose grains blowing over the letters
    const drift = Array.from({ length: 90 }, () => ({ x: 0, y: 0, v: 0, a: 0, ph: 0 }));

    const pointer = { x: -9999, y: -9999 };

    function build(firstBuild: boolean) {
      const rect = h1!.getBoundingClientRect();
      W = Math.ceil(rect.width) + PAD * 2;
      H = Math.ceil(rect.height) + PAD * 2;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas!.width = W * dpr;
      canvas!.height = H * dpr;
      canvas!.style.width = `${W}px`;
      canvas!.style.height = `${H}px`;
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);

      // Draw the text off-screen exactly where the DOM words sit, then sample it
      const cs = getComputedStyle(h1!);
      const fontSize = parseFloat(cs.fontSize);
      const off = document.createElement("canvas");
      off.width = W;
      off.height = H;
      const o = off.getContext("2d", { willReadFrequently: true })!;
      o.font = `${cs.fontWeight} ${fontSize}px ${cs.fontFamily}`;
      o.textBaseline = "middle";
      o.fillStyle = "#fff";
      if ("letterSpacing" in o) (o as CanvasRenderingContext2D & { letterSpacing: string }).letterSpacing = cs.letterSpacing;
      wordRefs.current.forEach((el) => {
        if (!el) return;
        const r = el.getBoundingClientRect();
        o.fillText(el.textContent ?? "", r.left - rect.left + PAD, r.top - rect.top + PAD + r.height / 2);
      });

      const data = o.getImageData(0, 0, W, H).data;
      let gap = Math.max(2, Math.round(fontSize / 50));
      let pts: number[] = [];
      for (;;) {
        pts = [];
        for (let py = 0; py < H; py += gap)
          for (let px = 0; px < W; px += gap) if (data[(py * W + px) * 4 + 3] > 140) pts.push(px, py);
        if (pts.length / 2 <= MAX_GRAINS) break;
        gap += 1;
      }
      size = Math.max(1.3, gap * 0.95);

      n = pts.length / 2;
      hx = new Float32Array(n); hy = new Float32Array(n);
      x = new Float32Array(n); y = new Float32Array(n);
      vx = new Float32Array(n); vy = new Float32Array(n);
      sx = new Float32Array(n); sy = new Float32Array(n);
      delay = new Float32Array(n);
      buckets = PALETTE.map(() => []);

      for (let i = 0; i < n; i++) {
        // A little jitter so the grains don't sit on a visible grid
        hx[i] = pts[i * 2] + (Math.random() - 0.5) * gap * 0.6;
        hy[i] = pts[i * 2 + 1] + (Math.random() - 0.5) * gap * 0.6;
        // Entrance: poured from above, sweeping left → right
        sx[i] = hx[i] + (Math.random() - 0.5) * 60;
        sy[i] = hy[i] - 120 - Math.random() * 220;
        delay[i] = (hx[i] / W) * 0.9 + Math.random() * 0.35;
        const settled = !firstBuild || assembled || reduce;
        x[i] = settled ? hx[i] : sx[i];
        y[i] = settled ? hy[i] : sy[i];
        buckets[pickColor()].push(i);
      }

      drift.forEach((d) => {
        d.x = Math.random() * W;
        d.y = PAD + Math.random() * (H - PAD * 2);
        d.v = 0.4 + Math.random() * 0.9;
        d.a = 0.25 + Math.random() * 0.5;
        d.ph = Math.random() * Math.PI * 2;
      });
    }

    function draw(time: number) {
      ctx!.clearRect(0, 0, W, H);
      const start = startRef.current;
      if (!playRef.current || start === null) return; // nothing until the loader leaves

      const t = (time - start) / 1000;
      const entranceDone = t > 2.4;
      if (entranceDone) assembled = true;

      // Wind gust sweeping across every ~5.5s
      const cycle = 5.5;
      const gx = ((t % cycle) / cycle) * (W + 400) - 200;
      const highlights: number[] = [];

      for (let b = 0; b < buckets.length; b++) {
        ctx!.fillStyle = PALETTE[b][0];
        const list = buckets[b];
        for (let k = 0; k < list.length; k++) {
          const i = list[k];

          if (!assembled && !reduce) {
            // Pouring in
            const p = Math.min(1, Math.max(0, (t - delay[i]) / 1.1));
            if (p <= 0) continue;
            const e = easeOut(p);
            x[i] = sx[i] + (hx[i] - sx[i]) * e;
            y[i] = sy[i] + (hy[i] - sy[i]) * e;
          } else if (!reduce) {
            // Spring back home, pushed by the cursor and the wind
            let fx = (hx[i] - x[i]) * 0.06;
            let fy = (hy[i] - y[i]) * 0.06;

            const dx = x[i] - pointer.x;
            const dy = y[i] - pointer.y;
            const d2 = dx * dx + dy * dy;
            if (d2 < 4900) {
              const f = (1 - Math.sqrt(d2) / 70) * 2.2;
              const inv = 1 / (Math.sqrt(d2) + 0.01);
              fx += dx * inv * f;
              fy += dy * inv * f;
            }

            const wd = Math.abs(hx[i] - gx);
            if (wd < 90) {
              const w = 1 - wd / 90;
              fx += w * 0.35;
              fy -= w * 0.12 * Math.sin(hx[i] * 0.05 + t * 3);
              if (w > 0.55 && (i & 3) === 0) highlights.push(i);
            }

            vx[i] = (vx[i] + fx) * 0.82;
            vy[i] = (vy[i] + fy) * 0.82;
            x[i] += vx[i];
            y[i] += vy[i];
          }

          ctx!.fillRect(x[i], y[i], size, size);
        }
      }

      // Bright glints riding the gust
      if (highlights.length) {
        ctx!.fillStyle = HIGHLIGHT;
        for (const i of highlights) ctx!.fillRect(x[i], y[i], size, size);
      }

      // Loose grains drifting over the letters
      if (!reduce && t > 1) {
        ctx!.fillStyle = "#DCE8B8";
        for (const d of drift) {
          d.x += d.v;
          if (d.x > W) d.x = -10;
          const yy = d.y + Math.sin(t * 1.4 + d.ph) * 6;
          ctx!.globalAlpha = d.a * Math.min(1, (t - 1) / 1.5);
          ctx!.fillRect(d.x, yy, size * 0.9, size * 0.9);
        }
        ctx!.globalAlpha = 1;
      }
    }

    function loop(time: number) {
      if (disposed) return;
      if (visible) draw(time);
      raf = requestAnimationFrame(loop);
    }

    // Pointer in canvas space
    const onMove = (e: PointerEvent) => {
      const r = canvas!.getBoundingClientRect();
      pointer.x = e.clientX - r.left;
      pointer.y = e.clientY - r.top;
    };
    const onLeave = () => {
      pointer.x = pointer.y = -9999;
    };

    const io = new IntersectionObserver(([entry]) => (visible = entry.isIntersecting));
    io.observe(canvas);

    let resizeTimer: ReturnType<typeof setTimeout>;
    let lastW = 0;
    let lastH = 0;
    const ro = new ResizeObserver((entries) => {
      // Rebuild when the heading changes width OR height (the font size now
      // also depends on the screen height, so a height-only resize matters)
      const { width: w, height: h } = entries[0].contentRect;
      if (Math.abs(w - lastW) < 1 && Math.abs(h - lastH) < 1) return;
      lastW = w;
      lastH = h;
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => build(false), 120);
    });

    document.fonts.ready.then(() => {
      if (disposed) return;
      build(true);
      lastW = h1.getBoundingClientRect().width;
      lastH = h1.getBoundingClientRect().height;
      ro.observe(h1);
      setActive(true);
      window.addEventListener("pointermove", onMove, { passive: true });
      document.addEventListener("pointerleave", onLeave);
      raf = requestAnimationFrame(loop);
    });

    return () => {
      disposed = true;
      cancelAnimationFrame(raf);
      clearTimeout(resizeTimer);
      io.disconnect();
      ro.disconnect();
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
    };
  }, [text]);

  const words = text.split(" ");

  return (
    <h1 ref={h1Ref} className={`relative ${className}`} aria-label={text}>
      {/* Layout text — invisible once the sand canvas is running */}
      <span aria-hidden className={active ? "text-transparent select-none" : ""}>
        {words.map((w, i) => (
          <span key={i}>
            <span ref={(el) => { wordRefs.current[i] = el; }}>{w}</span>
            {i < words.length - 1 ? " " : ""}
          </span>
        ))}
      </span>
      <canvas
        ref={canvasRef}
        aria-hidden
        className="pointer-events-none absolute"
        style={{ left: -PAD, top: -PAD }}
      />
    </h1>
  );
}
