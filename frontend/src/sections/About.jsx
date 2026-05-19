import { motion } from "framer-motion";
import SectionHeader from "../components/SectionHeader";
import Button from "../components/Button";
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
          className="surface rounded-[28px] p-8 md:p-12 space-y-6"
        >
          <motion.p variants={fadeUp} className="text-body">
            ¡Hola! Soy <span className="text-accent">Jorge Rodríguez</span>, un desarrollador web
            con base en Sevilla apasionado por el equilibrio entre la lógica funcional y el diseño
            visual.
          </motion.p>

          <motion.p variants={fadeUp} className="text-body">
            Mi camino hacia la programación no fue lineal, y eso es precisamente lo que me hace
            diferente. Vengo del mundo de la Administración y Finanzas, una etapa que me enseñó la
            importancia del orden, la estructura de los datos y la eficiencia en los procesos. Tras
            una experiencia vital de un año trabajando en Australia, donde perfeccioné mi adaptabilidad
            y mi inglés, decidí volcar toda esa capacidad analítica en mi verdadera vocación: el
            desarrollo de software.
          </motion.p>

          <motion.p variants={fadeUp} className="text-body">
            Actualmente, me especializo en el ecosistema{" "}
            <span className="text-accent">Frontend</span>, creando interfaces dinámicas y atractivas
            utilizando React, JavaScript (ES6+), HTML5, CSS3 y Git.
          </motion.p>

          <motion.p variants={fadeUp} className="text-body">
            Aunque mi foco está en la parte visual y la experiencia de usuario, mi formación en el
            Grado Superior de DAW me ha dado una base técnica completa en Java, PHP, SQL y MySQL.
            Esta visión 360º me permite entender qué ocurre “bajo el capó” y colaborar mejor con
            equipos multidisciplinares.
          </motion.p>

          <motion.div variants={fadeUp} className="pt-4">
            <Button variant="primary" onClick={() => scrollToId("contact")}>
              ¡Hablemos!
            </Button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
