"use client";

import Hero from "@/components/sections/Hero";
import Navbar from "@/components/layout/Navbar";
import SectionPanel from "@/components/layout/SectionPanel";
import About from "@/components/sections/About";
import Experience from "@/components/sections/Experience";
import Skills from "@/components/sections/Skills";
import Projects from "@/components/sections/Projects";
import Certificates from "@/components/sections/Certificates";
import Contact from "@/components/sections/Contact";
import { usePanelController } from "@/hooks/usePanelController";

const PANEL_CONTENT = {
  about: { title: "Tentang Saya", eyebrow: "", Component: About },
  experience: { title: "Pengalaman", eyebrow: "", Component: Experience },
  skills: { title: "Keahlian & Alat", eyebrow: "", Component: Skills },
  projects: { title: "Proyek Pilihan", eyebrow: "", Component: Projects },
  certificates: {
    title: "Sertifikat",
    eyebrow: "",
    Component: Certificates,
  },
  contact: { title: "Hubungi Saya", eyebrow: "", Component: Contact },
} as const;

export default function HomePage() {
  const { activePanel, open, close } = usePanelController();

  return (
    <main className="relative">
      <Hero isPaused={!!activePanel}>
        <Navbar activePanel={activePanel} onSelect={open} />
      </Hero>

      {(Object.keys(PANEL_CONTENT) as Array<keyof typeof PANEL_CONTENT>).map((key) => {
        const { title, eyebrow, Component } = PANEL_CONTENT[key];
        return (
          <SectionPanel
            key={key}
            open={activePanel === key}
            title={title}
            eyebrow={eyebrow}
            onClose={close}
          >
            <Component />
          </SectionPanel>
        );
      })}
    </main>
  );
}
