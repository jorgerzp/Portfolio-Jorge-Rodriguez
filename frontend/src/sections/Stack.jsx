import { motion } from "framer-motion";
import SectionHeader from "../components/SectionHeader";
import {
  SiJavascript,
  SiReact,
  SiNodeDotJs,
  SiTailwindcss,
  SiGit,
  SiHtml5,
  SiJava,
  SiPhp,
  SiMysql,
  SiPostgresql,
  SiMongodb,
  SiTypescript,
  SiVite,
  SiVscode,
  SiLinux,
  SiCss3Alt
} from "react-icons/si";

const stackItems = [
  { name: "JavaScript", icon: SiJavascript, color: "#F7DF1E" },
  { name: "TypeScript", icon: SiTypescript, color: "#3178C6" },
  { name: "React", icon: SiReact, color: "#61DAFB" },
  { name: "Node.js", icon: SiNodeDotJs, color: "#339933" },
  { name: "HTML5", icon: SiHtml5, color: "#E34C26" },
  { name: "CSS3", icon: SiCss3Alt, color: "#1572B6" },
  { name: "Tailwind", icon: SiTailwindcss, color: "#06B6D4" },
  { name: "Git", icon: SiGit, color: "#F1502F" },
  { name: "Java", icon: SiJava, color: "#007396" },
  { name: "PHP", icon: SiPhp, color: "#777BB4" },
  { name: "MySQL", icon: SiMysql, color: "#00758F" },
  { name: "PostgreSQL", icon: SiPostgresql, color: "#336791" },
  { name: "MongoDB", icon: SiMongodb, color: "#13AA52" },
  { name: "Vite", icon: SiVite, color: "#646CFF" },
  { name: "VS Code", icon: SiVscode, color: "#007ACC" },
  { name: "Linux", icon: SiLinux, color: "#FCC624" },
];

export default function Stack() {
  return (
    <section id="stack" className="snap-section relative z-10 section-padding">
      <div className="max-w-6xl mx-auto">
        <SectionHeader
          tag="Stack"
          title="Las tecnologías que domino."
          subtitle="Lenguajes, frameworks y herramientas con las que trabajo día a día."
        />

        <div className="mt-16 grid grid-cols-4 sm:grid-cols-5 md:grid-cols-8 gap-4 md:gap-6">
          {stackItems.map((item, index) => (
            <motion.div
              key={item.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05, duration: 0.5 }}
              viewport={{ once: true }}
              className="flex flex-col items-center gap-3 group"
            >
              <div className="relative h-16 w-16 md:h-20 md:w-20 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center group-hover:border-white/30 group-hover:bg-white/10 transition-all duration-300">
                <item.icon
                  size={32}
                  style={{ color: item.color }}
                  className="group-hover:scale-110 transition-transform duration-300"
                />
              </div>
              <span className="text-xs md:text-sm text-center text-[#a1a1a6] group-hover:text-white transition-colors duration-300">
                {item.name}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
