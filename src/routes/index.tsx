import { createFileRoute } from "@tanstack/react-router";
import { ModeProvider } from "@/context/ModeContext";
import { NavBar } from "@/components/NavBar";
import { TransitionOverlay } from "@/components/TransitionOverlay";
import { HeroSection } from "@/components/HeroSection";
import { AboutSection } from "@/components/AboutSection";
import { ProjectsSection } from "@/components/ProjectsSection";
import { SkillsSection, ExperienceSection } from "@/components/SkillsSection";
import { ContactSection } from "@/components/ContactSection";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Alex Mercer — DevOps & Security Engineer" },
      {
        name: "description",
        content:
          "Portfolio of Alex Mercer — DevOps and Security Engineer. Switch modes to explore infrastructure work or threat defense operations.",
      },
      { property: "og:title", content: "Alex Mercer — DevOps & Security Engineer" },
      {
        property: "og:description",
        content:
          "Cinematic dual-mode portfolio: DevOps reliability and Security defense in one interface.",
      },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <ModeProvider>
      <div className="relative min-h-screen overflow-x-hidden bg-background text-foreground">
        <NavBar />
        <main className="pt-16">
          <HeroSection />
          <AboutSection />
          <ProjectsSection />
          <SkillsSection />
          <ExperienceSection />
          <ContactSection />
        </main>
        <footer className="border-t border-border py-8 text-center font-mono text-xs text-muted-foreground">
          <span className="text-primary">●</span> system nominal · © {new Date().getFullYear()}{" "}
          mercer.dev
        </footer>
        <TransitionOverlay />
      </div>
    </ModeProvider>
  );
}
