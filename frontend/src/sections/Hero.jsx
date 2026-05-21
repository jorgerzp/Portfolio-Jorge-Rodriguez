import { motion } from "framer-motion";
import Button from "../components/Button";
import AnimatedLetters from "../components/AnimatedLetters";
import { useLenisNav } from "../LenisProvider.jsx";

export default function Hero() {
  const { scrollToId } = useLenisNav();

  return (
    <section
      id="home"
      className="snap-section relative z-10 min-h-screen flex flex-col items-center justify-center section-padding pt-36 md:pt-40"
    >
      <motion.p
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.6 }}
        className="text-label mb-8"
      >
        Desarrollador Full Stack
      </motion.p>

      <AnimatedLetters
        text="Bienvenido a mi portfolio"
        className="headline-hero text-center max-w-5xl px-4"
        delay={0.35}
        stagger={0.028}
      />

      <motion.p
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 1.4, ease: [0.25, 0.1, 0.25, 1] }}
        className="mt-8 text-xl md:text-2xl font-medium tracking-tight text-[#a1a1a6] text-center"
      >
        Jorge Rodríguez Pérez
      </motion.p>

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.7, duration: 0.6 }}
        className="mt-12 flex flex-col sm:flex-row gap-4 items-center"
      >
        <Button variant="primary" onClick={() => scrollToId("projects")}>
          Ver proyectos
        </Button>
        <Button variant="secondary" onClick={() => scrollToId("contact")}>
          Contactar
        </Button>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.4 }}
        transition={{ delay: 2 }}
        className="absolute bottom-12 flex flex-col items-center gap-2"
      >
        <span className="w-px h-8 bg-gradient-to-b from-transparent via-white/30 to-transparent" />
        <span className="text-[11px] font-medium text-[#6e6e73] tracking-wide">Desliza</span>
      </motion.div>
    </section>
  );
}
