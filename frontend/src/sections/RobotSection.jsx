import { motion } from "framer-motion";
import { Mail, Code2, Database, Cpu } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa6";

export default function RobotSection() {
  const floatingButtons = [
    { icon: FaGithub, label: "GitHub", href: "https://github.com/jorgerzp", position: "top-12 left-12" },
    { icon: Mail, label: "Email", href: "mailto:jorgerodriguezperez1997@gmail.com", position: "top-12 right-12" },
    { icon: Code2, label: "Frontend", href: "#projects", position: "bottom-12 left-12" },
    { icon: Database, label: "Backend", href: "#projects", position: "bottom-12 right-12" },
    { icon: Cpu, label: "Skills", href: "#about", position: "top-1/2 left-8 -translate-y-1/2" },
    { icon: FaLinkedin, label: "LinkedIn", href: "https://www.linkedin.com/in/jorge-rodriguez-perez/", position: "top-1/2 right-8 -translate-y-1/2" },
  ];

  return (
    <section className="relative w-full h-[500px] bg-gradient-to-b from-black/96 to-black/80 overflow-hidden">
      <div className="absolute inset-0 flex items-center justify-center">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-center"
        >
          <motion.div
            animate={{ 
              y: [0, -10, 0],
              rotate: [0, 5, -5, 0]
            }}
            transition={{ 
              duration: 4, 
              repeat: Infinity,
              ease: "easeInOut"
            }}
            className="text-8xl mb-4"
          >
            🤖
          </motion.div>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.6 }}
            className="text-2xl font-semibold text-white mb-2"
          >
            Robot Interactivo
          </motion.p>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.6 }}
            className="text-white/50 text-sm"
          >
            Explora mi portfolio con los botones flotantes
          </motion.p>
        </motion.div>
      </div>

      {floatingButtons.map((button, index) => {
        const Icon = button.icon;
        return (
          <motion.a
            key={button.label}
            href={button.href}
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.8 + index * 0.1, duration: 0.5 }}
            className={`absolute ${button.position} z-10 group`}
            title={button.label}
          >
            <div className="relative">
              <motion.div
                whileHover={{ scale: 1.2, rotate: 5 }}
                whileTap={{ scale: 0.9 }}
                className="w-12 h-12 rounded-full bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center text-white hover:bg-white/20 transition-colors"
              >
                <Icon size={20} />
              </motion.div>
              <motion.span
                initial={{ opacity: 0, x: 10 }}
                whileHover={{ opacity: 1, x: 0 }}
                className="absolute left-full ml-2 px-2 py-1 bg-white/10 backdrop-blur-md rounded text-xs text-white whitespace-nowrap opacity-0"
              >
                {button.label}
              </motion.span>
            </div>
          </motion.a>
        );
      })}

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 0.6 }}
        className="absolute bottom-4 left-1/2 -translate-x-1/2 text-white/30 text-xs"
      >
        Desliza para ver más
      </motion.div>
    </section>
  );
}
