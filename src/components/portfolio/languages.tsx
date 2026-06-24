"use client";

import { motion } from "framer-motion";
import { useLang } from "./language-context";
import { portfolio } from "./data";
import { SectionHeading } from "./section-heading";
import { cn } from "@/lib/utils";

export function Languages() {
  const { t, lang } = useLang();

  return (
    <section id="languages" className="py-20 sm:py-28 relative">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow={lang === "ar" ? "التواصل" : "Communication"}
          title={portfolio.languages.title}
          subtitle={portfolio.languages.subtitle}
        />

        <div className="mt-14 grid sm:grid-cols-2 gap-5 sm:gap-6 max-w-4xl mx-auto">
          {portfolio.languages.items.map((lng, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.55, delay: i * 0.1 }}
              className="group relative overflow-hidden rounded-3xl border border-border/60 bg-card p-7 sm:p-8 shadow-[0_8px_40px_rgba(15,81,50,0.05)] hover:shadow-[0_18px_50px_rgba(15,81,50,0.1)] hover:-translate-y-1 transition-all"
            >
              {/* Decorative big flag code in background */}
              <div className="absolute -top-6 -end-3 text-[8rem] font-bold text-primary/5 select-none font-serif-en leading-none">
                {lng.flag}
              </div>

              <div className="relative">
                <div className="flex items-center justify-between mb-5">
                  <div>
                    <h3
                      className={cn(
                        "text-2xl font-bold text-foreground mb-1",
                        lang === "ar" ? "font-arabic" : "font-serif-en"
                      )}
                    >
                      {t(lng.name)}
                    </h3>
                    <p
                      className={cn(
                        "text-sm text-primary font-semibold",
                        lang === "ar" ? "font-arabic" : ""
                      )}
                    >
                      {t(lng.level)}
                    </p>
                  </div>
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-accent/20 to-primary/20 border border-border/40">
                    <span className="text-lg font-bold gradient-text font-serif-en">
                      {lng.flag}
                    </span>
                  </div>
                </div>

                {/* Progress bar with percentage */}
                <div className="relative">
                  <div className="flex items-center justify-between text-xs mb-2">
                    <span
                      className={cn(
                        "text-muted-foreground font-medium",
                        lang === "ar" ? "font-arabic" : ""
                      )}
                    >
                      {lang === "ar" ? "مستوى الإتقان" : "Proficiency"}
                    </span>
                    <span className="font-bold text-primary font-serif-en">
                      {lng.proficiency}%
                    </span>
                  </div>
                  <div className="relative h-2.5 w-full rounded-full bg-secondary overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${lng.proficiency}%` }}
                      viewport={{ once: true, margin: "-80px" }}
                      transition={{ duration: 1.1, delay: 0.2 + i * 0.1, ease: "easeOut" }}
                      className="absolute inset-y-0 start-0 rounded-full bg-gradient-to-r from-primary via-primary to-accent"
                    >
                      <div className="absolute inset-0 shimmer opacity-30 rounded-full" />
                    </motion.div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
