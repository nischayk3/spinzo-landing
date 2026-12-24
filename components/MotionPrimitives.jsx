"use client";
import { useRef } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

// Shared studio motion curves (Emil Kowalski / Studio Freight inspired)
export const STUDIO_EASE = [0.22, 1, 0.36, 1];
export const SPRING_SNAPPY = {
  type: "spring",
  stiffness: 400,
  damping: 32,
  mass: 0.85,
};

/**
 * Tactile magnetic wrapper for primary CTAs — subtly pulls toward cursor on hover,
 * snaps back with spring physics on leave. Respects touch devices automatically.
 */
export function Magnetic({ children, strength = 0.22, className = "" }) {
  const ref = useRef(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 320, damping: 24, mass: 0.5 });
  const springY = useSpring(y, { stiffness: 320, damping: 24, mass: 0.5 });

  const handleMove = (e) => {
    if (e.pointerType === "touch") return;
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    const dx = e.clientX - (rect.left + rect.width / 2);
    const dy = e.clientY - (rect.top + rect.height / 2);
    x.set(Math.max(-9, Math.min(9, dx * strength)));
    y.set(Math.max(-6, Math.min(6, dy * strength)));
  };

  const handleLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      style={{ x: springX, y: springY }}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      className={`inline-flex ${className}`}
    >
      {children}
    </motion.div>
  );
}

/**
 * Motion stagger reveal container (zero GSAP overhead).
 */
export function ScrollRevealGroup({ children, className = "" }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.6, ease: STUDIO_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
