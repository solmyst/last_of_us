import type { CSSProperties } from "react";
import DualBrainCard from "@/components/dual-brain-card";
import { GitBranch } from "lucide-react";
import { personal, heroData } from "@/lib/data";

const taglineParts = heroData.tagline.split(". ");
const after = (seconds: number) => ({ "--d": `${seconds}s` }) as CSSProperties;

const linkClass = "text-text-secondary hover:text-accent transition-colors inline-flex items-center gap-1.5";

export default function Hero() {
  return (
    <section id="hero" className="relative min-h-[100svh] flex items-center pt-28 pb-12 lg:pt-16 lg:pb-0 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 w-full relative z-10 grid grid-cols-1 lg:grid-cols-[1.2fr_1fr] gap-12 lg:gap-8 items-center">
        {/* Left Column */}
        <div>
          <div className="rise inline-block px-3 py-1 border border-border-strong rounded-full text-[11px] font-mono tracking-widest text-text-secondary mb-6 lg:mb-8">
            {heroData.roles.join(" × ")}
          </div>

          <h1
            style={after(0.05)}
            className="rise text-5xl sm:text-6xl lg:text-7xl font-black tracking-tighter leading-[1.05] mb-6 text-text-primary"
          >
            {personal.name}
          </h1>

          <p className="flex flex-col gap-1 mb-6 text-xl font-medium text-text-primary">
            {taglineParts.map((part, index) => (
              <span key={part} style={after(0.12 + index * 0.06)} className="rise">
                {part.endsWith(".") ? part : `${part}.`}
              </span>
            ))}
          </p>

          <p style={after(0.3)} className="rise text-lg text-text-secondary max-w-lg leading-relaxed mb-10">
            {heroData.description}
          </p>

          <div style={after(0.38)} className="rise flex flex-wrap items-center gap-x-6 gap-y-4 text-sm font-mono">
            <a href="#projects" data-cursor="link" className="rounded-full bg-accent px-5 py-2.5 font-bold text-bg-base hover:bg-accent/85 transition-colors">
              see my work
            </a>
            <a href="https://buildverse.anush.tech/" data-cursor="link" className="rounded-full border border-border-strong px-5 py-2.5 font-bold text-text-primary hover:border-accent hover:text-accent transition-colors">
              walk my 3D city
            </a>
            <a href={personal.github} target="_blank" rel="noopener noreferrer" data-cursor="external" className={`${linkClass} group`}>
              <GitBranch className="w-3.5 h-3.5 group-hover:rotate-12 transition-transform" /> GITHUB
            </a>
            <a href={personal.linkedin} target="_blank" rel="noopener noreferrer" data-cursor="external" className={linkClass}>
              LINKEDIN
            </a>
            <a href={personal.leetcode} target="_blank" rel="noopener noreferrer" data-cursor="external" className={linkClass}>
              LEETCODE
            </a>
          </div>
        </div>

        {/* Right Column - Dual Brain Card */}
        <div style={after(0.3)} className="rise w-full max-w-lg mx-auto lg:mx-0 lg:ml-auto">
          <DualBrainCard />
        </div>
      </div>
    </section>
  );
}
