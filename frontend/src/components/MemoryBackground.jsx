export default function MemoryBackground({ children }) {
  return (
    <div className="relative min-h-screen overflow-hidden bg-black text-white">
      <div className="memory-background absolute inset-0 -z-10" aria-hidden="true" />
      <div className="memory-grain absolute inset-0 -z-10" aria-hidden="true" />
      <div className="memory-overlay absolute inset-0 -z-10" aria-hidden="true" />
      {children}
    </div>
  )
}
