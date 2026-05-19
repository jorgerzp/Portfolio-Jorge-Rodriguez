import nodemailer from "nodemailer";

function createTransporter() {
  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS } = process.env;
  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS) return null;

  return nodemailer.createTransport({
    host: SMTP_HOST,
    port: Number(SMTP_PORT) || 587,
    secure: Number(SMTP_PORT) === 465,
    auth: { user: SMTP_USER, pass: SMTP_PASS },
  });
}

export async function sendContact(req, res) {
  const { name, email, message } = req.body;

  if (!name?.trim() || !email?.trim() || !message?.trim()) {
    return res.status(400).json({ message: "Todos los campos son obligatorios." });
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return res.status(400).json({ message: "El correo electrónico no es válido." });
  }

  const payload = {
    name: name.trim(),
    email: email.trim(),
    message: message.trim(),
    receivedAt: new Date().toISOString(),
  };

  const transporter = createTransporter();
  const to = process.env.CONTACT_TO || "jorgerodriguezperez1997@gmail.com";

  if (!transporter) {
    console.log("[CONTACT] Mensaje recibido (modo desarrollo — sin SMTP):", payload);
    return res.status(200).json({
      message: "Mensaje recibido correctamente. (Modo desarrollo: configura SMTP en .env para enviar email real)",
    });
  }

  try {
    await transporter.sendMail({
      from: `"Portfolio Contact" <${process.env.SMTP_USER}>`,
      to,
      replyTo: payload.email,
      subject: `Portfolio — Mensaje de ${payload.name}`,
      text: `Nombre: ${payload.name}\nEmail: ${payload.email}\n\nMensaje:\n${payload.message}`,
      html: `
        <h2>Nuevo mensaje desde el portfolio</h2>
        <p><strong>Nombre:</strong> ${payload.name}</p>
        <p><strong>Email:</strong> ${payload.email}</p>
        <p><strong>Mensaje:</strong></p>
        <p>${payload.message.replace(/\n/g, "<br>")}</p>
      `,
    });

    res.json({ message: "¡Mensaje enviado! Te responderé pronto." });
  } catch (error) {
    console.error("Error sending email:", error);
    res.status(500).json({ message: "No se pudo enviar el mensaje. Inténtalo más tarde." });
  }
}
