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
  const [enableLenis, setEnableLenis] = useState(false);

  useEffect(() => {
    const reducedMq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const coarseMq = window.matchMedia("(pointer: coarse)");

    const update = () => {
      setEnableLenis(!reducedMq.matches && !coarseMq.matches);
    };

    update();
    reducedMq.addEventListener?.("change", update);
    coarseMq.addEventListener?.("change", update);
    return () => {
      reducedMq.removeEventListener?.("change", update);
      coarseMq.removeEventListener?.("change", update);
    };
  }, []);

  if (!enableLenis) {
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
