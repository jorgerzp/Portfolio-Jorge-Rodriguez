import { motion } from "framer-motion";
import {
  SiReact,
  SiJavascript,
  SiHtml5,
  SiCss,
  SiGit,
  SiNodedotjs,
  SiPhp,
  SiMysql,
} from "react-icons/si";

function JavaIcon({ className, style }) {
  return (
    <svg className={className} style={style} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M8.851 18.564s-.917.534.653.714c1.902.218 2.874.187 4.969-.211 0 0 .552.346 1.321.646-4.699 2.013-10.633-.118-6.943-1.149M8.276 15.933s-1.028.761.542.924c2.032.209 3.636.227 6.413-.308 0 0 .384.389.987.602-5.679 1.661-12.007.13-7.942-1.218M13.116 11.475c1.158 1.333-.304 2.533-.304 2.533s2.939-1.518 1.589-3.418c-1.261-1.772-2.228-2.652 3.007-5.659 0-.001-8.216 2.051-4.292 6.544M19.33 20.504s.679.559-.747.991c-2.712.822-11.288 1.069-13.669.033-.856-.373.75-.89 1.254-.998.527-.114.828-.093.828-.093-.953-.671-6.156 1.317-2.643 1.887 9.58 1.553 17.462-.7 14.977-1.82M9.292 13.21s-4.362 1.036-1.544 1.412c1.189.159 3.561.123 5.77-.062 1.806-.152 3.618-.477 3.618-.477s-.637.272-1.398.587c-4.429 1.165-12.986.623-10.522-.568 2.031-1.006 3.776-.892 3.776-.892M17.116 17.584c4.503-2.34 2.421-4.589.968-4.285-.355.074-.515.138-.515.138s.132-.207.385-.297c2.875-1.011 5.086 2.981-.928 4.562 0-.001.07-.062.09-.118M14.401 0s2.494 2.494-2.365 6.33c-3.896 3.077-.888 4.832-.001 6.836-2.274-2.053-3.943-3.858-2.824-5.539 1.644-2.469 6.365-2.114 5.19-7.627" />
    </svg>
  );
}

const stack = [
  { name: "React", Icon: SiReact, color: "#61DAFB" },
  { name: "JavaScript", Icon: SiJavascript, color: "#F7DF1E" },
  { name: "HTML5", Icon: SiHtml5, color: "#E34F26" },
  { name: "CSS3", Icon: SiCss, color: "#1572B6" },
  { name: "Node.js", Icon: SiNodedotjs, color: "#339933" },
  { name: "Git", Icon: SiGit, color: "#F05032" },
  { name: "PHP", Icon: SiPhp, color: "#777BB4" },
  { name: "MySQL", Icon: SiMysql, color: "#4479A1" },
  { name: "Java", Icon: JavaIcon, color: "#ED8B00" },
];

export default function TechStack() {
  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 16 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
      }}
      className="pt-2"
    >
      <p className="text-label mb-4 text-[#c9a962]">Stack tecnológico</p>
      <ul className="flex flex-wrap gap-3">
        {stack.map(({ name, Icon, color }) => (
          <li key={name}>
            <span
              className="group inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-white/[0.03] backdrop-blur-md px-4 py-2 transition-all duration-300 hover:border-white/25 hover:bg-white/[0.08] hover:shadow-[0_4px_20px_rgba(0,0,0,0.5),inset_0_1px_1px_rgba(255,255,255,0.2)]"
              title={name}
            >
              <Icon
                className="h-5 w-5 shrink-0 transition-transform duration-300 group-hover:scale-110"
                style={{ color }}
                aria-hidden
              />
              <span className="text-xs font-medium text-[#a1a1a6] group-hover:text-[#f5f5f7] transition-colors">
                {name}
              </span>
            </span>
          </li>
        ))}
      </ul>
    </motion.div>
  );
}
