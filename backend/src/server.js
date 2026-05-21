import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import projectsRouter from "./routes/projects.js";
import contactRouter from "./routes/contact.js";
import { generateAllScreenshots } from "./utils/screenshot.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;
const CLIENT_URL = process.env.CLIENT_URL || "http://localhost:5173";

app.use(
  cors({
    origin: [CLIENT_URL, "http://localhost:5173", "http://localhost:5174", "http://localhost:5175", "http://127.0.0.1:5173"],
    methods: ["GET", "POST"],
  })
);
app.use(express.json());

app.get("/api/health", (_req, res) => {
  res.json({ status: "ok", message: "Portfolio API running" });
});

app.use("/api/projects", projectsRouter);
app.use("/api/contact", contactRouter);

app.use((_req, res) => {
  res.status(404).json({ message: "Ruta no encontrada" });
});

app.listen(PORT, () => {
  console.log(`API portfolio → http://localhost:${PORT}`);
  
  // Generar screenshots de proyectos
  generateAllScreenshots().catch(err => {
    console.error('Error generating screenshots:', err);
  });
});
