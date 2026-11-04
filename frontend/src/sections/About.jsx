import { motion } from "framer-motion";
import SectionHeader from "../components/SectionHeader";
import Button from "../components/Button";
import TechStack from "../components/TechStack";
import { useLenisNav } from "../LenisProvider.jsx";

const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
};

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.25, 0.1, 0.25, 1] } },
};

export default function About() {
  const { scrollToId } = useLenisNav();

  return (
    <section id="about" className="snap-section relative z-10 section-padding">
      <div className="max-w-5xl mx-auto">
        <SectionHeader
          tag="Sobre mí"
          title="Un perfil que une lógica y diseño."
          subtitle="De Administración y Finanzas al desarrollo web, con experiencia internacional y mentalidad analítica."
        />

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          className="surface rounded-[28px] md:rounded-[36px] p-8 sm:p-10 md:p-14 space-y-7 relative overflow-hidden group"
        >
          {/* Subtle Ambient Glass Refraction Glint */}
          <div className="pointer-events-none absolute -top-24 -right-24 w-80 h-80 rounded-full bg-gradient-to-br from-[#c9a962]/12 via-[#0a84ff]/06 to-transparent blur-3xl opacity-50 group-hover:opacity-90 transition-opacity duration-700" />
          <div className="pointer-events-none absolute -bottom-28 -left-28 w-80 h-80 rounded-full bg-gradient-to-tr from-[#0a84ff]/08 to-transparent blur-3xl opacity-40" />

          <motion.p variants={fadeUp} className="text-body relative z-10">
            ¡Hola! Soy Jorge Rodríguez, un desarrollador web radicado en Sevilla apasionado por el equilibrio entre la lógica funcional y el diseño visual.
          </motion.p>

          <motion.p variants={fadeUp} className="text-body relative z-10">
            Mi camino hacia la programación no fue lineal, y es precisamente eso lo que me hace diferente. Vengo del mundo de la Administración y las Finanzas, una etapa que me enseñó la importancia del orden, la estructura de datos y la eficiencia de los procesos. Tras un año vital trabajando en Australia, donde perfeccioné mi adaptabilidad e inglés, decidí canalizar toda esa capacidad analítica hacia mi verdadera vocación: el desarrollo de software.
          </motion.p>

          <motion.p variants={fadeUp} className="text-body relative z-10">
            Actualmente me especializo en el ecosistema Frontend, creando interfaces dinámicas y atractivas usando React, JavaScript (ES6+), HTML5, CSS3 y Git.
          </motion.p>

          <motion.p variants={fadeUp} className="text-body relative z-10">
            Aunque mi enfoque está en lo visual y la experiencia del usuario, mi formación en el Grado Superior de DAW me ha dado una base técnica completa en Java, PHP, SQL y MySQL. Esta visión 360º me permite entender qué sucede "bajo el capó" y colaborar mejor con equipos multidisciplinares.
          </motion.p>

          <motion.div variants={fadeUp} className="relative z-10 pt-2">
            <TechStack />
          </motion.div>

          <motion.div variants={fadeUp} className="pt-4 relative z-10">
            <Button variant="primary" onClick={() => scrollToId("contact")}>
              ¡Conversemos!
            </Button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
