"use client";

import { createContext, useContext, useState } from "react";
import type { ReactNode } from "react";

import type { MetadataValues } from "@/types/metadata";

import { Navbar } from "./Navbar";
import { Footer } from "./Footer";
import { BackToTop } from "./BackToTop";
import { ConsultationModal } from "./ConsultationModal";

interface ConsultationContextValue {
  openConsultation: (prefillProject?: string) => void;
}

const ConsultationContext = createContext<ConsultationContextValue>({
  openConsultation: () => {},
});

export function useConsultation() {
  return useContext(ConsultationContext);
}

interface SiteShellProps {
  metadata?: MetadataValues | null;
  children: ReactNode;
}

export function SiteShell({ metadata, children }: SiteShellProps) {
  const [consultationOpen, setConsultationOpen] = useState(false);
  const [prefillProject, setPrefillProject] = useState<string | undefined>();

  const openConsultation = (projectTitle?: string) => {
    setPrefillProject(projectTitle);
    setConsultationOpen(true);
  };

  return (
    <ConsultationContext.Provider value={{ openConsultation }}>
      <div className="min-h-screen bg-[var(--color-canvas-ivory)] text-[var(--color-ink)] font-sans-clean antialiased selection:bg-[var(--color-terracotta)] selection:text-white flex flex-col">
        <Navbar onOpenConsultation={() => openConsultation()} />

        <main className="flex-1">{children}</main>

        <Footer metadata={metadata} />

        <BackToTop />

        <ConsultationModal
          isOpen={consultationOpen}
          onClose={() => setConsultationOpen(false)}
          prefillProject={prefillProject}
          metadata={metadata}
        />
      </div>
    </ConsultationContext.Provider>
  );
}
