import { motion, AnimatePresence } from "framer-motion";
import { useMode } from "@/context/ModeContext";
import { content } from "@/data/content";

export function AboutSection() {
  const { mode } = useMode();
  const c = content[mode];
  return (
    <SectionShell id="about" eyebrow="01" title={c.sectionTitles.about}>
      <AnimatePresence mode="wait">
        <motion.div
          key={mode}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.4 }}
          className="grid gap-8 md:grid-cols-3"
        >
          <p className="md:col-span-2 text-lg leading-relaxed text-muted-foreground">
            {mode === "security"
              ? "I think like an attacker so I can defend like a pro. From building detection pipelines to leading incident response under pressure — I keep adversaries out and customers safe. Calm under fire, ruthless about visibility."
              : "I treat infrastructure as a product: reliable, observable, and easy to evolve. I’ve built platforms used by hundreds of engineers, automating the boring parts so teams can ship fast without breaking things."}
          </p>
          <ul className="space-y-3 font-mono text-sm">
            {(mode === "security"
              ? ["MITRE ATT&CK fluent", "OSCP · CRTP", "On-call lead, Tier 3", "Public CVE researcher"]
              : ["CKA · AWS Pro", "Platform engineering lead", "Open-source maintainer", "On-call architect"]).map(
              (i) => (
                <li key={i} className="flex items-center gap-3 border border-border bg-card/60 px-3 py-2">
                  <span className="h-2 w-2 rounded-full bg-primary" /> {i}
                </li>
              ),
            )}
          </ul>
        </motion.div>
      </AnimatePresence>
    </SectionShell>
  );
}

export function SectionShell({
  id,
  eyebrow,
  title,
  children,
}: {
  id: string;
  eyebrow: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="relative border-b border-border py-24">
      <div className="container mx-auto max-w-6xl px-6">
        <div className="mb-10 flex items-end justify-between">
          <div>
            <div className="font-mono text-[11px] uppercase tracking-[0.4em] text-primary">
              [ {eyebrow} ]
            </div>
            <h2 className="mt-2 text-3xl font-semibold tracking-tight md:text-4xl">{title}</h2>
          </div>
          <div className="hidden h-px flex-1 ml-8 bg-border md:block" />
        </div>
        {children}
      </div>
    </section>
  );
}
