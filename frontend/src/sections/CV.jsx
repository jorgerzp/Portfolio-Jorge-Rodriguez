import { motion } from "framer-motion";
import SectionHeader from "../components/SectionHeader";
import Button from "../components/Button";

export default function CV() {
  return (
    <section id="cv" className="snap-section relative z-10 section-padding">
      <div className="max-w-lg mx-auto text-center">
        <SectionHeader
          tag="Curriculum"
          title="Descarga mi CV."
          subtitle="Experiencia, formación y stack en un solo documento."
          align="center"
        />

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }}
          className="surface rounded-[28px] p-12 md:p-16 flex flex-col items-center gap-8"
        >
          <div className="w-20 h-20 rounded-full surface-elevated flex items-center justify-center">
            <svg
              className="w-9 h-9 text-[#f5f5f7]"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={1.5}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z"
              />
            </svg>
          </div>

          <p className="text-body text-center max-w-xs">
            PDF actualizado con mi trayectoria profesional y académica.
          </p>

          <Button
            variant="primary"
            href="/cv/CV_Jorge_Rodriguez.pdf"
            download="CV_Jorge_Rodriguez.pdf"
            target="_blank"
            rel="noreferrer"
          >
            Descargar CV
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
