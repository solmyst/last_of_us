"use client";

import { useRef, useState, useEffect } from "react";
import { motion, AnimatePresence, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { decisionsLog, Decision } from "@/lib/data";

const CONTEXT_COLORS = {
  architecture: "var(--accent)",
  product: "var(--pm-accent)",
  build: "var(--amber)",
  scope: "var(--green)",
};

function TypewriterText({ text, startDelay = 0 }: { text: string; startDelay?: number }) {
  const [displayed, setDisplayed] = useState("");
  const [started, setStarted] = useState(false);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const startTimer = setTimeout(() => {
      setStarted(true);
    }, startDelay);
    return () => clearTimeout(startTimer);
  }, [startDelay]);

  useEffect(() => {
    if (!started) return;

    let i = 0;
    const interval = setInterval(() => {
      if (i <= text.length) {
        setDisplayed(text.substring(0, i));
        i++;
      } else {
        clearInterval(interval);
      }
    }, 25);

    return () => clearInterval(interval);
  }, [text, started]);

  return (
    <span>
      {reduceMotion ? text : displayed}
      {/* The untyped rest already takes its space, so the page does not move while typing */}
      {!reduceMotion && <span className="opacity-0">{text.slice(displayed.length)}</span>}
    </span>
  );
}

function DecisionAccordion({ decision }: { decision: Decision }) {
  const [isOpen, setIsOpen] = useState(false);
  const color = CONTEXT_COLORS[decision.context];

  return (
    <div
      className="relative pl-10 md:pl-12 group"
      data-cursor="expand"
    >
      {/* Dynamic left border for this item when open */}
      <motion.div
        initial={false}
        animate={{ height: isOpen ? "100%" : "0%" }}
        transition={{ duration: 0.4, ease: "easeInOut" }}
        className="absolute left-0 top-0 w-[2px]"
        style={{ background: color }}
      />

      {/* Header */}
      <motion.button
        className="w-full text-left py-6 flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-8 hover:bg-bg-elevated/60 transition-colors px-4 -ml-4 rounded-lg"
        type="button"
        aria-expanded={isOpen}
        onClick={() => setIsOpen(!isOpen)}
        whileHover={{ x: 4, transition: { type: "spring", stiffness: 400, damping: 30 } }}
      >
        <div className="flex items-center gap-4 sm:w-[210px] shrink-0">
          <span className="font-mono text-sm text-text-secondary">{decision.date}</span>
          <div className="flex items-center gap-2">
            <span className="rounded-full h-2 w-2" style={{ backgroundColor: color }} />
            <span className="font-mono text-[11px] uppercase tracking-wider text-text-tertiary">{decision.context}</span>
          </div>
        </div>

        <div className="flex-1 text-lg md:text-xl font-medium text-text-primary pr-8 relative">
          {decision.statement}
          <ChevronDown className={`absolute right-0 top-1/2 -mt-2.5 w-5 h-5 text-text-tertiary transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`} />
        </div>
      </motion.button>

      {/* Body */}
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden"
          >
            <div className="py-6 border-t border-border-subtle">
              <div className="grid sm:grid-cols-2 gap-4 mb-8">
                {/* Option A */}
                <div className="bg-bg-surface border border-border-default rounded-xl p-5 relative overflow-hidden">
                  {decision.chose === "B" && (
                    <motion.div
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: 1 }}
                      transition={{ duration: 0.4, delay: 0.3, ease: "easeOut" }}
                      className="absolute top-0 left-0 right-0 h-[2px] bg-text-tertiary/50 origin-left z-10"
                    />
                  )}
                  <div className={`relative z-0 ${decision.chose === "B" ? "opacity-80" : ""}`}>
                    <div className="flex items-start justify-between mb-2">
                      <span className="font-mono text-sm text-text-secondary">Option A</span>
                      {decision.chose === "A" && (
                        <svg width="14" height="14" viewBox="0 0 12 12" className="overflow-visible">
                          <motion.path
                            d="M2 6 L5 9 L10 3"
                            stroke="var(--green)"
                            strokeWidth="1.5"
                            fill="none"
                            strokeLinecap="round"
                            initial={{ pathLength: 0 }}
                            animate={{ pathLength: 1 }}
                            transition={{ duration: 0.3, delay: 0.2 }}
                          />
                        </svg>
                      )}
                    </div>
                    <h4 className="text-[15px] font-medium text-text-primary mb-2">{decision.optionA.label}</h4>
                    <p className="text-sm text-text-secondary">{decision.optionA.why}</p>
                  </div>
                </div>

                {/* Option B */}
                <div className="bg-bg-surface border border-border-default rounded-xl p-5 relative overflow-hidden">
                  {decision.chose === "A" && (
                    <motion.div
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: 1 }}
                      transition={{ duration: 0.4, delay: 0.3, ease: "easeOut" }}
                      className="absolute top-0 left-0 right-0 h-[2px] bg-text-tertiary/50 origin-left z-10"
                    />
                  )}
                  <div className={`relative z-0 ${decision.chose === "A" ? "opacity-80" : ""}`}>
                    <div className="flex items-start justify-between mb-2">
                      <span className="font-mono text-sm text-text-secondary">Option B</span>
                      {decision.chose === "B" && (
                        <svg width="14" height="14" viewBox="0 0 12 12" className="overflow-visible">
                          <motion.path
                            d="M2 6 L5 9 L10 3"
                            stroke="var(--green)"
                            strokeWidth="1.5"
                            fill="none"
                            strokeLinecap="round"
                            initial={{ pathLength: 0 }}
                            animate={{ pathLength: 1 }}
                            transition={{ duration: 0.3, delay: 0.2 }}
                          />
                        </svg>
                      )}
                    </div>
                    <h4 className="text-[15px] font-medium text-text-primary mb-2">{decision.optionB.label}</h4>
                    <p className="text-sm text-text-secondary">{decision.optionB.why}</p>
                  </div>
                </div>
              </div>

              <div className="bg-bg-elevated/60 p-5 rounded-xl border border-border-subtle mb-6">
                <span className="font-mono text-xs text-text-tertiary uppercase block mb-2">The Tradeoff</span>
                <p className="text-[15px] leading-relaxed text-text-secondary">
                  {decision.because}
                </p>
              </div>

              <div className="font-mono text-sm text-accent">
                <span className="text-text-tertiary mr-2">$</span>
                <TypewriterText text={decision.wouldDoDifferently} startDelay={600} />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function Decisions() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start center", "end center"]
  });

  const lineHeight = useTransform(scrollYProgress, [0, 0.8], ["0%", "100%"]);

  return (
    <section id="decisions" ref={sectionRef} className="py-16 md:py-24 max-w-7xl mx-auto px-6">
      <div className="mb-12 md:mb-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col"
        >
          <div className="flex items-center gap-4 mb-4">
            <span className="font-mono text-sm tracking-widest text-accent uppercase">03. DECISIONS</span>
            <div className="h-[1px] w-24 bg-border-strong" />
            <span className="hidden sm:block ml-auto font-mono text-[11px] text-text-tertiary">--read_only --human</span>
          </div>
          <h2 className="text-2xl md:text-4xl font-bold text-text-primary uppercase tracking-tight">Decisions Log</h2>
        </motion.div>
        <p className="text-text-secondary mt-6 max-w-2xl">
          Technical and product decisions — with reasoning.
          No right answers, just honest tradeoffs.
        </p>
      </div>

      <div className="relative">
        {/* The background static line */}
        <div className="absolute left-0 top-0 bottom-0 w-[2px] bg-border-subtle" />

        {/* The animated filled line */}
        <motion.div
          className="absolute left-0 top-0 w-[2px] bg-border-strong origin-top"
          style={{ height: lineHeight }}
        />

        <div className="flex flex-col gap-2">
          {decisionsLog.map((decision) => (
            <DecisionAccordion key={decision.id} decision={decision} />
          ))}
        </div>
      </div>
    </section>
  );
}
