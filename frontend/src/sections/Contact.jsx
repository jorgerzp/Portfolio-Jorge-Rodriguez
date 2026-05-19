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
      setStatus({ type: "error", message: err.message });
    } finally {
      setSending(false);
    }
  };

  return (
    <section id="contact" className="snap-section relative z-10 section-padding pb-40">
      <div className="max-w-md mx-auto">
        <SectionHeader
          tag="Contacto"
          title="Hablemos."
          subtitle="Cuéntame tu idea y te responderé lo antes posible."
          align="center"
        />

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="surface rounded-[28px] p-8 md:p-10"
        >
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <input
              type="text"
              name="name"
              placeholder="Nombre"
              value={form.name}
              onChange={handleChange}
              required
              className="input-apple"
            />
            <input
              type="email"
              name="email"
              placeholder="Correo electrónico"
              value={form.email}
              onChange={handleChange}
              required
              className="input-apple"
            />
            <textarea
              name="message"
              placeholder="Mensaje"
              value={form.message}
              onChange={handleChange}
              required
              rows={5}
              className="input-apple resize-none"
            />
            <Button variant="primary" type="submit" disabled={sending} className="w-full mt-2">
              {sending ? "Enviando…" : "Enviar mensaje"}
            </Button>
          </form>

          {status.message && (
            <motion.p
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              className={`mt-5 text-center text-sm ${
                status.type === "success" ? "text-[#30d158]" : "text-[#ff453a]"
              }`}
            >
              {status.message}
            </motion.p>
          )}

          <div className="flex justify-center gap-5 mt-10 pt-8 border-t border-white/[0.06]">
            <a
              href="mailto:jorgerodriguezperez1997@gmail.com"
              className="group flex flex-col items-center gap-2"
              aria-label="Gmail"
            >
              <span className="w-14 h-14 rounded-full surface-elevated flex items-center justify-center overflow-hidden transition-transform duration-300 group-hover:scale-105 ring-1 ring-white/[0.08]">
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
              <span className="w-14 h-14 rounded-full surface-elevated flex items-center justify-center overflow-hidden transition-transform duration-300 group-hover:scale-105 ring-1 ring-white/[0.08]">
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
