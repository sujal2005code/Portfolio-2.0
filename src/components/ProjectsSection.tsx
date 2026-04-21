import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { useMode } from "@/context/ModeContext";
import { content } from "@/data/content";
import { SectionShell } from "./AboutSection";

export function ProjectsSection() {
  const { mode } = useMode();
  const c = content[mode];
  return (
    <SectionShell id="projects" eyebrow="02" title={c.sectionTitles.projects}>
      <AnimatePresence mode="wait">
        <motion.div
          key={mode}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35 }}
          className="grid gap-5 md:grid-cols-3"
        >
          {c.projects.map((p, i) => (
            <motion.article
              key={p.title}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              whileHover={{ y: -4 }}
              className="hud-corner glitch-on-hover group relative flex h-full flex-col border border-border bg-card p-5 transition-colors hover:border-primary/60 hover:ring-glow"
            >
              <div className="mb-3 flex items-start justify-between">
                <div className="font-mono text-[10px] uppercase tracking-widest text-primary">
                  {mode === "security" ? "OP-" : "DEP-"}
                  {String(i + 1).padStart(3, "0")}
                </div>
                <ArrowUpRight className="h-4 w-4 text-muted-foreground transition-colors group-hover:text-primary" />
              </div>
              <h3 className="text-lg font-semibold">{p.title}</h3>
              <div className="mt-1 font-mono text-xs text-muted-foreground">{p.tag}</div>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">{p.desc}</p>
              <div className="mt-4 flex items-center justify-between border-t border-border pt-3 font-mono text-xs">
                <span className="text-accent">{p.stat}</span>
                <span className="text-muted-foreground">
                  {mode === "security" ? "status: contained" : "status: live"}
                </span>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </AnimatePresence>
    </SectionShell>
  );
}
