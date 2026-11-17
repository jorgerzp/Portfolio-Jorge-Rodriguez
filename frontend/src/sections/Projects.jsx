import { useEffect, useState } from "react";
import SectionHeader from "../components/SectionHeader";
import ProjectCard from "../components/ProjectCard";
import { fetchProjects } from "../services/api";

export default function Projects() {
  const [projects, setProjects] = useState([]);
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let cancelled = false;

    async function load() {
      setLoading(true);
      setError(null);
      try {
        const data = await fetchProjects("all");
        if (!cancelled) {
          setProjects(data.projects || []);
          setCategories(data.categories || []);
        }
      } catch {
        if (!cancelled) {
          setError("No se pudieron cargar los proyectos.");
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    load();
    return () => {
      cancelled = true;
    };
  }, []);

  const filteredProjects =
    selectedCategory === "all"
      ? projects
      : projects.filter(
          (p) => p.category === selectedCategory || p.secondaryCategory === selectedCategory
        );

  return (
    <section id="projects" className="snap-section relative z-10 section-padding">
      <div className="max-w-6xl mx-auto">
        <SectionHeader
          tag="Proyectos"
          title="Trabajo seleccionado."
          subtitle="Proyectos destacados con soluciones interactivas, arquitectura full stack y maquetación frontend de alto nivel."
        />

        {/* Category Filter Tabs */}
        {categories.length > 1 && (
          <div className="mb-10 sm:mb-12 flex justify-start sm:justify-center overflow-x-auto pb-2 hide-scrollbar">
            <div className="segment-track">
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`segment-btn ${
                    selectedCategory === cat.id ? "segment-btn-active" : ""
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>
          </div>
        )}

        {loading && (
          <div className="flex justify-center py-20">
            <div className="w-8 h-8 rounded-full border-2 border-white/20 border-t-white/80 animate-spin" />
          </div>
        )}

        {error && (
          <p className="text-center text-[#ff453a] text-sm max-w-md mx-auto py-8">
            {error}
          </p>
        )}

        {/* Vertical List of Projects */}
        {!loading && !error && (
          <div className="flex flex-col gap-10 sm:gap-12 md:gap-16">
            {filteredProjects.map((project, index) => (
              <ProjectCard key={project.id} project={project} index={index} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
