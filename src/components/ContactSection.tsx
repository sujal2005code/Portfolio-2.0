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
          <div className="hud-corner border border-border bg-card p-6">
            <div className="font-mono text-[11px] uppercase tracking-[0.3em] text-primary">
              {mode === "security" ? "// secure-channel://contact" : "// channel://contact"}
            </div>
            <h3 className="mt-3 text-2xl font-semibold">
              {mode === "security"
                ? "Need an extra set of eyes on your stack?"
                : "Have a platform that needs to scale?"}
            </h3>
            <p className="mt-2 max-w-md text-sm text-muted-foreground">
              {mode === "security"
                ? "Open a secure channel — I respond to every legitimate inquiry within 24 hours."
                : "Drop a message — happy to talk infra, reliability, or developer experience."}
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href="mailto:hello@example.com"
                className="hud-corner inline-flex items-center gap-2 border border-border bg-secondary px-4 py-2 font-mono text-xs uppercase tracking-widest hover:bg-primary hover:text-primary-foreground"
              >
                <Mail className="h-4 w-4" /> hello@example.com
              </a>
              <a
                href="#"
                className="inline-flex items-center gap-2 border border-border px-4 py-2 font-mono text-xs uppercase tracking-widest hover:bg-secondary"
              >
                <Github className="h-4 w-4" /> GitHub
              </a>
              <a
                href="#"
                className="inline-flex items-center gap-2 border border-border px-4 py-2 font-mono text-xs uppercase tracking-widest hover:bg-secondary"
              >
                <Linkedin className="h-4 w-4" /> LinkedIn
              </a>
            </div>
          </div>

          <div className="hud-corner border border-border bg-card p-6 font-mono text-xs leading-relaxed text-muted-foreground">
            <div className="mb-2 text-primary">
              {mode === "security" ? "$ session --init --tls" : "$ ssh ops@mercer.dev"}
            </div>
            <div>$ handshake .................. <span className="text-accent">OK</span></div>
            <div>$ identity verified .......... <span className="text-accent">OK</span></div>
            <div>$ encryption: AES-256-GCM ....  <span className="text-accent">OK</span></div>
            <div>$ latency .................... 38ms</div>
            <div className="mt-3 text-foreground">
              {mode === "security"
                ? "> ready to receive briefing_"
                : "> ready to receive request_"}
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    </SectionShell>
  );
}
