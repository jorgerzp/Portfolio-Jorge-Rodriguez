import { motion } from "framer-motion";

export default function SectionHeader({ tag, title, subtitle, align = "left" }) {
  const alignClass = align === "center" ? "text-center mx-auto" : "";

  return (
    <motion.div
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7, ease: [0.25, 0.1, 0.25, 1] }}
      className={`mb-14 md:mb-20 max-w-3xl ${alignClass}`}
    >
      {tag && <p className="text-label mb-4">{tag.replace(/\//g, "").trim()}</p>}
      <h2 className="headline-section">{title}</h2>
      {subtitle && <p className="mt-5 text-body max-w-xl">{subtitle}</p>}
    </motion.div>
  );
}
