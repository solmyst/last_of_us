"use client";

import { useEffect, useRef, useState, type MouseEvent } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { projects, featuredProjectIds, labProjects } from "@/lib/data";
import Image from "next/image";
import { GitBranch, ExternalLink, Check, ChevronDown, Code2, ArrowUpRight, FlaskConical } from "lucide-react";

const orderedProjects = [
  ...featuredProjectIds.flatMap(id => projects.filter(project => project.id === id)),
  ...projects.filter(project => !featuredProjectIds.includes(project.id)),
];

const tagClass = "px-2 py-1 rounded-md border border-border-subtle bg-bg-elevated text-[10px] font-mono text-text-secondary uppercase tracking-wider";
const linkClass = "text-text-secondary hover:text-accent transition-colors inline-flex items-center gap-2 py-1";

const statusStyles: Partial<Record<(typeof projects)[number]["status"], { badge: string; dot: string }>> = {
  live: { badge: "border-green/30 bg-green/10 text-green", dot: "bg-green" },
  shipped: { badge: "border-accent/30 bg-accent/10 text-accent", dot: "bg-accent" },
  wip: { badge: "border-amber/30 bg-amber/10 text-amber", dot: "bg-amber" },
};
const defaultStatusStyle = { badge: "border-border-default bg-bg-elevated text-text-secondary", dot: "bg-text-tertiary" };

export default function Projects() {
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const lastExpandedId = useRef<string | null>(null);
  const byKeyboard = useRef(false);

  // Opening or closing a card resizes every other card, so bring the one just used back into view.
  useEffect(() => {
    const id = expandedId ?? lastExpandedId.current;
    lastExpandedId.current = expandedId;
    if (!id) return;
    const card = document.getElementById(`project-${id}`);
    card?.scrollIntoView({ behavior: "instant", block: "start" });
    // A thumbnail's button is replaced when its card opens, so keyboard focus has to follow
    if (byKeyboard.current) card?.querySelector("button")?.focus({ preventScroll: true });
  }, [expandedId]);

  return (
    <section id="projects" className="py-16 md:py-24 max-w-7xl mx-auto px-6">
      <motion.div 
        className="mb-12 md:mb-16"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <div className="flex items-center gap-4 mb-4">
          <span className="font-mono text-sm tracking-widest text-accent uppercase">02. WORK</span>
          <div className="h-[1px] w-24 bg-border-strong" />
        </div>
        <h2 className="text-2xl md:text-4xl font-bold text-text-primary uppercase tracking-tight">SHIPPED WORK</h2>
        <p className="text-text-secondary mt-2 max-w-2xl">
          A selection of projects where I handled the full lifecycle from system design to production deployment. 
          Focusing on performance, privacy, and high-fidelity UX.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-2 lg:grid-flow-dense gap-6 md:gap-8">
        {orderedProjects.map((project, i) => (
          <ProjectEntry 
            key={project.id} 
            project={project} 
            isExpanded={expandedId === project.id}
            isThumbnail={expandedId !== null && expandedId !== project.id}
            onToggle={(e) => {
              if (window.getSelection()?.toString()) return; // the reader is copying text, not closing the card
              byKeyboard.current = e.detail === 0; // a click made with Enter or Space has no pointer count
              setExpandedId(expandedId === project.id ? null : project.id);
            }}
            index={i}
          />
        ))}
      </div>

      <Lab />
    </section>
  );
}

