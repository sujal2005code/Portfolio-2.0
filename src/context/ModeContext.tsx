import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from "react";

export type Mode = "devops" | "security";

type Ctx = {
  mode: Mode;
  isTransitioning: boolean;
  toggleMode: () => void;
};

const ModeContext = createContext<Ctx | null>(null);

export function ModeProvider({ children }: { children: ReactNode }) {
  const [mode, setMode] = useState<Mode>("devops");
  const [isTransitioning, setIsTransitioning] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    if (mode === "security") root.classList.add("security");
    else root.classList.remove("security");
  }, [mode]);

  const toggleMode = useCallback(() => {
    if (isTransitioning) return;
    setIsTransitioning(true);
    // Switch the underlying mode mid-animation so colors crossfade with overlay
    window.setTimeout(() => {
      setMode((m) => (m === "devops" ? "security" : "devops"));
    }, 600);
    window.setTimeout(() => {
      setIsTransitioning(false);
    }, 1400);
  }, [isTransitioning]);

  return (
    <ModeContext.Provider value={{ mode, isTransitioning, toggleMode }}>
      {children}
    </ModeContext.Provider>
  );
}

export function useMode() {
  const ctx = useContext(ModeContext);
  if (!ctx) throw new Error("useMode must be used within ModeProvider");
  return ctx;
}
