import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Code2, Database, Cpu, Sparkles, Terminal } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa6";
import { useLenisNav } from "../LenisProvider.jsx";

export default function RobotSection() {
  const { scrollToId } = useLenisNav();
  const [hoveredNode, setHoveredNode] = useState(null);

  const orbitalNodes = [
    {
      id: "github",
      icon: FaGithub,
      label: "GitHub",
      badge: "Código",
      desc: "Repositorios públicos",
      href: "https://github.com/jorgerzp",
      color: "#f5f5f7",
      glowColor: "rgba(255, 255, 255, 0.25)",
      position: "top-8 sm:top-12 left-6 sm:left-14 lg:left-24",
      floatDuration: 3.8,
      delay: 0,
    },
    {
      id: "email",
      icon: Mail,
      label: "Email",
      badge: "Contacto",
      desc: "Escríbeme un mensaje",
      href: "mailto:jorgerodriguezperez1997@gmail.com",
      color: "#ea4335",
      glowColor: "rgba(234, 67, 53, 0.25)",
      position: "top-8 sm:top-12 right-6 sm:right-14 lg:right-24",
      floatDuration: 4.2,
      delay: 0.3,
    },
    {
      id: "skills",
      icon: Cpu,
      label: "Skills & Stack",
      badge: "Conocimientos",
      desc: "Tecnologías y herramientas",
      targetId: "about",
      color: "#c9a962",
      glowColor: "rgba(201, 169, 98, 0.3)",
      position: "top-1/2 left-4 sm:left-8 lg:left-16 -translate-y-1/2",
      floatDuration: 3.5,
      delay: 0.6,
    },
    {
      id: "linkedin",
      icon: FaLinkedin,
      label: "LinkedIn",
      badge: "Red",
      desc: "Conectemos en LinkedIn",
      href: "https://www.linkedin.com/in/jorge-rodriguez-perez/",
      color: "#0a84ff",
      glowColor: "rgba(10, 132, 255, 0.3)",
      position: "top-1/2 right-4 sm:right-8 lg:right-16 -translate-y-1/2",
      floatDuration: 4.5,
      delay: 0.2,
    },
    {
      id: "frontend",
      icon: Code2,
      label: "Frontend",
      badge: "Proyectos",
      desc: "React · Vite · UI / UX",
      targetId: "projects",
      color: "#30d158",
      glowColor: "rgba(48, 209, 88, 0.25)",
      position: "bottom-10 sm:bottom-14 left-6 sm:left-14 lg:left-24",
      floatDuration: 4.0,
      delay: 0.5,
    },
    {
      id: "backend",
      icon: Database,
      label: "Backend & Cloud",
      badge: "Arquitectura",
      desc: "Node · Express · SQL",
      targetId: "projects",
      color: "#bf5af2",
      glowColor: "rgba(191, 90, 242, 0.25)",
      position: "bottom-10 sm:bottom-14 right-6 sm:right-14 lg:right-24",
      floatDuration: 3.6,
      delay: 0.4,
    },
  ];

  const handleNodeClick = (node, e) => {
    if (node.targetId) {
      e.preventDefault();
      scrollToId(node.targetId);
    }
  };

  return (
    <section className="relative w-full min-h-[540px] sm:h-[580px] bg-gradient-to-b from-black/60 via-transparent to-transparent overflow-hidden flex items-center justify-center select-none py-12">
      {/* Background Orbital Rings & Ambient Radial Lights */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        {/* Soft radial glow */}
        <div className="w-[320px] sm:w-[500px] h-[320px] sm:h-[500px] rounded-full bg-gradient-to-tr from-[#0a84ff]/10 via-[#c9a962]/10 to-transparent blur-3xl opacity-70 animate-pulse" />

        {/* Outer Orbital Ring with Dashed SVG */}
        <svg
          className="absolute w-[440px] sm:w-[620px] h-[440px] sm:h-[620px] opacity-25 animate-[spin_60s_linear_infinite]"
          viewBox="0 0 600 600"
        >
          <circle
            cx="300"
            cy="300"
            r="280"
            fill="none"
            stroke="currentColor"
            strokeWidth="1"
            strokeDasharray="6 10"
            className="text-white/40"
          />
          <circle cx="580" cy="300" r="4" fill="#c9a962" className="shadow-[0_0_10px_#c9a962]" />
          <circle cx="20" cy="300" r="3" fill="#0a84ff" className="shadow-[0_0_10px_#0a84ff]" />
        </svg>

        {/* Intermediate Elliptical Gyro Ring */}
        <svg
          className="absolute w-[320px] sm:w-[460px] h-[320px] sm:h-[460px] opacity-20 animate-[spin_35s_linear_infinite_reverse]"
          viewBox="0 0 460 460"
        >
          <ellipse
            cx="230"
            cy="230"
            rx="210"
            ry="110"
            fill="none"
            stroke="url(#gyro-gradient)"
            strokeWidth="1.2"
            transform="rotate(-25 230 230)"
          />
          <defs>
            <linearGradient id="gyro-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#c9a962" stopOpacity="0.8" />
              <stop offset="50%" stopColor="#ffffff" stopOpacity="0.2" />
              <stop offset="100%" stopColor="#0a84ff" stopOpacity="0.8" />
            </linearGradient>
          </defs>
        </svg>

        {/* Inner Radar Ring */}
        <div className="absolute w-[240px] sm:w-[320px] h-[240px] sm:h-[320px] rounded-full border border-white/[0.08]" />
      </div>

      {/* Central Core: Holographic Quantum Tech Hub */}
      <div className="relative z-20 flex flex-col items-center text-center px-4 max-w-lg">
        {/* Pulsing Status Pill */}
        <motion.div
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/[0.04] border border-white/10 backdrop-blur-md mb-5 shadow-lg"
        >
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
          </span>
          <span className="text-[10.5px] font-mono tracking-widest text-[#a1a1a6] uppercase">
            Núcleo Interactivo · Online
          </span>
        </motion.div>

        {/* 3D Glass Tech Sphere / Core */}
        <motion.div
          initial={{ scale: 0.85, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.25, ease: [0.25, 0.1, 0.25, 1] }}
          className="relative group cursor-pointer"
          onClick={() => scrollToId("projects")}
        >
          {/* Animated Core Glow on Hover */}
          <div className="absolute -inset-4 rounded-full bg-gradient-to-r from-[#c9a962]/20 via-[#0a84ff]/25 to-[#c9a962]/20 blur-xl opacity-50 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />

          {/* Central Sphere */}
          <motion.div
            animate={{
              y: [0, -8, 0],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            whileHover={{ scale: 1.06 }}
            whileTap={{ scale: 0.95 }}
            className="relative w-28 h-28 sm:w-32 sm:h-32 rounded-full surface-elevated border border-white/20 flex items-center justify-center shadow-[0_20px_50px_rgba(0,0,0,0.8),inset_0_1px_2px_rgba(255,255,255,0.4)] overflow-hidden"
          >
            {/* Holographic Inner Reflection Gradients */}
            <div className="absolute inset-0 bg-gradient-to-br from-white/15 via-transparent to-black/80 pointer-events-none" />
            <div className="absolute -top-1/2 left-1/4 w-full h-full bg-white/[0.08] rounded-full blur-md pointer-events-none transform -rotate-45" />

            {/* Core Tech Graphic: Geometric Matrix with Glowing Icon */}
            <div className="relative z-10 flex flex-col items-center justify-center">
              <div className="relative">
                {/* Rotating micro-indicator ring */}
                <div className="absolute -inset-2.5 rounded-full border border-dashed border-[#c9a962]/40 animate-[spin_12s_linear_infinite]" />
                
                {/* Central Emblem */}
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#1c1c1e] to-black border border-white/15 flex items-center justify-center shadow-inner">
                  <Terminal className="w-6 h-6 text-[#c9a962] transition-transform duration-500 group-hover:scale-110" />
                </div>
              </div>

              {/* Micro Tech Label inside Sphere */}
              <span className="mt-1.5 text-[9px] font-mono tracking-wider text-[#a1a1a6] uppercase opacity-75 group-hover:text-[#f5f5f7] transition-colors">
                JR · CORE
              </span>
            </div>
          </motion.div>
        </motion.div>

        {/* Central Titles */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.45, duration: 0.6 }}
          className="mt-6"
        >
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#f5f5f7] flex items-center justify-center gap-2">
            <span>Ecosistema de Desarrollo</span>
            <Sparkles className="w-4 h-4 text-[#c9a962]" />
          </h2>
          <p className="mt-2 text-xs sm:text-sm text-[#86868b] max-w-xs sm:max-w-md mx-auto leading-relaxed">
            Explora las conexiones entre frontend, arquitectura backend, proyectos destacados y canales directos.
          </p>
        </motion.div>
      </div>

      {/* Orbital Floating Nodes (Peripheral Navigation Buttons) */}
      {orbitalNodes.map((node) => {
        const Icon = node.icon;
        const isHovered = hoveredNode === node.id;
        const Tag = node.href ? "a" : "button";

        return (
          <motion.div
            key={node.id}
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.5 + node.delay, duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }}
            className={`absolute ${node.position} z-30`}
            onMouseEnter={() => setHoveredNode(node.id)}
            onMouseLeave={() => setHoveredNode(null)}
          >
            {/* Natural Satellite Floating Motion */}
            <motion.div
              animate={{
                y: [0, -9, 0],
                rotate: [0, 1.5, -1.5, 0],
              }}
              transition={{
                duration: node.floatDuration,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            >
              <Tag
                {...(node.href
                  ? {
                      href: node.href,
                      target: node.href.startsWith("http") ? "_blank" : undefined,
                      rel: node.href.startsWith("http") ? "noreferrer" : undefined,
                    }
                  : {
                      type: "button",
                      onClick: (e) => handleNodeClick(node, e),
                    })}
                className="group relative flex items-center gap-3 cursor-pointer outline-none focus:outline-none"
                aria-label={node.label}
              >
                {/* Orbital Node Button */}
                <div className="relative">
                  {/* Subtle Glow Aura on Hover */}
                  <div
                    className="absolute -inset-2 rounded-full blur-md opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                    style={{ backgroundColor: node.glowColor }}
                  />

                  {/* Glass Pill Button */}
                  <div className="relative w-12 h-12 sm:w-14 sm:h-14 rounded-2xl sm:rounded-full bg-[#18181b]/80 backdrop-blur-xl border border-white/15 flex items-center justify-center text-white/80 group-hover:text-white transition-all duration-300 shadow-[0_10px_25px_rgba(0,0,0,0.5)] group-hover:border-white/30 group-hover:scale-110">
                    <Icon size={20} className="transition-transform duration-300 group-hover:scale-110" />

                    {/* Micro Active Dot */}
                    <span
                      className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full border border-black/60 shadow-sm"
                      style={{ backgroundColor: node.color }}
                    />
                  </div>
                </div>

                {/* Floating Tooltip Pill (Desktop & Tablet) */}
                <motion.div
                  initial={false}
                  animate={{
                    opacity: isHovered ? 1 : 0,
                    x: isHovered ? 0 : -8,
                    pointerEvents: isHovered ? "auto" : "none",
                  }}
                  transition={{ duration: 0.2 }}
                  className="hidden md:flex flex-col items-start px-3 py-1.5 rounded-xl bg-black/85 backdrop-blur-md border border-white/15 shadow-xl whitespace-nowrap"
                >
                  <div className="flex items-center gap-1.5">
                    <span className="text-[10px] font-mono uppercase tracking-wider text-[#c9a962]">
                      {node.badge}
                    </span>
                    <span className="text-white text-xs font-semibold">{node.label}</span>
                  </div>
                  <span className="text-[11px] text-[#86868b]">{node.desc}</span>
                </motion.div>
              </Tag>
            </motion.div>
          </motion.div>
        );
      })}

      {/* Bottom Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.5 }}
        transition={{ delay: 1.2, duration: 0.8 }}
        className="absolute bottom-3 left-1/2 -translate-x-1/2 flex items-center gap-2 text-white/40 text-[11px] tracking-wider uppercase font-mono pointer-events-none"
      >
        <span className="w-6 h-px bg-white/20" />
        <span>Desliza para explorar</span>
        <span className="w-6 h-px bg-white/20" />
      </motion.div>
    </section>
  );
}
