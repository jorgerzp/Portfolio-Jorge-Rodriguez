import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import SectionHeader from "../components/SectionHeader";
import ProjectCard from "../components/ProjectCard";
import { fetchProjects } from "../services/api";

export default function Projects() {
  const [categories, setCategories] = useState([]);
  const [projects, setProjects] = useState([]);
  const [activeCategory, setActiveCategory] = useState("all");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let cancelled = false;

    async function load() {
      setLoading(true);
      setError(null);
      try {
        const data = await fetchProjects(activeCategory);
        if (!cancelled) {
          setCategories(data.categories || []);
          setProjects(data.projects || []);
        }
      } catch {
        if (!cancelled)
          setError("No se pudieron cargar los proyectos. ¿Está el backend en marcha?");
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    load();
    return () => {
      cancelled = true;
    };
  }, [activeCategory]);

  return (
    <section id="projects" className="snap-section relative z-10 section-padding">
      <div className="max-w-6xl mx-auto">
        <SectionHeader
          tag="Proyectos"
          title="Trabajo seleccionado."
          subtitle="Explora por stack o descubre todo el catálogo en un vistazo."
        />

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex justify-center mb-14 overflow-x-auto pb-2"
        >
          <div className="segment-track">
            {categories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveCategory(cat.id)}
                className={`segment-btn ${activeCategory === cat.id ? "segment-btn-active" : ""}`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </motion.div>

        {loading && (
          <div className="flex justify-center py-20">
            <div className="w-8 h-8 rounded-full border-2 border-white/20 border-t-white/80 animate-spin" />
          </div>
        )}

        {error && (
          <p className="text-center text-[#ff453a] text-sm max-w-md mx-auto py-8">{error}</p>
        )}

        <AnimatePresence mode="wait">
          {!loading && !error && (
            <motion.div
              key={activeCategory}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.35, ease: [0.25, 0.1, 0.25, 1] }}
              className="grid gap-6 md:grid-cols-2"
            >
              {projects.map((project, index) => (
                <ProjectCard key={project.id} project={project} index={index} />
              ))}
            </motion.div>
          )}
        </AnimatePresence>

        {!loading && !error && projects.length === 0 && (
          <p className="text-center text-[#86868b] py-12">No hay proyectos en esta categoría.</p>
        )}
      </div>
    </section>
  );
}
