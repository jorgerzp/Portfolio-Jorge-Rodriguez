import { motion, useScroll, useSpring, useTransform } from "framer-motion";

export default function Background() {
  const { scrollY } = useScroll();
  const smoothScrollY = useSpring(scrollY, {
    stiffness: 90,
    damping: 32,
    mass: 0.28,
    restDelta: 0.001,
  });
  const parallaxY = useTransform(smoothScrollY, [0, 1200], [0, 160]);

  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden noise">
      <motion.div className="absolute inset-0" style={{ y: parallaxY }}>
        <motion.div
          className="absolute inset-[-12%] bg-cover bg-center bg-no-repeat will-change-transform"
          style={{
            backgroundImage: "url(/images/imagenfondo.png)",
            filter: "brightness(0.38) saturate(0.75)",
          }}
          initial={{ scale: 1.1, opacity: 0 }}
          animate={{
            opacity: 1,
            scale: [1.06, 1.12, 1.08, 1.11, 1.06],
            x: ["0%", "-1.2%", "0.9%", "-0.6%", "0%"],
            y: ["0%", "0.6%", "-0.5%", "0.35%", "0%"],
          }}
          transition={{
            opacity: { duration: 1.8, ease: "easeOut" },
            scale: { duration: 38, repeat: Infinity, ease: "easeInOut" },
            x: { duration: 38, repeat: Infinity, ease: "easeInOut" },
            y: { duration: 38, repeat: Infinity, ease: "easeInOut" },
          }}
        />
      </motion.div>

      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 80% 50% at 50% -10%, rgba(120,120,128,0.15), transparent 55%), radial-gradient(ellipse 60% 40% at 100% 100%, rgba(201,169,98,0.06), transparent 50%), linear-gradient(180deg, #000 0%, transparent 30%, transparent 70%, #000 100%)",
        }}
      />

      <motion.div
        className="absolute inset-0 opacity-30"
        animate={{
          background: [
            "radial-gradient(circle at 30% 20%, rgba(255,255,255,0.05) 0%, transparent 40%)",
            "radial-gradient(circle at 70% 60%, rgba(255,255,255,0.08) 0%, transparent 45%)",
            "radial-gradient(circle at 30% 20%, rgba(255,255,255,0.05) 0%, transparent 40%)",
          ],
        }}
        transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
      />
    </div>
  );
}
