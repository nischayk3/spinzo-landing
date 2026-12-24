"use client";
import { useEffect, useState } from "react";
import { ReactLenis, useLenis } from "lenis/react";
import "lenis/dist/lenis.css";

function LenisWindowExpose() {
  const lenis = useLenis();
  useEffect(() => {
    if (!lenis) return;
    window.lenisInstance = lenis;
    return () => {
      if (window.lenisInstance === lenis) delete window.lenisInstance;
    };
  }, [lenis]);
  return null;
}

export default function LenisProvider({ children }) {
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    const onChange = (e) => setReducedMotion(e.matches);
    mq.addEventListener?.("change", onChange);
    return () => mq.removeEventListener?.("change", onChange);
  }, []);

  if (reducedMotion) {
    return <>{children}</>;
  }

  return (
    <ReactLenis
      root
      options={{
        autoRaf: true,
        lerp: 0.095,
        smoothWheel: true,
        syncTouch: false,
      }}
    >
      <LenisWindowExpose />
      {children}
    </ReactLenis>
  );
}
