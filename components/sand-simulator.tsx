"use client";

import { useEffect, useRef, useState, type PointerEvent } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { MousePointer2, RefreshCcw, Zap } from "lucide-react";

const CANVAS_SIZE = 400;
const GRID_SIZE = 80;
const CELL_SIZE = CANVAS_SIZE / GRID_SIZE;
const BRUSH = 3;
const DEMO_FRAMES = 420;
const HUES = [
  { hue: 200, name: "Blue" },
  { hue: 30, name: "Orange" },
  { hue: 280, name: "Purple" },
  { hue: 150, name: "Green" },
];

const emptyGrid = () => Array.from({ length: GRID_SIZE }, () => Array<number>(GRID_SIZE).fill(0));

export default function SandSimulator() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const gridRef = useRef(emptyGrid());
  // Grid cell under the pressed pointer, or null while nothing is pressed
  const pourRef = useRef<{ row: number; col: number } | null>(null);
  const demoFrameRef = useRef(0);
  const [hue, setHue] = useState(HUES[0].hue);
  const hueRef = useRef(hue);
  const [isInView, setIsInView] = useState(false);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setIsInView(entry.isIntersecting));
    if (canvasRef.current) observer.observe(canvasRef.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const ctx = canvasRef.current?.getContext("2d");
    if (!ctx || !isInView) return;

    const pour = (row: number, col: number, color: number) => {
      const grid = gridRef.current;
      for (let r = row - BRUSH; r <= row + BRUSH; r++) {
        for (let c = col - BRUSH; c <= col + BRUSH; c++) {
          if (grid[r]?.[c] === 0 && Math.random() < 0.35) {
            grid[r][c] = color + (Math.random() * 20 - 10);
          }
        }
      }
    };

    const step = () => {
      const grid = gridRef.current;
      const next = emptyGrid();
      const last = GRID_SIZE - 1;
      // Bottom row first, checking cells already claimed, so no grain is ever overwritten
      for (let r = last; r >= 0; r--) {
        for (let c = 0; c < GRID_SIZE; c++) {
          const grain = grid[r][c];
          if (!grain) continue;
          const side = Math.random() < 0.5 ? 1 : -1;
          const target = r < last ? [c, c + side, c - side].find((t) => next[r + 1][t] === 0) : undefined;
          if (target === undefined) next[r][c] = grain;
          else next[r + 1][target] = grain;
        }
      }
      gridRef.current = next;
    };

    const draw = () => {
      ctx.clearRect(0, 0, CANVAS_SIZE, CANVAS_SIZE);
      gridRef.current.forEach((row, r) => row.forEach((grain, c) => {
        if (!grain) return;
        ctx.fillStyle = `hsl(${grain}, 80%, 60%)`;
        ctx.fillRect(c * CELL_SIZE, r * CELL_SIZE, CELL_SIZE, CELL_SIZE);
      }));
    };

    let frameId = 0;
    const update = () => {
      const pointer = pourRef.current;
      if (pointer) {
        pour(pointer.row, pointer.col, hueRef.current);
      } else if (!reduceMotion && demoFrameRef.current < DEMO_FRAMES) {
        // Pours a few dunes by itself until the visitor takes over
        const t = demoFrameRef.current++;
        const { hue: demoHue } = HUES[Math.floor((t / DEMO_FRAMES) * HUES.length)];
        if (t % 3 === 0) pour(BRUSH, Math.round(GRID_SIZE / 2 + Math.sin(t / 38) * 26), demoHue);
      }
      step();
      draw();
      frameId = requestAnimationFrame(update);
    };
    update();
    return () => cancelAnimationFrame(frameId);
  }, [isInView, reduceMotion]);

  const aim = (e: PointerEvent<HTMLCanvasElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    pourRef.current = {
      row: Math.floor(((e.clientY - rect.top) / rect.height) * GRID_SIZE),
      col: Math.floor(((e.clientX - rect.left) / rect.width) * GRID_SIZE),
    };
  };
  const stopDemo = () => { demoFrameRef.current = DEMO_FRAMES; };
  const release = () => { pourRef.current = null; };

  return (
    <section id="sand" className="py-16 md:py-24 max-w-7xl mx-auto px-6 overflow-hidden">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <div className="flex items-center gap-4 mb-6">
            <span className="font-mono text-sm tracking-widest text-accent uppercase">04. EXPERIMENT</span>
            <div className="h-[1px] w-24 bg-border-strong" />
          </div>
          <h2 className="text-3xl md:text-5xl font-bold text-text-primary uppercase tracking-tight mb-6">
            The Sand <br className="hidden md:block" /> Simulation
          </h2>
          <p className="text-text-secondary text-lg leading-relaxed max-w-md mb-8">
            A custom physics engine built from scratch. Simulates falling sand as a cellular automaton, with gravity and collision.
            This is a simplified version of the logic used in my Sand Art Project.
            Press and drag on the canvas to try it!
          </p>

          <div className="space-y-6">
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-xl bg-bg-elevated border border-border-default flex items-center justify-center text-accent shrink-0">
                <MousePointer2 className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-text-primary font-bold">Interactive Painting</h3>
                <p className="text-text-secondary text-sm mt-1">Press and drag to spawn particles. Watch them react to gravity and collision.</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-xl bg-bg-elevated border border-border-default flex items-center justify-center text-accent shrink-0">
                <Zap className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-text-primary font-bold">Optimized Engine</h3>
                <p className="text-text-secondary text-sm mt-1">Grid-based cellular automata ensures smooth performance even with thousands of particles.</p>
              </div>
            </div>
          </div>

          <a
            href="#project-sand-art"
            className="mt-10 inline-flex items-center px-6 py-3 rounded-full bg-accent text-bg-base font-bold hover:bg-accent/85 transition-colors"
          >
            View Full Project
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
        >
          <div className="bg-bg-surface border border-border-default rounded-3xl overflow-hidden shadow-2xl shadow-black/10 dark:shadow-black/40">
            <div className="h-12 bg-bg-elevated border-b border-border-default flex items-center justify-between pl-5 pr-3">
              <div className="flex gap-2">
                <div className="w-2.5 h-2.5 rounded-full bg-[#ff5f56]" />
                <div className="w-2.5 h-2.5 rounded-full bg-[#ffbd2e]" />
                <div className="w-2.5 h-2.5 rounded-full bg-[#27c93f]" />
              </div>
              <span className="font-mono text-[11px] text-text-tertiary tracking-widest uppercase">sand_kernel.bin</span>
              <button
                type="button"
                aria-label="Clear the sand"
                title="Clear the sand"
                className="p-2 rounded-md text-text-secondary hover:text-accent transition-colors"
                onClick={() => { stopDemo(); gridRef.current = emptyGrid(); }}
              >
                <RefreshCcw className="w-4 h-4" />
              </button>
            </div>

            {/* pan-y: sideways drags and taps paint, a vertical swipe still scrolls the page on phones */}
            <canvas
              ref={canvasRef}
              width={CANVAS_SIZE}
              height={CANVAS_SIZE}
              role="img"
              aria-label="Falling sand simulation. Press and drag to pour sand."
              className="block w-full aspect-square bg-bg-base cursor-crosshair touch-pan-y"
              onPointerDown={(e) => { stopDemo(); e.currentTarget.setPointerCapture(e.pointerId); aim(e); }}
              onPointerMove={(e) => { if (pourRef.current) aim(e); }}
              onPointerUp={release}
              onPointerCancel={release}
            />
          </div>

          <div className="mt-6 flex justify-center gap-4">
            {HUES.map(({ hue: h, name }) => (
              <button
                key={h}
                type="button"
                aria-pressed={hue === h}
                aria-label={`${name} sand`}
                title={`${name} sand`}
                className={`w-9 h-9 rounded-full border-2 transition ${hue === h ? "border-text-primary scale-110" : "border-transparent opacity-60 hover:opacity-100"}`}
                style={{ backgroundColor: `hsl(${h}, 80%, 60%)` }}
                onClick={() => { setHue(h); hueRef.current = h; }}
              />
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