function ProjectEntry({ 
  project, 
  isExpanded,
  isThumbnail, 
  onToggle,
  index 
}: { 
  project: typeof projects[0], 
  isExpanded: boolean,
  isThumbnail: boolean,
  onToggle: (e: MouseEvent) => void,
  index: number
}) {
  const number = String(index + 1).padStart(3, "0");
  const status = statusStyles[project.status] ?? defaultStatusStyle;
  // The lead project takes a full row, which also leaves an even number of cards below it
  const wide = isExpanded || (index === 0 && !isThumbnail);
  const cursor = isExpanded ? "collapse" : "project";

  // The whole card is a click target for the mouse. The button is the same action for keyboards
  // and screen readers: its click bubbles up to the card, so it has no handler of its own.
  const title = (
    <button type="button" aria-expanded={isExpanded} data-cursor={cursor} className="text-left group-hover:text-accent transition-colors">
      {project.name}
    </button>
  );

  return (
    <motion.div 
      id={`project-${project.id}`}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.5, delay: (index % 2) * 0.08, ease: [0.16, 1, 0.3, 1] }}
      className={`relative group scroll-mt-20 border rounded-3xl cursor-pointer transition-[background-color,border-color,box-shadow] duration-300 ${
        isThumbnail ? "flex items-center gap-4 p-3 sm:p-4 bg-bg-surface/70 border-border-subtle hover:border-border-strong" :
        isExpanded ? "flex flex-col p-6 md:p-10 bg-bg-surface border-accent/40 shadow-2xl shadow-black/10 dark:shadow-black/40" :
        "flex flex-col p-6 md:p-8 bg-bg-surface border-border-default hover:border-accent/50 hover:shadow-xl hover:shadow-accent/5"
      } ${wide ? "lg:col-span-2" : ""}`}
      data-cursor={cursor}
      onClick={onToggle}
    >
      {isThumbnail ? (
        <>
          <div className="relative h-16 w-24 shrink-0 rounded-xl overflow-hidden bg-bg-elevated">
            {project.image && (
              <Image src={project.image} alt="" fill className="object-cover object-top opacity-70 group-hover:opacity-100 transition-opacity" />
            )}
          </div>
          <div className="flex flex-col flex-1 min-w-0">
            <span className="text-[11px] font-mono text-text-tertiary mb-1 uppercase tracking-wider">
              {number} — {project.status}
            </span>
            <h3 className="text-base font-semibold text-text-primary truncate">{title}</h3>
          </div>
        </>
      ) : (
        <div className={`flex flex-col gap-6 ${wide ? "lg:flex-row lg:gap-10 lg:items-center" : "h-full"}`}>
          <div className={`relative w-full aspect-video rounded-2xl overflow-hidden bg-bg-elevated shrink-0 border border-border-subtle ${wide ? "lg:w-[52%]" : ""}`}>
            {project.image ? (
              <Image 
                src={project.image}
                alt={`${project.name} ${project.concept ? "concept image" : "screenshot"}`}
                fill
                className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center">
                <Code2 className="w-12 h-12 text-text-tertiary/40" />
              </div>
            )}
            {project.concept && (
              <span className="absolute left-3 bottom-3 px-2 py-1 rounded-md bg-black/75 text-[11px] font-mono text-white">Concept image</span>
            )}
          </div>

          <div className="flex-1 min-w-0 flex flex-col">
            <div className="flex items-center gap-3 mb-4 font-mono">
              <span className="text-sm text-accent">{number}</span>
              <span className={`px-2.5 py-1 rounded-md border text-[10px] uppercase tracking-widest inline-flex items-center gap-1.5 ${status.badge}`}>
                <span className={`w-1.5 h-1.5 rounded-full ${status.dot}`} />
                {project.status}
              </span>
            </div>

            <h3 className={`font-bold text-text-primary leading-tight tracking-tight ${wide ? "text-3xl md:text-4xl" : "text-2xl"}`}>
              {title}
            </h3>
            <p className="mt-2 text-base md:text-lg font-medium text-text-primary/90">{project.tagline}</p>
            <p className={`mt-3 text-[15px] leading-relaxed text-text-secondary ${isExpanded ? "" : "line-clamp-3"}`}>
              {project.userProblem}
            </p>

            <div className="mt-5 flex flex-wrap gap-2">
              {project.stack.slice(0, isExpanded ? undefined : 4).map((tech) => (
                <span key={tech} className={tagClass}>{tech}</span>
              ))}
              {!isExpanded && project.stack.length > 4 && (
                <span className={tagClass}>+{project.stack.length - 4}</span>
              )}
            </div>

            <div className="mt-auto pt-6 flex flex-wrap items-center gap-x-6 gap-y-3 font-mono text-[11px] tracking-widest uppercase">
              {project.links.live && (
                <a href={project.links.live} target="_blank" onClick={(e) => e.stopPropagation()} className={linkClass}>
                  <ExternalLink className="w-3.5 h-3.5" /> {isExpanded ? "LIVE PREVIEW" : "DEPLOYMENT"}
                </a>
              )}
              {project.links.github && (
                <a href={project.links.github} target="_blank" onClick={(e) => e.stopPropagation()} className={linkClass}>
                  <GitBranch className="w-3.5 h-3.5" /> {isExpanded ? "REPOSITORY" : "SOURCE"}
                </a>
              )}
              {isExpanded && project.links.note && (
                <span className="order-last w-full font-sans text-[13px] normal-case tracking-normal text-text-secondary">{project.links.note}</span>
              )}
              <ChevronDown aria-hidden="true" className={`ml-auto w-5 h-5 text-text-tertiary group-hover:text-accent transition ${isExpanded ? "rotate-180" : ""}`} />
            </div>
          </div>
        </div>
      )}

      {/* Not rendered for thumbnails: an exit animation above the card being opened would push it off screen */}
      {!isThumbnail && (
        <AnimatePresence initial={false}>
          {isExpanded && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="overflow-hidden cursor-auto"
              data-cursor="default"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="pt-8 mt-8 md:pt-10 md:mt-10 border-t border-border-default">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-1.5 h-5 bg-accent rounded-full" />
                  <h4 className="font-mono text-xs font-bold text-text-primary tracking-widest uppercase">Technical Brief</h4>
                </div>
              
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
                  <FeatureBox title="THE BUILD" text={project.whatIBuilt} icon={<Code2 className="w-4 h-4" />} />
                  <FeatureBox title="THE OUTCOME" text={project.outcome} icon={<Check className="w-4 h-4" />} />
                
                  {/* Decision Insight */}
                  <div className="md:col-span-2 bg-accent/[0.07] border border-accent/20 rounded-2xl p-6 md:p-8">
                    <h5 className="font-mono text-[11px] text-accent font-bold uppercase tracking-[0.2em] mb-4">Architectural Decision Log</h5>
                    <p className="text-base leading-relaxed text-text-primary font-medium">
                      {project.decisions[0].statement}
                    </p>
                    <p className="text-[15px] leading-relaxed text-text-secondary mt-3">
                      {project.decisions[0].because}
                    </p>
                    <p className="mt-5 text-[13px] leading-relaxed text-text-secondary">
                      <span className="font-mono text-[11px] uppercase tracking-widest text-text-tertiary mr-2">Lesson</span>
                      {project.decisions[0].wouldDoDifferently}
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      )}
    </motion.div>
  );
}

