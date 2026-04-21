import { motion, AnimatePresence } from "framer-motion";
import { useMode } from "@/context/ModeContext";
import { content } from "@/data/content";
import { SectionShell } from "./AboutSection";

export function SkillsSection() {
  const { mode } = useMode();
  const c = content[mode];
  return (
    <SectionShell id="skills" eyebrow="03" title={c.sectionTitles.skills}>
      <AnimatePresence mode="wait">
        <motion.div
          key={mode}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.35 }}
          className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
        >
          {c.skills.map((s) => (
            <div key={s.group} className="hud-corner border border-border bg-card p-4">
              <div className="mb-3 flex items-center justify-between font-mono text-[11px] uppercase tracking-widest text-muted-foreground">
                <span>{s.group}</span>
                <span className="text-accent">{s.items.length} modules</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {s.items.map((i) => (
                  <span
                    key={i}
                    className="border border-border bg-background/60 px-2 py-1 font-mono text-xs text-foreground transition-colors hover:border-primary/60 hover:text-primary"
                  >
                    {i}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </motion.div>
      </AnimatePresence>
    </SectionShell>
  );
}

export function ExperienceSection() {
  const { mode } = useMode();
  const c = content[mode];
  return (
    <SectionShell id="experience" eyebrow="04" title={c.sectionTitles.experience}>
      <AnimatePresence mode="wait">
        <motion.ol
          key={mode}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35 }}
          className="relative space-y-4 border-l border-border pl-6"
        >
          {c.experience.map((e, i) => (
            <motion.li
              key={e.year + e.title}
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.35, delay: i * 0.06 }}
              className="relative"
            >
              <span className="absolute -left-[31px] top-2 h-3 w-3 rounded-full border-2 border-primary bg-background" />
              <div className="border border-border bg-card p-4">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-base font-semibold">{e.title}</h3>
                  <span className="font-mono text-xs text-primary">{e.year}</span>
                </div>
                <div className="mt-1 font-mono text-xs text-muted-foreground">
                  {mode === "security" ? "→ " : "@ "}
                  {e.org}
                </div>
              </div>
            </motion.li>
          ))}
        </motion.ol>
      </AnimatePresence>
    </SectionShell>
  );
}
