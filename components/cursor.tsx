"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring, AnimatePresence } from "framer-motion";
import { ArrowRight, ChevronDown } from "lucide-react";

type CursorState = "default" | "link" | "external" | "project" | "code" | "expand" | "collapse" | "theme";

export default function Cursor() {
  const [cursorState, setCursorState] = useState<CursorState>("default");
  const [enabled, setEnabled] = useState(false);

  // Motion values for exact mouse position
  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  // Smooth springs for the trailing ring
  const springConfig = { damping: 28, stiffness: 300, mass: 0.5 };
  const ringX = useSpring(mouseX, springConfig);
  const ringY = useSpring(mouseY, springConfig);

  // Faster springs for the core dot
  const dotX = useSpring(mouseX, { damping: 40, stiffness: 800, mass: 0.1 });
  const dotY = useSpring(mouseY, { damping: 40, stiffness: 800, mass: 0.1 });

  useEffect(() => {
    // Keep the native cursor on touch devices and when motion is reduced
    const isTouch = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
    if (isTouch || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setEnabled(true);
    document.body.classList.add("has-custom-cursor");

    const onMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };

    window.addEventListener("mousemove", onMouseMove);

    // Contextual interaction detection
    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      let cursorType: string | null = null;
      let el: HTMLElement | null = target;
      
      while (el && el !== document.body) {
        if (el.hasAttribute('data-cursor')) {
          cursorType = el.getAttribute('data-cursor');
          break;
        }
        if (!cursorType && (el.tagName === 'A' || el.tagName === 'BUTTON')) {
          cursorType = "link";
          break;
        }
        el = el.parentElement;
      }

      if (cursorType && ["link", "external", "project", "code", "expand", "collapse", "theme"].includes(cursorType)) {
        setCursorState(cursorType as CursorState);
      } else {
        setCursorState("default");
      }
    };

    document.addEventListener("mouseover", handleMouseOver);
    const handleMouseLeave = () => setCursorState("default");
    document.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      document.removeEventListener("mouseover", handleMouseOver);
      document.removeEventListener("mouseleave", handleMouseLeave);
      document.body.classList.remove("has-custom-cursor");
    };
  }, [mouseX, mouseY]);

  if (!enabled) return null;

  const ringVariants = {
    default: {
      width: 32,
      height: 32,
      backgroundColor: "rgba(255, 255, 255, 0.06)",
      borderColor: "rgba(255, 255, 255, 0.95)",
      borderRadius: "50%",
    },
    link: {
      width: 52,
      height: 52,
      backgroundColor: "rgba(255, 255, 255, 0.14)",
      borderColor: "rgba(255, 255, 255, 0.98)",
      borderRadius: "50%",
    },
    external: {
      width: 52,
      height: 52,
      backgroundColor: "rgba(255, 255, 255, 0.14)",
      borderColor: "rgba(255, 255, 255, 0.98)",
      borderRadius: "50%",
    },
    theme: {
      width: 80,
      height: 80,
      backgroundColor: "rgba(255, 255, 255, 0.16)",
      borderColor: "rgba(255, 255, 255, 0.98)",
      borderRadius: "50%",
    },
    project: {
      width: 72,
      height: 72,
      backgroundColor: "rgba(255, 255, 255, 0.16)",
      borderColor: "rgba(255, 255, 255, 0.98)",
      borderRadius: "50%",
    },
    expand: {
      width: 48,
      height: 48,
      backgroundColor: "rgba(255, 255, 255, 0.9)",
      borderColor: "rgba(10, 10, 18, 0.9)",
      borderRadius: "50%",
    },
    collapse: {
      width: 72,
      height: 72,
      backgroundColor: "rgba(255, 255, 255, 0.16)",
      borderColor: "rgba(255, 255, 255, 0.98)",
      borderRadius: "50%",
    },
    code: {
      width: 4,
      height: 24,
      backgroundColor: "rgba(255, 255, 255, 0.98)",
      borderColor: "rgba(10, 10, 18, 0.9)",
      borderRadius: 2,
    }
  };

  const dotVariants = {
    default: { scale: 1, opacity: 1 },
    link: { scale: 0, opacity: 0 },
    external: { scale: 0, opacity: 0 },
    theme: { scale: 0, opacity: 0 },
    project: { scale: 0, opacity: 0 },
    expand: { scale: 0, opacity: 0 },
    collapse: { scale: 0, opacity: 0 },
    code: { scale: 0, opacity: 0 }
  };

  return (
    <>
      {/* Core Dot */}
      <motion.div 
        className="fixed top-0 left-0 w-[8px] h-[8px] rounded-full bg-white pointer-events-none z-[9999] border border-black/80 shadow-[0_0_0_2px_rgba(255,255,255,0.38),0_0_16px_rgba(108,99,255,0.7)]"
        style={{ x: dotX, y: dotY, translateX: "-50%", translateY: "-50%" }}
        variants={dotVariants}
        animate={cursorState}
        transition={{ duration: 0.2 }}
      />

      <motion.div 
        className="fixed top-0 left-0 pointer-events-none z-[9998] flex items-center justify-center font-mono text-[11px] tracking-wider text-white border-2 overflow-hidden shadow-[0_0_0_1px_rgba(10,10,18,0.7),0_0_24px_rgba(108,99,255,0.45)] backdrop-blur-[2px]"
        style={{ x: ringX, y: ringY, translateX: "-50%", translateY: "-50%" }}
        variants={ringVariants}
        animate={cursorState}
        transition={{ type: "spring", stiffness: 400, damping: 28 }}
      >
        <AnimatePresence mode="wait">
          {cursorState === "link" && (
            <motion.div 
              key="link" 
              initial={{ opacity: 0, scale: 0.5 }} 
              animate={{ opacity: 1, scale: 1 }} 
              exit={{ opacity: 0, scale: 0.5 }}
              transition={{ duration: 0.15 }}
            >
              <ArrowRight className="w-5 h-5 text-white drop-shadow-[0_1px_2px_rgba(0,0,0,0.9)]" />
            </motion.div>
          )}
          {cursorState === "external" && (
            <motion.div 
              key="external" 
              initial={{ opacity: 0, scale: 0.5 }} 
              animate={{ opacity: 1, scale: 1 }} 
              exit={{ opacity: 0, scale: 0.5 }}
              transition={{ duration: 0.15 }}
              className="text-2xl text-white font-bold drop-shadow-[0_1px_2px_rgba(0,0,0,0.9)]"
            >
              ↗
            </motion.div>
          )}
          {cursorState === "theme" && (
            <motion.div 
              key="theme" 
              initial={{ opacity: 0, scale: 0.8 }} 
              animate={{ opacity: 1, scale: 1 }} 
              exit={{ opacity: 0, scale: 0.8 }}
              transition={{ duration: 0.15 }}
              className="text-[10px] text-white font-bold uppercase text-center px-2 leading-tight drop-shadow-[0_1px_2px_rgba(0,0,0,0.9)]"
            >
              change it
            </motion.div>
          )}
          {cursorState === "project" && (
            <motion.div 
              key="project" 
              initial={{ opacity: 0, y: 10 }} 
              animate={{ opacity: 1, y: 0 }} 
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="text-white font-medium uppercase drop-shadow-[0_1px_2px_rgba(0,0,0,0.9)]"
            >
              view
            </motion.div>
          )}
          {cursorState === "collapse" && (
            <motion.div 
              key="collapse" 
              initial={{ opacity: 0, scale: 0.8 }} 
              animate={{ opacity: 1, scale: 1 }} 
              exit={{ opacity: 0, scale: 0.8 }}
              transition={{ duration: 0.2 }}
              className="text-white font-medium uppercase text-[10px] drop-shadow-[0_1px_2px_rgba(0,0,0,0.9)]"
            >
              close
            </motion.div>
          )}
          {cursorState === "expand" && (
            <motion.div 
              key="expand" 
              initial={{ opacity: 0, scale: 0.5 }} 
              animate={{ opacity: 1, scale: 1 }} 
              exit={{ opacity: 0, scale: 0.5 }} 
              transition={{ duration: 0.15 }}
            >
              <ChevronDown className="w-4 h-4 text-[#0a0a12]" />
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </>
  );
}
