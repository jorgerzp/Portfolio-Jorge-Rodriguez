import { readFile } from "fs/promises";
import { fileURLToPath } from "url";
import { dirname, join } from "path";

const __dirname = dirname(fileURLToPath(import.meta.url));
const dataPath = join(__dirname, "../data/projects.json");

export async function getProjects(req, res) {
  try {
    const raw = await readFile(dataPath, "utf-8");
    const data = JSON.parse(raw);
    const { category } = req.query;

    if (category && category !== "all") {
      data.projects = data.projects.filter((p) => p.category === category);
    }

    res.json(data);
  } catch (error) {
    console.error("Error loading projects:", error);
    res.status(500).json({ message: "No se pudieron cargar los proyectos." });
  }
}
