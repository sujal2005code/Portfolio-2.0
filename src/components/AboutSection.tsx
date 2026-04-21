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
              ? "I approach security by understanding how systems can be tested and protected in controlled environments. I’ve worked on hands-on labs involving network scanning, traffic analysis, and firewall configuration."
              : "I build and experiment with cloud infrastructure and CI/CD pipelines using AWS free tier and open-source tools. Focused on understanding how systems scale, deploy, and stay reliable."}
          </p>
          <ul className="space-y-3 font-mono text-sm">
            {(mode === "security"
              ? [
                  "Network Security Basics",
                  "TryHackMe Learner",
                  "pfSense Lab Builder",
                  "Blue Team Beginner",
                ]
              : [
                  "AWS Free Tier Projects",
                  "Docker (Basic)",
                  "CI/CD with GitHub Actions",
                  "Linux & Networking Learner",
                ]).map(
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
