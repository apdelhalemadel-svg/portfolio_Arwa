"use client";

import { LanguageProvider } from "@/components/portfolio/language-context";
import { Navbar } from "@/components/portfolio/navbar";
import { Hero } from "@/components/portfolio/hero";
import { About } from "@/components/portfolio/about";
import { Education } from "@/components/portfolio/education";
import { Experience } from "@/components/portfolio/experience";
import { Skills } from "@/components/portfolio/skills";
import { Languages } from "@/components/portfolio/languages";
import { Activities } from "@/components/portfolio/activities";
import { Certifications } from "@/components/portfolio/certifications";
import { Contact } from "@/components/portfolio/contact";

export default function Home() {
  return (
    <LanguageProvider>
      <main className="relative min-h-screen flex flex-col bg-background text-foreground overflow-x-hidden">
        <Navbar />
        <Hero />
        <About />
        <Education />
        <Experience />
        <Skills />
        <Languages />
        <Activities />
        <Certifications />
        <Contact />
      </main>
    </LanguageProvider>
  );
}
