import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";
import { Activity, ShieldAlert } from "lucide-react";
import { useMode } from "@/context/ModeContext";
import { content } from "@/data/content";
import { ModeToggleButton } from "./ModeToggleButton";

const fade = {
  initial: { opacity: 0, y: 8 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -8 },
  transition: { duration: 0.4 },
};

export function HeroSection() {
  const { mode } = useMode();
  const c = content[mode];
  const Icon = mode === "security" ? ShieldAlert : Activity;

  return (
    <section
      id="hero"
      className="relative isolate flex min-h-[100svh] items-center overflow-hidden border-b border-border"
    >
      <div className="absolute inset-0 grid-bg opacity-70" />
      {mode === "security" && <div className="absolute inset-0 scanlines opacity-30" />}
      <div
        className="absolute -top-32 left-1/2 h-[480px] w-[480px] -translate-x-1/2 rounded-full opacity-40 blur-3xl"
        style={{ background: "var(--color-glow)" }}
      />

      <div className="container relative mx-auto grid max-w-6xl gap-10 px-6 py-24 md:grid-cols-[1.4fr_1fr] md:items-center">
        <AnimatePresence mode="wait">
          <motion.div key={mode} {...fade} className="space-y-6">
            <div className="inline-flex items-center gap-2 border border-border bg-card/60 px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.3em] text-muted-foreground backdrop-blur">
              <Icon className="h-3.5 w-3.5 text-primary" />
              {mode === "security" ? "Security Console · Online" : "Pipeline Status · Healthy"}
            </div>
            <h1 className="text-balance text-5xl font-semibold leading-[1.05] tracking-tight md:text-7xl">
              {c.name}
              <span className="block text-primary text-glow">{c.role}</span>
            </h1>
            <p className="max-w-xl text-balance text-lg text-muted-foreground md:text-xl">
              {c.tagline}
            </p>
            <p className="max-w-xl text-sm leading-relaxed text-muted-foreground/90 md:text-base">
              {c.description}
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <ModeToggleButton />
              <a
                href="#projects"
                className="hud-corner inline-flex items-center gap-2 border border-border bg-transparent px-4 py-2 font-mono text-xs uppercase tracking-widest text-foreground transition-colors hover:bg-secondary"
              >
                {c.cta}
              </a>
            </div>
          </motion.div>
        </AnimatePresence>

        <MetricsPanel />
      </div>
    </section>
  );
}

function MetricsPanel() {
  const { mode } = useMode();
  const c = content[mode];

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={mode}
        {...fade}
        className="hud-corner relative border border-border bg-card/70 p-5 ring-glow backdrop-blur"
      >
        <div className="mb-4 flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.25em] text-muted-foreground">
          <span>{mode === "security" ? "Threat Telemetry" : "System Telemetry"}</span>
          <span className="flex items-center gap-1.5">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-accent" /> live
          </span>
        </div>
        <div className="grid grid-cols-2 gap-4">
          {c.metrics.map((m) => (
            <AnimatedMetric key={m.label} label={m.label} value={m.value} />
          ))}
        </div>
        <LogTicker />
      </motion.div>
    </AnimatePresence>
  );
}

function AnimatedMetric({ label, value }: { label: string; value: string }) {
  const [display, setDisplay] = useState(value);
  useEffect(() => {
    let raf = 0;
    const i = window.setInterval(() => {
      // Subtle flicker on the trailing digits
      const chars = value.split("");
      const idx = Math.floor(Math.random() * chars.length);
      if (/\d/.test(chars[idx])) {
        const orig = chars[idx];
        chars[idx] = String(Math.floor(Math.random() * 10));
        setDisplay(chars.join(""));
        raf = window.setTimeout(() => setDisplay(value), 90) as unknown as number;
      }
    }, 1800);
    return () => {
      window.clearInterval(i);
      window.clearTimeout(raf);
    };
  }, [value]);
  return (
    <div className="border border-border/70 bg-background/40 p-3">
      <div className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
        {label}
      </div>
      <div className="mt-1 font-mono text-2xl font-semibold text-primary text-glow">{display}</div>
    </div>
  );
}

function LogTicker() {
  const { mode } = useMode();
  const lines =
    mode === "security"
      ? [
          "[INFO ] EDR agent heartbeat OK · node-04",
          "[WARN ] suspicious lsass access blocked",
          "[INFO ] sigma rule 0xA12 triggered → contained",
          "[INFO ] firewall policy reload · 184 rules",
          "[ALERT] brute-force burst from 185.* · banned",
          "[INFO ] threat intel feed sync complete",
        ]
      : [
          "[INFO ] argo sync · prod-eu-west-1 · OK",
          "[INFO ] deploy api@v2.41.3 · 0 errors",
          "[INFO ] hpa scaled web 6→9 · cpu 71%",
          "[INFO ] terraform plan · no changes",
          "[INFO ] backup snapshot rds-orders OK",
          "[INFO ] canary traffic shifted 25%→50%",
        ];
  return (
    <div className="mt-4 h-24 overflow-hidden border border-border/70 bg-background/40 p-2 font-mono text-[11px] leading-relaxed text-muted-foreground">
      <div className="animate-ticker space-y-0.5">
        {[...lines, ...lines].map((l, i) => (
          <div key={i} className="whitespace-nowrap">
            <span className="text-accent">{">"}</span> {l}
          </div>
        ))}
      </div>
    </div>
  );
}
