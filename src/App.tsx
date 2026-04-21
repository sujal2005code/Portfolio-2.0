import { ModeProvider } from "./context/ModeContext";
import { NavBar } from "./components/NavBar";
import { HeroSection } from "./components/HeroSection";
import { AboutSection } from "./components/AboutSection";
import { ProjectsSection } from "./components/ProjectsSection";
import { SkillsSection } from "./components/SkillsSection";
import { ContactSection } from "./components/ContactSection";
import { TransitionOverlay } from "./components/TransitionOverlay";

export default function App() {
  return (
    <ModeProvider>
      <div className="min-h-screen bg-background text-foreground">
        <NavBar />
        <TransitionOverlay />

        <HeroSection />
        <AboutSection />
        <ProjectsSection />
        <SkillsSection />
        <ContactSection />
      </div>
    </ModeProvider>
  );
}