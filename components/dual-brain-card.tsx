"use client";

import { useEffect, useState } from "react";
import { Check } from "lucide-react";
import { useReducedMotion } from "framer-motion";
import { dualBrainData } from "@/lib/data";

const { codeLines, pmItems } = dualBrainData;
const TOTAL_CHARS = codeLines.reduce((sum, line) => sum + line.text.length, 0);
const LINE_STARTS = codeLines.map((_, i) => codeLines.slice(0, i).reduce((sum, line) => sum + line.text.length, 0));

const lineColor = (line: (typeof codeLines)[number]) =>
  line.type === "comment" ? "text-text-tertiary italic" :
  line.type === "import" ? "text-purple-700 dark:text-[#bb9af7]" :
  line.text.includes("generateMeme") ? "text-blue-700 dark:text-[#7aa2f7]" :
  line.text.includes("Ollama") ? "text-orange-700 dark:text-[#e0af68]" :
  "";

export default function DualBrainCard() {
  const reduceMotion = useReducedMotion();
  const [typed, setTyped] = useState(0);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    if (reduceMotion) {
      setTyped(TOTAL_CHARS);
      setStarted(true);
      return;
    }
    // On a first visit the loader covers the card for about a second
    const delay = document.documentElement.classList.contains("boot") ? 1500 : 600;
    let interval: ReturnType<typeof setInterval>;
    const start = setTimeout(() => {
      setStarted(true);
      let count = 0;
      interval = setInterval(() => {
        count += 1;
        setTyped(count);
        if (count >= TOTAL_CHARS) clearInterval(interval);
      }, 16);
    }, delay);
    return () => {
      clearTimeout(start);
      clearInterval(interval);
    };
  }, [reduceMotion]);

  return (
    <div className="relative flex flex-col sm:flex-row w-full bg-bg-surface border border-border-default rounded-2xl overflow-hidden shadow-2xl shadow-black/10 dark:shadow-black/40">
      {/* Code Side */}
      <div className="w-full sm:w-[56%] p-5 border-b sm:border-b-0 sm:border-r border-border-default bg-bg-elevated/60">
        <div className="flex items-center gap-1.5 mb-4">
          <div className="w-2.5 h-2.5 rounded-full bg-[#ff5f56]" />
          <div className="w-2.5 h-2.5 rounded-full bg-[#ffbd2e]" />
          <div className="w-2.5 h-2.5 rounded-full bg-[#27c93f]" />
          <span className="ml-2 font-mono text-[10px] text-text-tertiary uppercase tracking-wider">engineer_mode</span>
        </div>

        <div className="font-mono text-[11px] leading-[1.7] text-text-secondary whitespace-pre-wrap">
          {codeLines.map((line, i) => {
            const shown = Math.max(0, Math.min(line.text.length, typed - LINE_STARTS[i]));
            return (
              <div key={i} className={`min-h-[1.7em] ${lineColor(line)}`}>
                {/* The untyped rest is laid out but invisible, so typing never moves the page */}
                {line.text.slice(0, shown)}
                <span className="opacity-0">{line.text.slice(shown)}</span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Product Side */}
      <div className="flex-1 p-5">
        <div className="flex items-center justify-between mb-5">
          <span className="font-mono text-[10px] text-text-tertiary uppercase tracking-wider">product_mode</span>
          <span className="w-1.5 h-1.5 rounded-full bg-pm-accent animate-pulse" />
        </div>

        <ul className="space-y-3 font-mono text-xs">
          {pmItems.map((item, i) => (
            <li
              key={item.text}
              style={{ transitionDelay: `${i * 350}ms` }}
              className={`flex items-start gap-3 transition-opacity duration-300 ${started ? "opacity-100" : "opacity-0"}`}
            >
              <span className={`mt-0.5 w-4 h-4 rounded-sm border flex items-center justify-center shrink-0 ${
                item.active ? "border-pm-accent bg-pm-accent/10" : "border-border-strong bg-bg-elevated"
              }`}>
                {item.done && <Check className="w-3 h-3 text-text-primary" />}
                {item.active && <span className="w-1.5 h-1.5 bg-pm-accent rounded-full" />}
              </span>
              <span className={item.done ? "text-text-secondary line-through decoration-text-tertiary" : "text-text-primary"}>
                {item.text}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
