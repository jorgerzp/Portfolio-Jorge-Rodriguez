const API_BASE = import.meta.env.VITE_API_URL || "";

export async function fetchProjects(category = "all") {
  const query = category !== "all" ? `?category=${category}` : "";
  const res = await fetch(`${API_BASE}/api/projects${query}`);
  if (!res.ok) throw new Error("Error al cargar proyectos");
  return res.json();
}

export async function sendContact(data) {
  const res = await fetch(`${API_BASE}/api/contact`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  const json = await res.json();
  if (!res.ok) throw new Error(json.message || "Error al enviar");
  return json;
}
