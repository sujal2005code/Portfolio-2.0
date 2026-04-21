import { AnimatePresence, motion } from "framer-motion";
import { Github, Linkedin, Mail } from "lucide-react";
import { useMode } from "@/context/ModeContext";
import { content } from "@/data/content";
import { SectionShell } from "./AboutSection";

export function ContactSection() {
  const { mode } = useMode();
  const c = content[mode];

  return (
    <SectionShell id="contact" eyebrow="05" title={c.sectionTitles.contact}>
      <AnimatePresence mode="wait">
        <motion.div
          key={mode}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.35 }}
          className="grid gap-6 md:grid-cols-[1.2fr_1fr]"
        >
          {/* LEFT PANEL */}
          <div className="hud-corner border border-border bg-card p-6">
            <div className="font-mono text-[11px] uppercase tracking-[0.3em] text-primary">
              {mode === "security" ? "// secure-channel://contact" : "// channel://contact"}
            </div>

            <h3 className="mt-3 text-2xl font-semibold">
              {mode === "security"
                ? "Want to collaborate on security projects?"
                : "Have a project you want to build or improve?"}
            </h3>

            <p className="mt-2 max-w-md text-sm text-muted-foreground">
              {mode === "security"
                ? "Reach out — open to discussing security labs, learning, and collaboration."
                : "Feel free to reach out — happy to talk about projects, DevOps, or learning opportunities."}
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              {/* EMAIL */}
              <a
                href="mailto:sujalmaity1800@gmail.com"
                className="hud-corner inline-flex items-center gap-2 border border-border bg-secondary px-4 py-2 font-mono text-xs uppercase tracking-widest hover:bg-primary hover:text-primary-foreground"
              >
                <Mail className="h-4 w-4" /> sujalmaity1800@gmail.com
              </a>

              {/* GITHUB */}
              <a
                href="https://github.com/sujal2005code"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-border px-4 py-2 font-mono text-xs uppercase tracking-widest hover:bg-secondary"
              >
                <Github className="h-4 w-4" /> GitHub
              </a>

              {/* LINKEDIN */}
              <a
                href="https://www.linkedin.com/in/sujal-maity-402a31341"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-border px-4 py-2 font-mono text-xs uppercase tracking-widest hover:bg-secondary"
              >
                <Linkedin className="h-4 w-4" /> LinkedIn
              </a>
            </div>
          </div>

          {/* RIGHT PANEL (TERMINAL STYLE) */}
          <div className="hud-corner border border-border bg-card p-6 font-mono text-xs leading-relaxed text-muted-foreground">
            <div className="mb-2 text-primary">
              {mode === "security" ? "$ session --init --tls" : "$ ssh sujal@portfolio.dev"}
            </div>

            <div>$ handshake .................. <span className="text-accent">OK</span></div>
            <div>$ identity verified .......... <span className="text-accent">OK</span></div>
            <div>$ encryption: AES-256-GCM .... <span className="text-accent">OK</span></div>
            <div>$ latency .................... 38ms</div>

            <div className="mt-3 text-foreground">
              {mode === "security"
                ? "> ready to collaborate on security labs_"
                : "> ready to discuss projects_"}
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    </SectionShell>
  );
}