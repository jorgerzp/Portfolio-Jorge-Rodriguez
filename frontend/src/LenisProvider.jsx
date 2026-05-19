import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import Lenis from "lenis";

const LenisContext = createContext(null);

/** Scroll suave + prioridad vertical (ignora rueda muy horizontal). */
export function LenisProvider({ children }) {
  const [lenis, setLenis] = useState(null);

  useEffect(() => {
    const instance = new Lenis({
      autoRaf: true,
      lerp: 0.085,
      duration: 1.25,
      easing: (t) => 1 - Math.pow(1 - t, 3),
      orientation: "vertical",
      gestureOrientation: "vertical",
      smoothWheel: true,
      wheelMultiplier: 0.92,
      touchMultiplier: 1.05,
      infinite: false,
      overscroll: false,
      virtualScroll: ({ deltaX, deltaY }) => {
        const ax = Math.abs(deltaX);
        const ay = Math.abs(deltaY);
        if (ax > ay && ax > 3) return false;
        return true;
      },
    });

    setLenis(instance);

    return () => {
      instance.destroy();
      setLenis(null);
    };
  }, []);

  const scrollToId = useCallback(
    (id, options = {}) => {
      const el = document.getElementById(id);
      if (!el) return;
      const { offset = -88, duration = 1.35 } = options;
      if (lenis) {
        lenis.scrollTo(el, { offset, duration, easing: (t) => 1 - Math.pow(1 - t, 3) });
      } else {
        el.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    },
    [lenis]
  );

  const value = useMemo(() => ({ lenis, scrollToId }), [lenis, scrollToId]);

  return <LenisContext.Provider value={value}>{children}</LenisContext.Provider>;
}

export function useLenisNav() {
  const ctx = useContext(LenisContext);
  if (!ctx) {
    return {
      lenis: null,
      scrollToId: (id) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" }),
    };
  }
  return ctx;
}
