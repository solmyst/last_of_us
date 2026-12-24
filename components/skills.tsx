"use client";

import { motion } from "framer-motion";
import { skillGroups } from "@/lib/data";
import { Circle } from "lucide-react";

interface Skill {
  name: string;
  level: string;
  note?: string;
}

interface SkillGroup {
  label: string;
  mode: string;
  skills: Skill[];
}

function LevelIndicator({ level }: { level: string }) {
  return level === "listed" ? <Circle className="w-3.5 h-3.5 text-accent" /> : null;
}

export default function Skills() {
  return (
    <section id="tech" className="py-16 md:py-24 max-w-7xl mx-auto px-6 relative">
      <div className="mb-12">
        <div className="flex items-center gap-4 mb-4">
          <span className="font-mono text-sm tracking-widest text-accent uppercase">05. TECH</span>
          <div className="h-[1px] w-24 bg-border-strong" />
          <span className="hidden sm:block ml-auto font-mono text-[11px] text-text-tertiary">{"/* runtime_inventory.ts */"}</span>
        </div>
        <h2 className="text-2xl md:text-4xl font-bold text-text-primary uppercase tracking-tight">Product & Engineering Skills</h2>
        <p className="text-text-secondary mt-2">From discovery and analysis to design and implementation</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
        {skillGroups.map((group: SkillGroup, groupIdx: number) => (
          <motion.div
            key={group.label}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: groupIdx * 0.1 }}
            viewport={{ once: true }}
            onMouseMove={(e) => {
              const rect = e.currentTarget.getBoundingClientRect();
              const x = e.clientX - rect.left;
              const y = e.clientY - rect.top;
              e.currentTarget.style.setProperty("--mouse-x", `${x}px`);
              e.currentTarget.style.setProperty("--mouse-y", `${y}px`);
            }}
            className={`group relative p-6 md:p-8 rounded-3xl bg-bg-surface border border-border-default hover:border-accent/50 transition-colors duration-300 overflow-hidden ${
              groupIdx === 0 ? "lg:col-span-2" : ""
            }`}
          >
            {/* Animated Spotlight Effect */}
            <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_var(--mouse-x)_var(--mouse-y),rgba(108,99,255,0.12),transparent_40%)]" 
              />
            </div>

            <h3 className="font-mono text-xs tracking-[0.2em] text-text-tertiary uppercase mb-6 flex items-center gap-3">
              <span className="w-8 h-[1px] bg-border-default" />
              {group.label}
            </h3>

            <div className="grid grid-cols-2 gap-x-4 gap-y-2">
              {group.skills.map((skill: Skill) => (
                <div
                  key={skill.name}
                  className="flex items-center gap-3 py-2 group/skill cursor-default relative"
                >
                  <div className="shrink-0 flex items-center justify-center w-5 transition-all duration-150 group-hover/skill:scale-125">
                    <LevelIndicator level={skill.level} />
                  </div>
                  
                  <div className="min-w-0">
                    <span className="text-[15px] font-medium text-text-secondary group-hover/skill:text-accent transition-colors duration-150">
                      {skill.name}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        ))}
      </div>

      <div className="mt-12 pt-8 border-t border-border-subtle flex justify-center gap-3 font-mono text-xs text-text-tertiary">
        <LevelIndicator level="listed" /> Skills listed in my resume
      </div>
    </section>
  );
}
