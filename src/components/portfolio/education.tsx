"use client";

import { motion } from "framer-motion";
import { GraduationCap, Calendar, MapPin, Sparkles } from "lucide-react";
import { useLang } from "./language-context";
import { portfolio } from "./data";
import { SectionHeading } from "./section-heading";
import { cn } from "@/lib/utils";

export function Education() {
  const { t, lang } = useLang();

  return (
    <section
      id="education"
      className="py-20 sm:py-28 relative bg-gradient-to-b from-transparent via-primary/[0.025] to-transparent"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow={lang === "ar" ? "المؤهل" : "Degree"}
          title={portfolio.education.title}
          subtitle={portfolio.education.subtitle}
        />

        <div className="mt-14 max-w-4xl mx-auto">
          {portfolio.education.items.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6 }}
              className="relative"
            >
              {/* Timeline line */}
              <div className="absolute start-6 top-0 bottom-0 w-px bg-gradient-to-b from-primary via-primary/40 to-transparent sm:start-8" />

              <div className="relative ps-16 sm:ps-24 pb-8">
                {/* Timeline marker */}
                <div className="absolute start-0 top-0 flex h-12 w-12 sm:h-16 sm:w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-primary to-primary/70 text-primary-foreground shadow-xl shadow-primary/20 ring-4 ring-background">
                  <GraduationCap className="h-6 w-6 sm:h-7 sm:w-7" />
                </div>

                {/* Card */}
                <div className="group relative overflow-hidden rounded-3xl border border-border/60 bg-card p-6 sm:p-8 shadow-[0_8px_40px_rgba(15,81,50,0.05)] hover:shadow-[0_16px_50px_rgba(15,81,50,0.1)] hover:-translate-y-1 transition-all">
                  {/* Decorative corner */}
                  <div className="absolute -top-12 -end-12 h-32 w-32 rounded-full bg-accent/10 blur-2xl group-hover:bg-accent/20 transition-colors" />

                  <div className="relative">
                    <div className="flex flex-wrap items-start justify-between gap-3 mb-3">
                      <div>
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-primary/10 px-3 py-1 text-[11px] font-semibold text-primary mb-2">
                          <Sparkles className="h-3 w-3" />
                          {t(portfolio.title)}
                        </span>
                        <h3
                          className={cn(
                            "text-xl sm:text-2xl font-bold text-foreground mb-1",
                            lang === "ar" ? "font-arabic" : "font-serif-en"
                          )}
                        >
                          {t(item.degree)}
                        </h3>
                        <p
                          className={cn(
                            "text-base text-primary font-semibold",
                            lang === "ar" ? "font-arabic" : ""
                          )}
                        >
                          {t(item.institution)}
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-3 mb-4 text-xs">
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-border/60 bg-background/50 px-3 py-1.5 text-muted-foreground">
                        <Calendar className="h-3.5 w-3.5 text-accent-foreground" />
                        <span className={lang === "ar" ? "font-arabic" : ""}>
                          {t(item.period)}
                        </span>
                      </span>
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-border/60 bg-background/50 px-3 py-1.5 text-muted-foreground">
                        <MapPin className="h-3.5 w-3.5 text-accent-foreground" />
                        <span className={lang === "ar" ? "font-arabic" : ""}>
                          {lang === "ar" ? "مصر" : "Egypt"}
                        </span>
                      </span>
                    </div>

                    <p
                      className={cn(
                        "text-sm text-muted-foreground leading-relaxed",
                        lang === "ar" ? "font-arabic" : ""
                      )}
                    >
                      {t(item.note)}
                    </p>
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
