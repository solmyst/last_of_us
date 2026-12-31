"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

// A dot with a thin ring. The ring stays empty, so the words under it can be read.
export default function Cursor() {
  const [enabled, setEnabled] = useState(false);
  const [over, setOver] = useState(false);
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const ringX = useSpring(x, { damping: 28, stiffness: 300, mass: 0.5 });
  const ringY = useSpring(y, { damping: 28, stiffness: 300, mass: 0.5 });

  useEffect(() => {
    // Keep the native cursor on touch devices and when motion is reduced
    const isTouch = "ontouchstart" in window || navigator.maxTouchPoints > 0;
    if (isTouch || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setEnabled(true);
    document.body.classList.add("has-custom-cursor");
    const move = (e: MouseEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
    };
    const hover = (e: MouseEvent) => setOver(!!(e.target as HTMLElement).closest("a, button, .cursor-pointer"));
    window.addEventListener("mousemove", move);
    document.addEventListener("mouseover", hover);
    return () => {
      window.removeEventListener("mousemove", move);
      document.removeEventListener("mouseover", hover);
      document.body.classList.remove("has-custom-cursor");
    };
  }, [x, y]);

  if (!enabled) return null;
  return (
    <>
      <motion.div
        className="fixed top-0 left-0 w-2 h-2 rounded-full bg-white pointer-events-none z-[9999] border border-black/80 shadow-[0_0_0_2px_rgba(255,255,255,0.38),0_0_16px_rgba(108,99,255,0.7)]"
        style={{ x, y, translateX: "-50%", translateY: "-50%" }}
      />
      <motion.div
        className="fixed top-0 left-0 w-8 h-8 rounded-full pointer-events-none z-[9998] border-2 shadow-[0_0_0_1px_rgba(10,10,18,0.5)]"
        style={{ x: ringX, y: ringY, translateX: "-50%", translateY: "-50%" }}
        animate={{ scale: over ? 1.35 : 1, borderColor: over ? "rgba(139,131,255,1)" : "rgba(255,255,255,0.95)" }}
        transition={{ duration: 0.18 }}
      />
    </>
  );
}
