"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Languages, Pill } from "lucide-react";
import { useLang } from "./language-context";
import { portfolio } from "./data";
import { cn } from "@/lib/utils";

const sections = [
  { id: "about", key: "about" as const },
  { id: "education", key: "education" as const },
  { id: "experience", key: "experience" as const },
  { id: "skills", key: "skills" as const },
  { id: "languages", key: "languages" as const },
  { id: "activities", key: "activities" as const },
  { id: "certifications", key: "certifications" as const },
  { id: "contact", key: "contact" as const },
];

export function Navbar() {
  const { t, lang, toggleLang } = useLang();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string>("about");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive(entry.target.id);
          }
        });
      },
      { rootMargin: "-40% 0px -55% 0px", threshold: 0 }
    );
    sections.forEach((s) => {
      const el = document.getElementById(s.id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  const handleNav = (id: string) => {
    setOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <>
      <header
        className={cn(
          "fixed top-0 inset-x-0 z-50 transition-all duration-300",
          scrolled
            ? "py-2.5 bg-background/85 backdrop-blur-xl border-b border-border/70 shadow-[0_8px_30px_rgba(15,81,50,0.06)]"
            : "py-4 bg-transparent"
        )}
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between gap-4">
            {/* Logo / Brand */}
            <button
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="group flex items-center gap-2.5"
              aria-label="Go to top"
            >
              <span className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-primary/70 text-primary-foreground shadow-lg shadow-primary/20 transition-transform group-hover:scale-105">
                <Pill className="h-5 w-5" />
                <span className="absolute -right-0.5 -top-0.5 h-2.5 w-2.5 rounded-full bg-accent ring-2 ring-background" />
              </span>
              <span className="hidden sm:flex flex-col leading-tight">
                <span
                  className={`text-sm font-bold text-primary ${lang === "ar" ? "font-arabic" : "font-serif-en"}`}
                >
                  {lang === "ar" ? portfolio.nameAr : portfolio.name}
                </span>
                <span className="text-[10px] uppercase tracking-[0.25em] text-muted-foreground">
                  {t(portfolio.tagline)}
                </span>
              </span>
            </button>

            {/* Desktop Nav */}
            <nav className="hidden lg:flex items-center gap-1 rounded-full border border-border/60 bg-card/60 backdrop-blur-md px-2 py-1.5 shadow-sm">
              {sections.map((s) => (
                <button
                  key={s.id}
                  onClick={() => handleNav(s.id)}
                  className={cn(
                    "relative px-3.5 py-1.5 rounded-full text-xs font-medium transition-colors",
                    active === s.id
                      ? "text-primary-foreground"
                      : "text-foreground/70 hover:text-foreground"
                  )}
                >
                  {active === s.id && (
                    <motion.span
                      layoutId="nav-active"
                      className="absolute inset-0 rounded-full bg-gradient-to-r from-primary to-primary/80"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                  <span
                    className={`relative z-10 ${lang === "ar" ? "font-arabic" : ""}`}
                  >
                    {t(portfolio.nav[s.key])}
                  </span>
                </button>
              ))}
            </nav>

            {/* Right cluster: language toggle + mobile button */}
            <div className="flex items-center gap-2">
              <button
                onClick={toggleLang}
                className="group flex items-center gap-1.5 rounded-full border border-accent/40 bg-accent/10 px-3 py-2 text-xs font-semibold text-accent-foreground transition-all hover:bg-accent/20 hover:border-accent/60"
                aria-label="Toggle language"
              >
                <Languages className="h-3.5 w-3.5 transition-transform group-hover:rotate-12" />
                <span className={lang === "ar" ? "font-arabic" : ""}>
                  {lang === "en" ? "العربية" : "EN"}
                </span>
              </button>

              <button
                onClick={() => setOpen((v) => !v)}
                className="lg:hidden flex h-10 w-10 items-center justify-center rounded-xl border border-border/60 bg-card/60 backdrop-blur-md text-primary"
                aria-label="Open menu"
              >
                {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile drawer */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 lg:hidden"
          >
            <div
              className="absolute inset-0 bg-foreground/30 backdrop-blur-sm"
              onClick={() => setOpen(false)}
            />
            <motion.nav
              initial={{ y: -20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -20, opacity: 0 }}
              transition={{ type: "spring", stiffness: 320, damping: 30 }}
              className="absolute top-20 inset-x-4 rounded-2xl border border-border/70 bg-card p-3 shadow-2xl"
            >
              <ul className="grid grid-cols-2 gap-1.5">
                {sections.map((s) => (
                  <li key={s.id}>
                    <button
                      onClick={() => handleNav(s.id)}
                      className={cn(
                        "w-full rounded-xl px-4 py-3 text-sm font-medium transition-colors text-start",
                        active === s.id
                          ? "bg-primary text-primary-foreground"
                          : "text-foreground/80 hover:bg-secondary"
                      )}
                    >
                      <span className={lang === "ar" ? "font-arabic" : ""}>
                        {t(portfolio.nav[s.key])}
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
