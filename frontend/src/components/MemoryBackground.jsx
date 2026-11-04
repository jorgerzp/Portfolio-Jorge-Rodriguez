export default function MemoryBackground({ children }) {
  return (
    <div className="relative min-h-screen overflow-hidden bg-[#070709] text-white">
      {/* ─── High-Performance Aerodynamic Metallic Rings (Image 1 Reference) ─── */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden select-none" aria-hidden="true">
        {/* Subtle Ambient Radial Lighting Blooms (Hardware Accelerated) */}
        <div
          className="absolute top-[6%] right-[-5%] w-[450px] sm:w-[600px] h-[450px] sm:h-[600px] rounded-full pointer-events-none opacity-25 blur-[70px]"
          style={{
            background: "radial-gradient(circle, rgba(201, 169, 98, 0.3) 0%, rgba(217, 119, 6, 0.12) 40%, transparent 70%)",
            transform: "translate3d(0, 0, 0)",
          }}
        />
        <div
          className="absolute top-[48%] left-[-8%] w-[500px] sm:w-[650px] h-[500px] sm:h-[650px] rounded-full pointer-events-none opacity-20 blur-[80px]"
          style={{
            background: "radial-gradient(circle, rgba(10, 132, 255, 0.2) 0%, rgba(201, 169, 98, 0.1) 45%, transparent 70%)",
            transform: "translate3d(0, 0, 0)",
          }}
        />
        <div
          className="absolute top-[80%] right-[2%] w-[400px] sm:w-[500px] h-[400px] sm:h-[500px] rounded-full pointer-events-none opacity-20 blur-[75px]"
          style={{
            background: "radial-gradient(circle, rgba(201, 169, 98, 0.25) 0%, transparent 70%)",
            transform: "translate3d(0, 0, 0)",
          }}
        />

        {/* ─── Upper Metallic Ring / Torus (Exact Image 1 Geometry) ─── */}
        <div
          className="absolute top-[1%] right-[-18%] sm:right-[-6%] w-[520px] sm:w-[820px] h-[520px] sm:h-[820px] opacity-85"
          style={{
            animation: "floatRingSlow 22s ease-in-out infinite alternate",
            transform: "translate3d(0, 0, 0)",
            willChange: "transform",
          }}
        >
          <svg viewBox="0 0 800 800" className="w-full h-full" fill="none">
            <defs>
              {/* Dark Obsidian Torus Body */}
              <radialGradient id="ring-obsidian-1" cx="42%" cy="38%" r="58%">
                <stop offset="0%" stopColor="#1e2028" />
                <stop offset="30%" stopColor="#111318" />
                <stop offset="65%" stopColor="#08090c" />
                <stop offset="100%" stopColor="#030304" />
              </radialGradient>

              {/* Warm Amber / Copper Specular Rim */}
              <linearGradient id="ring-amber-rim" x1="15%" y1="15%" x2="75%" y2="85%">
                <stop offset="0%" stopColor="#fde68a" stopOpacity="0.95" />
                <stop offset="20%" stopColor="#f59e0b" stopOpacity="0.9" />
                <stop offset="45%" stopColor="#d97706" stopOpacity="0.75" />
                <stop offset="70%" stopColor="#92400e" stopOpacity="0.3" />
                <stop offset="100%" stopColor="#000000" stopOpacity="0" />
              </linearGradient>

              {/* Sharp Silvery Outer Highlight */}
              <linearGradient id="ring-silver-rim" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#ffffff" stopOpacity="0.65" />
                <stop offset="25%" stopColor="#cbd5e1" stopOpacity="0.3" />
                <stop offset="60%" stopColor="#475569" stopOpacity="0.1" />
                <stop offset="100%" stopColor="#000000" stopOpacity="0" />
              </linearGradient>
            </defs>

            {/* Main Sweeping Torus Body */}
            <circle
              cx="400"
              cy="400"
              r="340"
              fill="url(#ring-obsidian-1)"
              stroke="url(#ring-silver-rim)"
              strokeWidth="1.5"
            />

            {/* Inner Ring Opening (Center Hole) */}
            <circle
              cx="400"
              cy="400"
              r="225"
              fill="#070709"
              stroke="url(#ring-amber-rim)"
              strokeWidth="4"
            />

            {/* Glowing Inner Amber Crescent (Image 1 Lighting Glint) */}
            <path
              d="M 230 400 A 170 170 0 0 1 400 230"
              stroke="#fbbf24"
              strokeWidth="5"
              strokeLinecap="round"
              className="opacity-80 blur-[2px]"
            />
            <path
              d="M 235 400 A 165 165 0 0 1 400 235"
              stroke="#fef08a"
              strokeWidth="2"
              strokeLinecap="round"
            />

            {/* Outer Concentric Precision Orbital Ring */}
            <circle
              cx="400"
              cy="400"
              r="380"
              stroke="rgba(255, 255, 255, 0.08)"
              strokeWidth="1"
              strokeDasharray="4 8"
            />
          </svg>
        </div>

        {/* ─── Lower-Left Metallic Ring / Torus ─── */}
        <div
          className="absolute top-[48%] left-[-20%] sm:left-[-8%] w-[480px] sm:w-[750px] h-[480px] sm:h-[750px] opacity-75"
          style={{
            animation: "floatRingReverse 26s ease-in-out infinite alternate",
            transform: "translate3d(0, 0, 0)",
            willChange: "transform",
          }}
        >
          <svg viewBox="0 0 800 800" className="w-full h-full" fill="none">
            <defs>
              <radialGradient id="ring-obsidian-2" cx="48%" cy="42%" r="55%">
                <stop offset="0%" stopColor="#1a1c24" />
                <stop offset="35%" stopColor="#0f1116" />
                <stop offset="75%" stopColor="#07080b" />
              </radialGradient>
              <linearGradient id="ring-cyan-ice" x1="100%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.6" />
                <stop offset="30%" stopColor="#818cf8" stopOpacity="0.35" />
                <stop offset="65%" stopColor="#c9a962" stopOpacity="0.3" />
                <stop offset="100%" stopColor="#000000" stopOpacity="0" />
              </linearGradient>
            </defs>

            {/* Torus Body */}
            <circle
              cx="400"
              cy="400"
              r="320"
              fill="url(#ring-obsidian-2)"
              stroke="url(#ring-cyan-ice)"
              strokeWidth="1.5"
            />

            {/* Inner Ring Opening */}
            <circle
              cx="400"
              cy="400"
              r="215"
              fill="#070709"
              stroke="rgba(201, 169, 98, 0.4)"
              strokeWidth="3"
            />

            {/* Glowing Accent Arc */}
            <path
              d="M 400 185 A 215 215 0 0 1 615 400"
              stroke="#c9a962"
              strokeWidth="4"
              strokeLinecap="round"
              className="opacity-75 blur-[1.5px]"
            />
            <path
              d="M 400 185 A 215 215 0 0 1 615 400"
              stroke="#fef08a"
              strokeWidth="1.5"
              strokeLinecap="round"
            />

            {/* Concentric Precision Orbit Track */}
            <circle
              cx="400"
              cy="400"
              r="360"
              stroke="rgba(255, 255, 255, 0.06)"
              strokeWidth="1"
              strokeDasharray="6 10"
            />
          </svg>
        </div>

        {/* ─── Bottom Ambient Sweeping Ring Track ─── */}
        <div
          className="absolute bottom-[-8%] right-[-10%] sm:right-[6%] w-[400px] sm:w-[620px] h-[400px] sm:h-[620px] opacity-60"
          style={{
            animation: "floatRingSlow 30s ease-in-out infinite alternate",
            transform: "translate3d(0, 0, 0)",
            willChange: "transform",
          }}
        >
          <svg viewBox="0 0 600 600" className="w-full h-full" fill="none">
            <circle
              cx="300"
              cy="300"
              r="260"
              stroke="url(#ring-amber-rim)"
              strokeWidth="2"
              strokeDasharray="160 40"
              className="opacity-60"
            />
            <circle
              cx="300"
              cy="300"
              r="290"
              stroke="rgba(255, 255, 255, 0.08)"
              strokeWidth="1"
            />
          </svg>
        </div>
      </div>

      {children}
    </div>
  );
}