function FeatureBox({ title, text, icon }: { title: string, text: string, icon: React.ReactNode }) {
  return (
    <div className="bg-bg-elevated/60 border border-border-subtle rounded-2xl p-6 flex flex-col gap-4">
      <div className="flex items-center gap-2.5">
        <div className="w-8 h-8 rounded-lg bg-bg-surface border border-border-subtle flex items-center justify-center text-accent">
          {icon}
        </div>
        <h5 className="font-mono text-[11px] text-text-tertiary font-bold uppercase tracking-widest">{title}</h5>
      </div>
      <p className="text-[15px] leading-relaxed text-text-secondary">{text}</p>
    </div>
  );
}

function Lab() {
  return (
    <div className="mt-20 md:mt-28">
      <motion.div className="mb-10" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
        <div className="flex items-center gap-4 mb-4">
          <span className="font-mono text-sm tracking-widest text-accent uppercase">02.B LAB</span>
          <div className="h-[1px] w-24 bg-border-strong" />
        </div>
        <h2 className="text-2xl md:text-4xl font-bold text-text-primary uppercase tracking-tight flex items-center gap-3">
          The Lab <FlaskConical className="w-6 h-6 md:w-8 md:h-8 text-accent" />
        </h2>
        <p className="text-text-secondary mt-2 max-w-2xl">More builds from my GitHub.</p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
        {labProjects.map((lab, i) => (
          <LabCard key={lab.id} lab={lab} index={i} featured={i === 0} wide={i === labProjects.length - 1 && labProjects.length % 3 === 0} />
        ))}
      </div>
    </div>
  );
}

