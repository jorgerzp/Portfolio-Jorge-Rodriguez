import { projectsData } from "../data/projects.js";

export async function fetchProjects(category = "all") {
  if (!category || category === "all") {
    return projectsData;
  }
  return {
    ...projectsData,
    projects: projectsData.projects.filter(
      (p) => p.category === category || p.secondaryCategory === category
    ),
  };
}

export async function sendContact(data) {
  const accessKey =
    import.meta.env.VITE_WEB3FORMS_ACCESS_KEY || "99df2d06-25e0-4324-92b7-ddcbbdf9f5f9";

  const response = await fetch("https://api.web3forms.com/submit", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Accept": "application/json",
    },
    body: JSON.stringify({
      access_key: accessKey,
      name: data.name,
      email: data.email,
      replyto: data.email,
      message: data.message,
      subject: `Nueva solicitud de contacto de ${data.name} - Portfolio`,
      from_name: "Portfolio Jorge Rodríguez",
    }),
  });

  const result = await response.json().catch(() => ({}));

  if (!response.ok || !result.success) {
    throw new Error(result.message || "Error al enviar el mensaje.");
  }

  return {
    success: true,
    message: "¡Mensaje enviado con éxito! Te responderé lo antes posible.",
  };
}
