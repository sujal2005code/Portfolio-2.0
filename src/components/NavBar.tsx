import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useMode } from "@/context/ModeContext";
import { content } from "@/data/content";
import { ModeToggleButton } from "./ModeToggleButton";

const SECTIONS = [
  { id: "hero", idx: 0 },
  { id: "about", idx: 1 },
  { id: "projects", idx: 2 },
  { id: "skills", idx: 3 },
  { id: "experience", idx: 4 },
  { id: "contact", idx: 5 },
];

const PREVIEWS = {
  devops: [
    "Operator overview · live telemetry",
    "Background, certs, philosophy",
    "GitOps, observability, migrations",
    "Cloud · containers · IaC · CI/CD",
    "Roles from SRE → Staff DevOps",
    "Open a channel — let’s talk infra",
  ],
  security: [
    "Threat console · live feed",
    "Profile, certs, mindset",
    "Detection, red team, zero-trust",
    "Offensive · defensive · forensics",
    "Incidents from SOC → Principal",
    "Open a secure channel",
  ],
};

export function NavBar() {
  const { mode } = useMode();
  const c = content[mode];
  const [active, setActive] = useState("hero");
  const [hover, setHover] = useState<number | null>(null);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const observers: IntersectionObserver[] = [];
    SECTIONS.forEach((s) => {
      const el = document.getElementById(s.id);
      if (!el) return;
      const obs = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) setActive(s.id);
        },
        { rootMargin: "-40% 0px -55% 0px" },
      );
      obs.observe(el);
      observers.push(obs);
    });
    return () => observers.forEach((o) => o.disconnect());
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all ${
        scrolled ? "border-b border-border bg-background/80 backdrop-blur-xl" : "bg-transparent"
      }`}
    >
      <div className="container mx-auto flex max-w-6xl items-center justify-between gap-4 px-6 py-3">
        <a href="#hero" className="flex items-center gap-2 font-mono text-sm">
          <span className="inline-block h-2.5 w-2.5 animate-pulse rounded-full bg-primary" />
          <span className="font-semibold tracking-widest">MERCER</span>
          <AnimatePresence mode="wait">
            <motion.span
              key={mode}
              initial={{ opacity: 0, x: -4 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 4 }}
              transition={{ duration: 0.25 }}
              className="text-muted-foreground"
            >
              / {mode}
            </motion.span>
          </AnimatePresence>
        </a>

        <nav className="hidden items-center gap-1 md:flex">
          {SECTIONS.map((s, i) => {
            const label = c.nav[i];
            const isActive = active === s.id;
            return (
              <div
                key={s.id}
                className="relative"
                onMouseEnter={() => setHover(i)}
                onMouseLeave={() => setHover(null)}
              >
                <a
                  href={`#${s.id}`}
                  className={`px-3 py-2 font-mono text-xs uppercase tracking-widest transition-colors ${
                    isActive ? "text-primary" : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {String(i).padStart(2, "0")} · {label}
                </a>
                <AnimatePresence>
                  {hover === i && (
                    <motion.div
                      initial={{ opacity: 0, y: -4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -4 }}
                      transition={{ duration: 0.15 }}
                      className="absolute left-1/2 top-full z-50 mt-2 w-56 -translate-x-1/2 border border-border bg-popover p-3 text-xs text-popover-foreground shadow-xl ring-glow"
                    >
                      <div className="font-mono text-[10px] uppercase tracking-widest text-primary">
                        preview · {label}
                      </div>
                      <div className="mt-1 text-muted-foreground">{PREVIEWS[mode][i]}</div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </nav>

        <ModeToggleButton />
      </div>
    </header>
  );
}
