# Portfolio — Jorge Rodríguez Pérez

SPA con **React (Vite)** + **Tailwind** + **Framer Motion** + **Lenis**, y API en **Node/Express** (`backend/`).

## Requisitos

- Node.js 20+
- npm

## Desarrollo

```bash
# API (terminal 1)
cd backend
npm install
npm run dev

# Frontend (terminal 2)
cd frontend
npm install
npm run dev
```

Abre [http://localhost:5173](http://localhost:5173) (el proxy de Vite reenvía `/api` al backend en el puerto 5000).

## Enlace con GitHub

Repositorio: [github.com/jorgerzp/Portfolio-Jorge-Rodriguez](https://github.com/jorgerzp/Portfolio-Jorge-Rodriguez)

Si aún no has inicializado git en esta carpeta:

```powershell
cd $HOME\Desktop\PORTFOLIO
git init
git branch -M main
git remote add origin https://github.com/jorgerzp/Portfolio-Jorge-Rodriguez.git
git add .
git status
git commit -m "Portfolio React + Express: migración desde HTML estático"
git push -u origin main
```

Si el remoto ya tiene commits (p. ej. README creado en GitHub), antes del primer push:

```powershell
git pull origin main --rebase
# resuelve conflictos si los hay, luego:
git push -u origin main
```

No subas archivos `.env` con credenciales; usa `.env.example` como plantilla.