// The first card spans two columns, so the last one fills the row it would leave half empty.
function LabCard({ lab, index, featured, wide }: { lab: (typeof labProjects)[0]; index: number; featured: boolean; wide: boolean }) {
  const href = lab.links.live ?? lab.links.github;
  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.45, delay: (index % 3) * 0.08 }}
      className={`group flex flex-col bg-bg-surface border border-border-default hover:border-accent/50 rounded-3xl p-6 md:p-7 transition-[border-color,box-shadow] duration-300 hover:shadow-xl hover:shadow-accent/5 ${featured ? "md:col-span-2" : ""} ${wide ? "md:col-span-2 lg:col-span-3" : ""}`}
    >
      <div className="flex items-center justify-between gap-3 mb-5">
        <div className="flex items-center gap-3">
          <span className="w-9 h-9 rounded-xl bg-bg-elevated/80 border border-border-subtle flex items-center justify-center font-mono text-xs text-accent">
            L{String(index + 1).padStart(2, "0")}
          </span>
          <span
            className={`px-2.5 py-1 rounded-md border text-[10px] font-mono uppercase tracking-widest inline-flex items-center gap-1.5 ${
              lab.status === "live" ? "border-green/30 bg-green/10 text-green" : "border-border-default bg-bg-elevated text-text-secondary"
            }`}
          >
            <span className={`w-1 h-1 rounded-full ${lab.status === "live" ? "bg-green animate-pulse" : "bg-text-tertiary"}`} />
            {lab.status}
          </span>
        </div>
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Open ${lab.name}`}
          className="w-9 h-9 rounded-full border border-border-subtle flex items-center justify-center text-text-tertiary group-hover:text-accent group-hover:border-accent/40 transition-colors"
        >
          <ArrowUpRight size={16} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </a>
      </div>

      <div className="flex flex-col flex-1">
        <h3 className={`font-bold text-text-primary leading-tight ${featured ? "text-2xl md:text-3xl" : "text-xl"}`}>{lab.name}</h3>
        <p className={`mt-2 font-medium text-text-primary/90 ${featured ? "text-base md:text-lg max-w-xl" : "text-sm"}`}>{lab.tagline}</p>
        <p className={`mt-4 text-sm text-text-secondary leading-relaxed ${featured ? "max-w-2xl" : "line-clamp-3"}`}>{lab.outcome}</p>

        <div className="mt-5 flex flex-wrap gap-2">
          {lab.stack.slice(0, featured ? 6 : 3).map(tech => (
            <span key={tech} className={tagClass}>
              {tech}
            </span>
          ))}
          {lab.stack.length > (featured ? 6 : 3) && (
            <span className={tagClass}>
              +{lab.stack.length - (featured ? 6 : 3)}
            </span>
          )}
        </div>

        <div className="mt-auto pt-6 flex items-center gap-5 font-mono text-[11px] uppercase tracking-widest">
          <a href={lab.links.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-text-secondary hover:text-accent transition-colors">
            <GitBranch size={13} /> Source
          </a>
          {lab.links.live && (
            <a href={lab.links.live} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-text-secondary hover:text-accent transition-colors">
              <ExternalLink size={13} /> Live
            </a>
          )}
        </div>
      </div>
    </motion.article>
  );
}
