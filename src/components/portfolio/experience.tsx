"use client";

import { motion } from "framer-motion";
import { useLang } from "./language-context";
import { portfolio } from "./data";
import { SectionHeading } from "./section-heading";
import { Icon } from "./icon";
import { cn } from "@/lib/utils";

export function Experience() {
  const { t, lang } = useLang();

  return (
    <section id="experience" className="py-20 sm:py-28 relative">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow={lang === "ar" ? "خبرات عملية" : "Hands-On"}
          title={portfolio.experience.title}
          subtitle={portfolio.experience.subtitle}
        />

        <div className="mt-14 grid md:grid-cols-3 gap-5 sm:gap-6">
          {portfolio.experience.items.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.55, delay: i * 0.1 }}
              className="group relative flex flex-col rounded-3xl border border-border/60 bg-card p-6 sm:p-7 shadow-[0_8px_40px_rgba(15,81,50,0.05)] hover:shadow-[0_18px_50px_rgba(15,81,50,0.12)] hover:-translate-y-1.5 transition-all overflow-hidden"
            >
              {/* Background decoration */}
              <div className="absolute -top-12 -end-12 h-32 w-32 rounded-full bg-primary/5 blur-2xl group-hover:bg-primary/10 transition-colors" />

              {/* Type badge */}
              <div className="flex items-center justify-between mb-5 relative">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-primary to-primary/70 text-primary-foreground shadow-lg shadow-primary/20 group-hover:scale-110 group-hover:rotate-3 transition-all">
                  <Icon name={item.icon} className="h-6 w-6" />
                </div>
                <span className="inline-flex items-center rounded-full bg-accent/15 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-accent-foreground">
                  {t(item.type)}
                </span>
              </div>

              <div className="relative flex-1">
                <h3
                  className={cn(
                    "text-lg font-bold text-foreground mb-1 leading-tight",
                    lang === "ar" ? "font-arabic" : "font-serif-en"
                  )}
                >
                  {t(item.role)}
                </h3>
                <p
                  className={cn(
                    "text-sm font-semibold text-primary mb-3",
                    lang === "ar" ? "font-arabic" : ""
                  )}
                >
                  {t(item.org)}
                </p>
                <p
                  className={cn(
                    "text-xs sm:text-sm text-muted-foreground leading-relaxed",
                    lang === "ar" ? "font-arabic" : ""
                  )}
                >
                  {t(item.desc)}
                </p>
              </div>

              {/* Bottom accent */}
              <div className="mt-5 pt-4 border-t border-border/60 flex items-center gap-2">
                <div className="h-1 w-10 rounded-full bg-gradient-to-r from-primary to-accent" />
                <span
                  className={cn(
                    "text-[11px] uppercase tracking-wider text-muted-foreground/80 font-medium",
                    lang === "ar" ? "font-arabic" : ""
                  )}
                >
                  {lang === "ar" ? "خبرة مكتسبة" : "Hands-on experience"}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
