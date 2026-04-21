import { motion, AnimatePresence } from "framer-motion";
import { useMode } from "@/context/ModeContext";

export function TransitionOverlay() {
  const { isTransitioning, mode } = useMode();
  // Target mode (the one we're switching TO)
  const target = mode === "devops" ? "security" : "devops";
  const accent = target === "security" ? "oklch(0.62 0.24 25)" : "oklch(0.72 0.16 220)";

  return (
    <AnimatePresence>
      {isTransitioning && (
        <motion.div
          className="pointer-events-none fixed inset-0 z-[100] overflow-hidden"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
        >
          {/* dim + blur */}
          <motion.div
            className="absolute inset-0 backdrop-blur-md"
            style={{ background: "oklch(0 0 0 / 0.55)" }}
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, 1, 1, 0] }}
            transition={{ duration: 1.4, times: [0, 0.2, 0.85, 1] }}
          />

          {/* radial pulse */}
          <motion.div
            className="absolute left-1/2 top-1/2 rounded-full"
            style={{ border: `2px solid ${accent}`, boxShadow: `0 0 80px ${accent}` }}
            initial={{ width: 0, height: 0, x: "-50%", y: "-50%", opacity: 0 }}
            animate={{
              width: ["0px", "120vmax"],
              height: ["0px", "120vmax"],
              opacity: [0, 0.9, 0],
            }}
            transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
          />

          {/* scanning line */}
          <motion.div
            className="absolute inset-x-0 h-[2px]"
            style={{ background: accent, boxShadow: `0 0 24px ${accent}` }}
            initial={{ top: "-2px", opacity: 0 }}
            animate={{ top: ["0%", "100%"], opacity: [0, 1, 1, 0] }}
            transition={{ duration: 1.0, delay: 0.25, ease: "easeInOut" }}
          />

          {/* HUD grid */}
          <motion.div
            className="absolute inset-0 grid-bg"
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, 0.8, 0] }}
            transition={{ duration: 1.2, times: [0, 0.5, 1], delay: 0.2 }}
          />

          {/* status text */}
          <motion.div
            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 font-mono text-xs uppercase tracking-[0.4em]"
            style={{ color: accent }}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: [0, 1, 1, 0], y: 0 }}
            transition={{ duration: 1.2, delay: 0.3 }}
          >
            <div className="flex items-center gap-3">
              <span className="h-2 w-2 animate-pulse rounded-full" style={{ background: accent }} />
              Scanning · Initializing {target === "security" ? "Defense Grid" : "Pipeline"} ·{" "}
              {target.toUpperCase()}
            </div>
          </motion.div>

          {/* final glitch snap */}
          <motion.div
            className="absolute inset-0"
            style={{ background: accent, mixBlendMode: "overlay" }}
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, 0, 0.4, 0] }}
            transition={{ duration: 0.25, delay: 1.15 }}
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
