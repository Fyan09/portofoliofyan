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
  about: { title: "About Me", eyebrow: "Who I Am", Component: About },
  experience: { title: "Experience", eyebrow: "Career Path", Component: Experience },
  skills: { title: "Skills & Tools", eyebrow: "What I Work With", Component: Skills },
  projects: { title: "Selected Projects", eyebrow: "Recent Work", Component: Projects },
  certificates: {
    title: "Certificates",
    eyebrow: "Credentials",
    Component: Certificates,
  },
  contact: { title: "Get In Touch", eyebrow: "Let's Talk", Component: Contact },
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
