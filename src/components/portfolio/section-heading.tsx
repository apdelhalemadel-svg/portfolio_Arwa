"use client";

import { motion } from "framer-motion";
import { useLang } from "./language-context";
import type { Bilingual } from "./data";

interface SectionHeadingProps {
  eyebrow?: string;
  title: Bilingual;
  subtitle?: Bilingual;
  align?: "left" | "center";
}

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "center",
}: SectionHeadingProps) {
  const { t, lang } = useLang();
  const isCenter = align === "center";

  return (
    <div
      className={`flex flex-col gap-3 ${isCenter ? "items-center text-center" : "items-start text-start"}`}
    >
      {eyebrow && (
        <motion.span
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
          className="pill-divider text-xs font-semibold uppercase tracking-[0.25em] text-accent-foreground/80"
        >
          {eyebrow}
        </motion.span>
      )}
      <motion.h2
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.55, delay: 0.05 }}
        className={`text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-primary ${
          lang === "ar" ? "font-arabic" : "font-serif-en"
        }`}
      >
        {t(title)}
      </motion.h2>
      {subtitle && (
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.55, delay: 0.1 }}
          className={`max-w-2xl text-sm sm:text-base text-muted-foreground leading-relaxed ${
            lang === "ar" ? "font-arabic" : ""
          }`}
        >
          {t(subtitle)}
        </motion.p>
      )}
      <motion.div
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.7, delay: 0.15 }}
        className={`mt-2 h-1 w-20 rounded-full bg-gradient-to-r from-primary via-primary/70 to-accent ${
          isCenter ? "origin-center" : "origin-left"
        }`}
      />
    </div>
  );
}
