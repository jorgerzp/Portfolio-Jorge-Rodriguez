import { useState, useRef } from "react";
import { motion } from "framer-motion";
import {
  ExternalLink,
  CheckCircle2,
  Target,
  Sparkles,
  Layers,
  Monitor,
  UserCheck,
  Clock,
  Volume2,
  VolumeX,
  Play,
  Pause,
} from "lucide-react";
import { FaGithub } from "react-icons/fa";

export default function ProjectCard({ project, index }) {
  const isOdd = index % 2 === 1;

  const isComingSoon = Boolean(
    project.isComingSoon ||
    (project.status && project.status.toUpperCase().includes("COMING SOON"))
  );

  const isVideo = Boolean(
    project.previewType === "video" &&
    ((project.videoUrl && project.videoUrl.trim() !== "") ||
     (project.previewUrl && (project.previewUrl.endsWith(".mp4") || project.previewUrl.endsWith(".webm"))))
  );
  const videoSrc = project.videoUrl || project.previewUrl;

  const [isMuted, setIsMuted] = useState(true);
  const [isPlaying, setIsPlaying] = useState(true);
  const videoRef = useRef(null);

  const toggleMute = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (videoRef.current) {
      videoRef.current.muted = !videoRef.current.muted;
      setIsMuted(videoRef.current.muted);
    }
  };

  const togglePlay = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (videoRef.current) {
      if (videoRef.current.paused) {
        videoRef.current.play();
        setIsPlaying(true);
      } else {
        videoRef.current.pause();
        setIsPlaying(false);
      }
    }
  };

  // Clean display URL for browser mockup bar
  const displayUrl = project.demoUrl
    ? project.demoUrl.replace(/^https?:\/\//, "").replace(/\/$/, "")
    : isComingSoon
    ? "hooligains.dev [en desarrollo]"
    : `${project.id}.app`;

  return (
    <motion.article
      initial={{ opacity: 0, y: 36 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, delay: index * 0.08, ease: [0.25, 0.1, 0.25, 1] }}
      className="surface rounded-[28px] md:rounded-[36px] overflow-hidden border border-white/10 hover:border-white/20 transition-all duration-500 shadow-2xl group relative"
    >
      {/* Dynamic Specular Light Glint inside Glass Card */}
      <div className="pointer-events-none absolute -top-32 -left-32 w-96 h-96 rounded-full bg-gradient-to-br from-[#c9a962]/10 via-[#0a84ff]/05 to-transparent blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-700" />

      <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch relative z-10">
        {/* Visual Preview Side (Browser Window Mockup) */}
        <div
          className={`lg:col-span-6 p-5 sm:p-7 lg:p-8 flex flex-col justify-center bg-black/30 backdrop-blur-sm border-b lg:border-b-0 ${
            isOdd
              ? "lg:order-2 lg:border-l lg:border-white/[0.08]"
              : "lg:order-1 lg:border-r lg:border-white/[0.08]"
          }`}
        >
          {/* Browser Window Frame */}
          <div className="rounded-2xl border border-white/15 bg-black/50 backdrop-blur-md overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.65)] group/preview">
            {/* Browser Top Header */}
            <div className="flex items-center justify-between px-4 py-3 bg-white/[0.04] border-b border-white/10">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-[#ff5f56]" />
                <span className="w-2.5 h-2.5 rounded-full bg-[#ffbd2e]" />
                <span className="w-2.5 h-2.5 rounded-full bg-[#27c93f]" />
              </div>
              <div className="text-[11px] text-[#86868b] truncate max-w-[160px] sm:max-w-[220px] font-mono px-3 py-0.5 rounded-full bg-black/60 border border-white/5">
                {displayUrl}
              </div>
              {isComingSoon ? (
                <span className="inline-flex items-center gap-1.5 text-[10px] font-semibold text-amber-300 bg-amber-500/15 px-2.5 py-0.5 rounded-full border border-amber-500/30 shadow-[0_0_12px_rgba(245,158,11,0.2)]">
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse" />
                  [ COMING SOON ]
                </span>
              ) : (
                <span className="inline-flex items-center gap-1.5 text-[10px] font-medium text-emerald-300 bg-emerald-500/15 px-2.5 py-0.5 rounded-full border border-emerald-500/25">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  {project.status || "En línea"}
                </span>
              )}
            </div>

            {/* Clickable Image or Video Showcase */}
            <div className="block relative aspect-[16/10] overflow-hidden bg-black/60 group/link">
              {isVideo ? (
                <div className="relative w-full h-full group/video">
                  <video
                    ref={videoRef}
                    src={videoSrc}
                    poster={project.posterUrl || project.previewUrl}
                    autoPlay
                    loop
                    muted
                    playsInline
                    className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover/preview:scale-[1.02]"
                    onPlay={() => setIsPlaying(true)}
                    onPause={() => setIsPlaying(false)}
                  />
                  
                  {/* Subtle vignette gradient */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/20 pointer-events-none" />

                  {/* Top Bar Badges and Controls */}
                  <div className="absolute top-3 left-3 right-3 flex items-center justify-between z-20 pointer-events-none">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-mono font-medium bg-black/60 backdrop-blur-md text-amber-300 border border-amber-500/30 shadow-lg pointer-events-auto">
                      <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-ping" />
                      GAMEPLAY DEMO
                    </span>
                    <div className="flex items-center gap-1.5 pointer-events-auto">
                      <button
                        type="button"
                        onClick={togglePlay}
                        aria-label={isPlaying ? "Pausar vídeo" : "Reproducir vídeo"}
                        className="p-1.5 rounded-full bg-black/60 hover:bg-black/90 backdrop-blur-md text-white/80 hover:text-white border border-white/10 hover:border-white/30 transition-all shadow-lg"
                      >
                        {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5 text-amber-400" />}
                      </button>
                      <button
                        type="button"
                        onClick={toggleMute}
                        aria-label={isMuted ? "Activar sonido" : "Silenciar"}
                        className="p-1.5 rounded-full bg-black/60 hover:bg-black/90 backdrop-blur-md text-white/80 hover:text-white border border-white/10 hover:border-white/30 transition-all shadow-lg"
                      >
                        {isMuted ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5 text-amber-400" />}
                      </button>
                    </div>
                  </div>
                </div>
              ) : (
                <>
                  <img
                    src={project.previewUrl}
                    alt={project.title}
                    className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover/preview:scale-[1.03]"
                    style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "top" }}
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />

                  {/* Hover Overlay with Button */}
                  {project.demoUrl ? (
                    <a
                      href={project.demoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="absolute inset-0 bg-black/55 opacity-0 group-hover/preview:opacity-100 transition-opacity flex items-center justify-center backdrop-blur-[3px]"
                    >
                      <span className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-xs font-semibold bg-white text-black shadow-2xl transform translate-y-2 group-hover/preview:translate-y-0 transition-transform">
                        <span>Abrir web en vivo</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </span>
                    </a>
                  ) : isComingSoon ? (
                    <div className="absolute inset-0 bg-black/55 opacity-0 group-hover/preview:opacity-100 transition-opacity flex flex-col items-center justify-center backdrop-blur-[3px] p-4 text-center">
                      <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold bg-amber-400 text-black shadow-2xl transform translate-y-2 group-hover/preview:translate-y-0 transition-transform">
                        <Clock className="w-3.5 h-3.5" />
                        <span>Próximo lanzamiento · Vídeo demo en camino</span>
                      </span>
                    </div>
                  ) : null}
                </>
              )}
            </div>
          </div>

          {/* Under-frame Caption */}
          <div className="mt-3.5 flex items-center justify-between text-xs text-[#86868b] px-1">
            <span className="text-[#c9a962] font-medium tracking-wide uppercase text-[11px]">
              {project.categoryLabel || project.category}
            </span>
            <span className="text-[11px] opacity-75 hidden sm:inline">
              {isVideo
                ? "Gameplay grabado en tiempo real en navegador"
                : isComingSoon
                ? "Proyecto 3D en desarrollo activo"
                : "Click en la captura para interactuar"}
            </span>
          </div>
        </div>

        {/* Project Information Details Side */}
        <div
          className={`lg:col-span-6 p-6 sm:p-8 lg:p-10 flex flex-col justify-between space-y-6 ${
            isOdd ? "lg:order-1" : "lg:order-2"
          }`}
        >
          {/* Header Info */}
          <div>
            <div className="flex items-center justify-between text-xs uppercase tracking-widest text-[#86868b] mb-2.5">
              <span className="font-mono text-[11px] text-[#c9a962]">PROYECTO 0{index + 1}</span>
              <span className="text-[#a1a1a6] text-[11px]">{project.categoryLabel}</span>
            </div>
            <h3 className="text-2xl sm:text-3xl font-bold text-[#f5f5f7] tracking-tight mb-2">
              {project.title}
            </h3>
            {project.tagline && (
              <p className="text-sm font-medium text-[#c9a962]">
                {project.tagline}
              </p>
            )}

            {/* Role & Platform Badges */}
            {(project.role || project.platform) && (
              <div className="flex flex-wrap gap-2.5 pt-3">
                {project.role && (
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs bg-white/[0.04] text-[#d1d1d6] border border-white/10">
                    <UserCheck className="w-3.5 h-3.5 text-[#c9a962]" />
                    <span className="text-[#86868b]">Rol:</span>
                    <span className="font-medium text-white">{project.role}</span>
                  </div>
                )}
                {project.platform && (
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs bg-white/[0.04] text-[#d1d1d6] border border-white/10">
                    <Monitor className="w-3.5 h-3.5 text-[#0a84ff]" />
                    <span className="text-[#86868b]">Plataforma:</span>
                    <span className="font-medium text-white">{project.platform}</span>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Section: ¿Para qué sirve? */}
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#a1a1a6]">
              <Target className="w-4 h-4 text-[#c9a962]" />
              <span>¿Para qué sirve?</span>
            </div>
            <p className="text-[14px] sm:text-[15px] leading-relaxed text-[#d1d1d6]">
              {project.purpose || project.description}
            </p>
          </div>

          {/* Section: ¿Qué se le ha añadido? */}
          {project.addedFeatures && project.addedFeatures.length > 0 && (
            <div className="space-y-2.5">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#a1a1a6]">
                <Sparkles className="w-4 h-4 text-[#c9a962]" />
                <span>¿Qué se le ha añadido?</span>
              </div>
              <ul className="grid grid-cols-1 gap-2">
                {project.addedFeatures.map((feature, fIndex) => (
                  <li
                    key={fIndex}
                    className="flex items-start gap-2.5 text-xs sm:text-[13px] text-[#a1a1a6] leading-snug"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#c9a962] shrink-0 mt-0.5" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Section: Stack Tecnológico */}
          <div className="space-y-2.5">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#a1a1a6]">
              <Layers className="w-4 h-4 text-[#c9a962]" />
              <span>Stack Tecnológico</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {(project.stack || project.tags)?.map((tech) => (
                <span
                  key={tech}
                  className="px-3 py-1 text-xs font-medium rounded-lg bg-white/[0.04] backdrop-blur-md text-[#e5e5ea] border border-white/10 hover:border-[#c9a962]/50 hover:bg-white/[0.08] transition-all"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Actions */}
          <div className="pt-4 border-t border-white/[0.08] flex flex-wrap items-center gap-3">
            {isComingSoon && !project.demoUrl && !project.githubUrl ? (
              <div className="inline-flex items-center gap-2.5 px-4 py-2.5 rounded-full text-xs font-semibold bg-amber-500/10 text-amber-300 border border-amber-500/30 shadow-[0_0_15px_rgba(245,158,11,0.12)]">
                <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
                <span>En desarrollo activo — Simulación 3D en navegador</span>
              </div>
            ) : null}

            {project.demoUrl && (
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noreferrer"
                className="btn-apple-primary btn-apple-sm group/btn inline-flex items-center gap-2 shadow-lg"
              >
                <span>Ver proyecto</span>
                <ExternalLink className="w-4 h-4 transition-transform group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
              </a>
            )}
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="btn-apple-secondary btn-apple-sm inline-flex items-center gap-2"
              >
                <FaGithub className="w-4 h-4" />
                <span>Código en GitHub</span>
              </a>
            )}
          </div>
        </div>
      </div>
    </motion.article>
  );
}
