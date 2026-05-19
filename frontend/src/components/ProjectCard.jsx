import { motion } from "framer-motion";
import Button from "./Button";

function ProjectPreview({ project }) {
  if (project.previewType === "iframe" && project.previewUrl) {
    return (
      <div className="relative overflow-hidden rounded-[20px] m-3 mb-0 ring-1 ring-white/[0.06]">
        <iframe
          src={project.previewUrl}
          title={project.title}
          loading="lazy"
          className="h-52 w-full border-0 pointer-events-none bg-[#1c1c1e]"
          scrolling="no"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#1c1c1e] via-transparent to-transparent opacity-60 pointer-events-none" />
      </div>
    );
  }

  if (project.previewType === "image" && project.previewUrl) {
    return (
      <a
        href={project.demoUrl || "#"}
        target="_blank"
        rel="noreferrer"
        className="block relative overflow-hidden rounded-[20px] m-3 mb-0 ring-1 ring-white/[0.06] h-52"
      >
        <img
          src={project.previewUrl}
          alt={project.title}
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
      </a>
    );
  }

  return (
    <div className="flex h-52 items-center justify-center m-3 mb-0 rounded-[20px] bg-white/[0.04] ring-1 ring-white/[0.06]">
      <span className="text-xs font-medium tracking-wide text-[#86868b] uppercase">
        {project.category}
      </span>
    </div>
  );
}

export default function ProjectCard({ project, index }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 48 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.6, delay: index * 0.06, ease: [0.25, 0.1, 0.25, 1] }}
      whileHover={{ y: -6 }}
      className="group card-apple"
    >
      <ProjectPreview project={project} />

      <div className="p-6 md:p-8 pt-4">
        <div className="flex flex-wrap gap-2 mb-4">
          {project.tags?.map((tag) => (
            <span key={tag} className="tag-pill">
              {tag}
            </span>
          ))}
        </div>

        <h3 className="text-xl font-semibold tracking-tight text-[#f5f5f7] mb-2">
          {project.title}
        </h3>
        <p className="text-[15px] leading-relaxed text-[#a1a1a6] mb-6">{project.description}</p>

        <div className="flex flex-wrap gap-3">
          {project.githubUrl && (
            <Button
              variant="secondary"
              size="sm"
              href={project.githubUrl}
              target="_blank"
              rel="noreferrer"
            >
              GitHub
            </Button>
          )}
          {project.demoUrl && (
            <Button
              variant="primary"
              size="sm"
              href={project.demoUrl}
              target="_blank"
              rel="noreferrer"
            >
              Ver proyecto
            </Button>
          )}
        </div>
      </div>
    </motion.article>
  );
}
