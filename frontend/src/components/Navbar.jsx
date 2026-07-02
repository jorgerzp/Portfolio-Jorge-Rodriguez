import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useLenisNav } from "../LenisProvider.jsx";

const links = [
  { id: "home", label: "Inicio" },
  { id: "about", label: "Sobre mí" },
  { id: "projects", label: "Proyectos" },
  { id: "cv", label: "CV" },
  { id: "contact", label: "Contacto" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { scrollToId } = useLenisNav();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const scrollTo = (id) => {
    scrollToId(id);
    setOpen(false);
  };

  return (
    <motion.header
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
      className="fixed top-0 left-0 right-0 z-50 px-4 pt-4 md:px-6 md:pt-5"
    >
      <nav
        className={`mx-auto flex max-w-5xl items-center justify-between rounded-full px-5 py-3 transition-all duration-500 md:px-6 ${
          scrolled ? "surface-elevated" : "surface"
        }`}
      >
        <button
          type="button"
          onClick={() => scrollTo("home")}
          className="text-sm font-semibold tracking-tight text-[#f5f5f7] hover:opacity-80 transition-opacity cursor-pointer bg-transparent border-0"
        >
          Jorge Rodríguez
        </button>

        <button
          type="button"
          className="md:hidden inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/[0.06] text-[#f5f5f7] cursor-pointer transition-colors hover:bg-white/[0.1]"
          onClick={() => setOpen(!open)}
          aria-label={open ? "Cerrar menú" : "Abrir menú"}
          aria-expanded={open}
        >
          {open ? <X className="h-5 w-5" strokeWidth={1.75} /> : <Menu className="h-5 w-5" strokeWidth={1.75} />}
        </button>

        <ul className="hidden md:flex items-center gap-1">
          {links.map((link) => (
            <li key={link.id}>
              <button
                type="button"
                onClick={() => scrollTo(link.id)}
                className="px-4 py-2 text-sm font-medium text-[#a1a1a6] rounded-full hover:text-[#f5f5f7] hover:bg-white/[0.06] transition-all cursor-pointer bg-transparent border-0"
              >
                {link.label}
              </button>
            </li>
          ))}
        </ul>
      </nav>

      <AnimatePresence>
        {open && (
          <>
            <motion.button
              type="button"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="md:hidden fixed inset-0 top-0 z-40 bg-black/60 backdrop-blur-sm border-0 cursor-pointer"
              onClick={() => setOpen(false)}
              aria-label="Cerrar menú"
            />
            <motion.div
              initial={{ opacity: 0, y: -12, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -12, scale: 0.98 }}
              transition={{ duration: 0.28, ease: [0.25, 0.1, 0.25, 1] }}
              className="md:hidden relative z-50 mx-4 mt-2 surface rounded-3xl overflow-hidden p-2 shadow-2xl shadow-black/40"
            >
              {links.map((link, i) => (
                <motion.button
                  key={link.id}
                  type="button"
                  initial={{ opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.04 }}
                  onClick={() => scrollTo(link.id)}
                  className="w-full py-3.5 text-left px-4 text-[15px] font-medium text-[#f5f5f7] rounded-2xl hover:bg-white/[0.06] bg-transparent border-0 cursor-pointer transition-colors"
                >
                  {link.label}
                </motion.button>
              ))}
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
