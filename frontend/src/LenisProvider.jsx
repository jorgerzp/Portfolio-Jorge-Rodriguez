import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import Lenis from "lenis";

const LenisContext = createContext(null);

/** Scroll suave de alto rendimiento, optimizado sin bloqueo de eventos ni retraso de rueda */
export function LenisProvider({ children }) {
  const [lenis, setLenis] = useState(null);

  useEffect(() => {
    const instance = new Lenis({
      autoRaf: true,
      lerp: 0.12,
      duration: 0.9,
      smoothWheel: true,
      wheelMultiplier: 0.9,
      touchMultiplier: 1.2,
      infinite: false,
      overscroll: false,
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
      const { offset = -88, duration = 1.1 } = options;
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
