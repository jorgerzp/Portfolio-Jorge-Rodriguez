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
  // Simulación de envío directo (sin necesidad de servidor backend)
  await new Promise((resolve) => setTimeout(resolve, 600));
  console.log("Mensaje de contacto:", data);
  return {
    success: true,
    message: "¡Mensaje recibido! Te responderé lo antes posible.",
  };
}

