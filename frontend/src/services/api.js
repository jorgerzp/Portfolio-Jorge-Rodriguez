import { projectsData } from "../data/projects.js";

export async function fetchProjects(category = "all") {
  if (!category || category === "all") {
    return projectsData;
  }
  return {
    ...projectsData,
    projects: projectsData.projects.filter((p) => p.category === category),
  };
}

export async function sendContact(data) {
  const accessKey = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY;

  if (!accessKey || accessKey.includes("PEGA_AQUI")) {
    throw new Error("KEY_NOT_CONFIGURED");
  }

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
      message: data.message,
      subject: `Nuevo mensaje de ${data.name} desde tu Portfolio`,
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
