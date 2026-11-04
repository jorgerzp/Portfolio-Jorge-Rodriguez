"use client"

import { PulsingBorder, MeshGradient } from "@paper-design/shaders-react"
import { motion } from "framer-motion"
import { useEffect, useRef, useState } from "react"

export default function ShaderBackground({ children }) {
  const containerRef = useRef(null)
  const [isVisible, setIsVisible] = useState(true)

  // Pause WebGL rendering when scrolled out of view to eliminate GPU load and scroll lag
  useEffect(() => {
    const el = containerRef.current
    if (!el) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting)
      },
      { rootMargin: "200px" }
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <div ref={containerRef} className="min-h-screen w-full relative overflow-hidden bg-black">
      {/* Background Shaders (only active when Hero is visible) */}
      {isVisible && (
        <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
          <MeshGradient
            className="absolute inset-0 w-full h-full"
            colors={["#000000", "#8B4513", "#ffffff", "#3E2723", "#5D4037"]}
            speed={0.3}
          />
          <MeshGradient
            className="absolute inset-0 w-full h-full opacity-60"
            colors={["#000000", "#ffffff", "#8B4513", "#000000"]}
            speed={0.2}
            wireframe="true"
          />
        </div>
      )}

      {children}
    </div>
  )
}
