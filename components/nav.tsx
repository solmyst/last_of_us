"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { Menu, X, GitBranch, ExternalLink } from "lucide-react";
import { ThemeToggle } from "./theme-toggle";
import { personal } from "@/lib/data";

const NAV_LINKS = [
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

function useScrollSpy() {
  const [activeId, setActiveId] = useState("");

  useEffect(() => {
    // Watches every section, so nothing is highlighted while a section without a nav link is on screen
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) if (entry.isIntersecting) setActiveId(entry.target.id);
      },
      { rootMargin: "-40% 0px -50% 0px" }
    );
    document.querySelectorAll("main section[id]").forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return activeId;
}

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const menuRef = useRef<HTMLDialogElement>(null);
  const activeId = useScrollSpy();
  const closeMenu = () => menuRef.current?.close();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <div className="fixed top-4 md:top-6 left-0 right-0 z-50 px-4 md:px-6 flex justify-center">
        <header
          className={`rise w-full max-w-4xl h-14 md:h-16 rounded-full flex items-center justify-between pl-6 pr-3 md:pl-8 md:pr-4 transition-colors duration-300 border backdrop-blur-xl shadow-lg shadow-black/5 dark:shadow-black/40 ${
            scrolled ? "border-border-strong bg-bg-surface/85" : "border-border-default bg-bg-surface/60"
          }`}
        >
          <a href="#" className="font-bold text-text-primary text-[16px] tracking-tight hover:text-accent transition-colors">
            {personal.name}
          </a>

          {/* Desktop Nav Links */}
          <nav aria-label="Main" className="hidden md:flex items-center gap-6">
            {NAV_LINKS.map((link) => {
              const active = activeId === link.href.substring(1);
              return (
                <a
                  key={link.href}
                  href={link.href}
                  aria-current={active ? "location" : undefined}
                  className={`text-[14px] font-medium transition-colors py-1 ${active ? "text-accent" : "text-text-secondary hover:text-text-primary"}`}
                >
                  {link.label}
                </a>
              );
            })}
            <a href="https://buildverse.anush.tech/" className="text-[14px] font-medium text-text-secondary hover:text-text-primary transition-colors">3D world ↗</a>
          </nav>

          {/* Action Buttons */}
          <div className="flex items-center gap-2 md:gap-4">
            <div className="hidden sm:flex items-center gap-1 pr-3 border-r border-border-default">
              <ThemeToggle />
              <a
                href={personal.github}
                target="_blank"
                data-cursor="external"
                className="p-2 rounded-md text-text-secondary hover:text-text-primary hover:bg-bg-elevated transition-colors"
                title="GitHub profile"
                aria-label="GitHub profile"
              >
                <GitBranch className="w-4 h-4" />
              </a>
            </div>
            <a
              href={personal.resume}
              target="_blank"
              data-cursor="external"
              className="hidden sm:flex items-center bg-accent text-bg-base px-5 py-2 rounded-full text-[14px] font-bold hover:bg-accent/85 transition-colors"
            >
              Resume
            </a>

            {/* Mobile Menu Toggle */}
            <button
              type="button"
              className="md:hidden p-2.5 rounded-full text-text-secondary hover:text-text-primary"
              onClick={() => menuRef.current?.showModal()}
              aria-haspopup="dialog"
              aria-label="Open navigation menu"
            >
              <Menu className="w-6 h-6" />
            </button>
          </div>
        </header>
      </div>

      {/* Mobile menu: a native modal dialog brings Escape, focus containment and focus return */}
      <dialog
        ref={menuRef}
        aria-label="Navigation menu"
        style={{ "--boot": "0s" } as CSSProperties}
        className="w-full h-[100dvh] max-w-none max-h-none m-0 bg-bg-base/95 backdrop-blur-xl text-text-primary overflow-y-auto"
      >
        <div className="min-h-full flex items-center justify-center p-6">
          <button
            type="button"
            className="absolute top-5 right-6 p-2 rounded-full text-text-secondary hover:text-text-primary"
            onClick={closeMenu}
            aria-label="Close navigation menu"
          >
            <X className="w-7 h-7" />
          </button>

          <nav aria-label="Mobile" className="flex flex-col items-center gap-8">
            {NAV_LINKS.map((link, i) => (
              <a
                key={link.href}
                href={link.href}
                onClick={closeMenu}
                style={{ "--d": `${i * 0.05}s` } as CSSProperties}
                className="rise text-4xl font-bold tracking-tight hover:text-accent transition-colors"
              >
                {link.label}
              </a>
            ))}
            <a href="https://buildverse.anush.tech/" style={{ "--d": "0.2s" } as CSSProperties} className="rise text-xl font-semibold text-text-secondary hover:text-accent transition-colors">
              Explore my 3D world ↗
            </a>

            <div style={{ "--d": "0.25s" } as CSSProperties} className="rise flex flex-col items-center gap-8 pt-8 border-t border-border-default w-full">
              <div className="flex items-center gap-8">
                <ThemeToggle />
                <a href={personal.github} target="_blank" aria-label="GitHub profile" className="p-2 text-text-secondary hover:text-text-primary transition-colors">
                  <GitBranch className="w-5 h-5" />
                </a>
              </div>

              <a
                href={personal.resume}
                target="_blank"
                className="flex items-center gap-2 bg-accent text-bg-base px-8 py-3 rounded-full text-lg font-bold"
              >
                Resume <ExternalLink className="w-5 h-5" />
              </a>
            </div>
          </nav>
        </div>
      </dialog>
    </>
  );
}
