import { motion } from "framer-motion";
import { Shield, Cog } from "lucide-react";
import { useMode } from "@/context/ModeContext";

export function ModeToggleButton() {
  const { mode, toggleMode, isTransitioning } = useMode();
  const next = mode === "devops" ? "security" : "devops";

  return (
    <motion.button
      onClick={toggleMode}
      disabled={isTransitioning}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className="hud-corner group relative inline-flex items-center gap-2 border border-border bg-card px-4 py-2 font-mono text-xs uppercase tracking-widest text-foreground ring-glow transition-colors hover:bg-secondary disabled:opacity-60"
    >
      {next === "security" ? (
        <Shield className="h-4 w-4 text-primary" />
      ) : (
        <Cog className="h-4 w-4 text-primary" />
      )}
      <span>Enter {next === "security" ? "Security" : "DevOps"} Mode</span>
      <span className="ml-1 inline-block h-1.5 w-1.5 animate-pulse rounded-full bg-primary" />
    </motion.button>
  );
}
