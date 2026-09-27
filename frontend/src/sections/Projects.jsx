import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import SectionHeader from "../components/SectionHeader";
import { fetchProjects } from "../services/api";

const fallbackImages = {
  frontend:
    "https://images.unsplash.com/photo-1518j8eQ026k?auto=format&fit=crop&w=1200&q=80",
  backend:
    "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1200&q=80",
  java:
    "https://images.unsplash.com/photo-1517430816045-df4b7de1be0c?auto=format&fit=crop&w=1200&q=80",
  react:
    "https://images.unsplash.com/photo-1545235617-9465d8e31248?auto=format&fit=crop&w=1200&q=80",
  fullstack:
    "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=1200&q=80",
};

const getProjectImage = (project) => {
  if (project.id === "practica-daw") {
    return "https://image.thum.io/get/https://jorgerzp.github.io/Practica_DAW_T2/index.html";
  }

  if (project.previewType === "image" && project.previewUrl) {
    return project.previewUrl;
  }

  return fallbackImages[project.category] || fallbackImages.fullstack;
};

export default function Projects() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [currentSlide, setCurrentSlide] = useState(0);
  const carouselRef = useRef(null);

  useEffect(() => {
    let cancelled = false;

    async function load() {
      setLoading(true);
      setError(null);
      try {
        const data = await fetchProjects();
        if (!cancelled) {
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
  }, []);

  useEffect(() => {
    const carousel = carouselRef.current;
    if (!carousel) return;

    const updateCurrentSlide = () => {
      const containerRect = carousel.getBoundingClientRect();
      const children = Array.from(carousel.querySelectorAll("[data-carousel-item]"));
      const nearestIndex = children.reduce((closestIndex, child, index) => {
        const childRect = child.getBoundingClientRect();
        const distance = Math.abs(childRect.left - containerRect.left);
        const closestDistance = Math.abs(children[closestIndex].getBoundingClientRect().left - containerRect.left);
        return distance < closestDistance ? index : closestIndex;
      }, 0);
      setCurrentSlide(nearestIndex);
    };

    carousel.addEventListener("scroll", updateCurrentSlide, { passive: true });
    updateCurrentSlide();
    return () => carousel.removeEventListener("scroll", updateCurrentSlide);
  }, [projects]);

  const scrollToSlide = (index) => {
    const carousel = carouselRef.current;
    const item = carousel?.querySelectorAll("[data-carousel-item]")[index];
    if (item) {
      item.scrollIntoView({ behavior: "smooth", inline: "start", block: "nearest" });
      setCurrentSlide(index);
    }
  };

  const canScrollPrev = currentSlide > 0;
  const canScrollNext = currentSlide < Math.max(0, projects.length - 1);

  return (
    <section id="projects" className="snap-section relative z-10 section-padding">
      <div className="max-w-6xl mx-auto">
        <SectionHeader
          tag="Proyectos"
          title="Trabajo seleccionado."
          subtitle="Proyectos destacados: aplicaciones web interactivas, fullstack y desarrollo frontend."
        />

        {loading && (
          <div className="flex justify-center py-20">
            <div className="w-8 h-8 rounded-full border-2 border-white/20 border-t-white/80 animate-spin" />
          </div>
        )}

        {error && (
          <p className="text-center text-[#ff453a] text-sm max-w-md mx-auto py-8">{error}</p>
        )}

        {!loading && !error && (
          <>
            <div className="mb-8 flex items-center justify-between gap-4">
              <div className="max-w-2xl">
                <p className="text-sm uppercase tracking-[0.2em] text-[#c9c9d1] mb-3">Proyectos</p>
                <h2 className="text-3xl font-semibold sm:text-4xl">Carrusel de proyectos</h2>
                <p className="mt-4 max-w-xl text-[#a1a1a6] leading-7">
                  Desliza entre proyectos importantes con un diseño visual basado en tarjetas,
                  navegación por flechas y un control de puntos sencillo.
                </p>
              </div>
              <div className="hidden md:flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => scrollToSlide(Math.max(0, currentSlide - 1))}
                  disabled={!canScrollPrev}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <ArrowLeft className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  onClick={() => scrollToSlide(Math.min(projects.length - 1, currentSlide + 1))}
                  disabled={!canScrollNext}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <ArrowRight className="h-5 w-5" />
                </button>
              </div>
            </div>

            <div className="relative">
              <div
                ref={carouselRef}
                className="flex gap-4 overflow-x-auto scroll-smooth snap-x snap-mandatory pb-4 hide-scrollbar"
              >
                {projects.map((project, index) => (
                  <div
                    key={project.id}
                    data-carousel-item
                    className="snap-start min-w-[320px] md:min-w-[360px] flex-shrink-0"
                  >
                    <a
                      href={project.demoUrl || project.githubUrl || "#"}
                      target="_blank"
                      rel="noreferrer"
                      className="group block overflow-hidden rounded-[32px] border border-white/10 bg-black/40 shadow-[0_0_40px_rgba(0,0,0,0.25)]"
                    >
                      <div className="relative h-72 overflow-hidden">
                        <img
                          src={getProjectImage(project)}
                          alt={project.title}
                          className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent" />
                        <div className="absolute inset-x-0 bottom-0 p-6 text-white">
                          <p className="text-sm uppercase tracking-[0.24em] text-[#c9c962] mb-2">{project.category.toUpperCase()}</p>
                          <h3 className="text-xl font-semibold leading-tight">{project.title}</h3>
                          <p className="mt-3 text-sm leading-6 text-[#d1d1d6] max-h-14 overflow-hidden">
                            {project.description}
                          </p>
                          <div className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-white">
                            Ver proyecto
                            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                          </div>
                        </div>
                      </div>
                    </a>
                  </div>
                ))}
              </div>

              <div className="mt-8 flex justify-center gap-2">
                {projects.map((_, index) => (
                  <button
                    key={index}
                    type="button"
                    onClick={() => scrollToSlide(index)}
                    className={`h-2 w-2 rounded-full transition-colors ${
                      currentSlide === index ? "bg-white" : "bg-white/20"
                    }`}
                    aria-label={`Go to slide ${index + 1}`}
                  />
                ))}
              </div>
            </div>
          </>
        )}
      </div>
    </section>
  );
}
