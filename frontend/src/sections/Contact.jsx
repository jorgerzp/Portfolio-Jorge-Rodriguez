import { useState } from "react";
import { motion } from "framer-motion";
import SectionHeader from "../components/SectionHeader";
import Button from "../components/Button";
import { sendContact } from "../services/api";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState({ type: "", message: "" });
  const [sending, setSending] = useState(false);

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSending(true);
    setStatus({ type: "", message: "" });

    try {
      const res = await sendContact(form);
      setStatus({ type: "success", message: res.message });
      setForm({ name: "", email: "", message: "" });
    } catch (err) {
      if (err.message === "KEY_NOT_CONFIGURED") {
        setStatus({
          type: "error",
          message: "Para recibir las solicitudes directamente en tu correo, pega tu clave gratuita de Web3Forms en frontend/.env (VITE_WEB3FORMS_ACCESS_KEY).",
        });
      } else {
        setStatus({
          type: "error",
          message: err.message || "Error al enviar el formulario. Inténtalo de nuevo.",
        });
      }
    } finally {
      setSending(false);
    }
  };

  return (
    <section id="contact" className="snap-section relative z-10 section-padding pb-40">
      <div className="max-w-md mx-auto">
        <SectionHeader
          tag="Contacto"
          title="Trabajemos juntos"
          subtitle="Comparte tus ideas conmigo."
          align="center"
        />

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="surface rounded-[28px] md:rounded-[36px] p-8 sm:p-10 relative overflow-hidden group shadow-2xl"
        >
          {/* Subtle Ambient Refraction Glint */}
          <div className="pointer-events-none absolute -top-24 -right-24 w-72 h-72 rounded-full bg-gradient-to-br from-[#c9a962]/12 via-[#0a84ff]/06 to-transparent blur-3xl opacity-50 group-hover:opacity-100 transition-opacity duration-700" />

          <form onSubmit={handleSubmit} className="flex flex-col gap-4 relative z-10">
            <input
              type="text"
              name="name"
              placeholder="Tu nombre"
              value={form.name}
              onChange={handleChange}
              required
              className="input-apple"
            />
            <input
              type="email"
              name="email"
              placeholder="Tu email"
              value={form.email}
              onChange={handleChange}
              required
              className="input-apple"
            />
            <textarea
              name="message"
              placeholder="Tu mensaje o solicitud"
              value={form.message}
              onChange={handleChange}
              required
              rows={5}
              className="input-apple resize-none"
            />
            <Button variant="primary" type="submit" disabled={sending} className="w-full mt-2">
              {sending ? "Enviando solicitud..." : "Enviar mensaje"}
            </Button>
          </form>

          {status.message && (
            <motion.div
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-5 text-center relative z-10"
            >
              <p
                className={`text-sm leading-relaxed ${
                  status.type === "success" ? "text-[#30d158]" : "text-[#ff453a]"
                }`}
              >
                {status.message}
              </p>
            </motion.div>
          )}

          <div className="flex justify-center gap-5 mt-10 pt-8 border-t border-white/[0.06] relative z-10">
            <a
              href="mailto:jorgerodriguezperez1997@gmail.com"
              className="group flex flex-col items-center gap-2"
              aria-label="Gmail"
            >
              <span className="w-14 h-14 rounded-full surface-elevated flex items-center justify-center overflow-hidden transition-all duration-300 group-hover:scale-110 border border-white/15 group-hover:border-[#c9a962]/40 shadow-xl">
                <img src="/images/gmail.png" alt="" className="w-full h-full object-cover" />
              </span>
              <span className="text-xs text-[#86868b] group-hover:text-[#f5f5f7] transition-colors">
                Email
              </span>
            </a>
            <a
              href="https://github.com/jorgerzp"
              target="_blank"
              rel="noreferrer"
              className="group flex flex-col items-center gap-2"
              aria-label="GitHub"
            >
              <span className="w-14 h-14 rounded-full surface-elevated flex items-center justify-center overflow-hidden transition-all duration-300 group-hover:scale-110 border border-white/15 group-hover:border-white/35 shadow-xl">
                <img src="/images/github.png" alt="" className="w-full h-full object-cover" />
              </span>
              <span className="text-xs text-[#86868b] group-hover:text-[#f5f5f7] transition-colors">
                GitHub
              </span>
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
