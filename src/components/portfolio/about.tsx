"use client";

import { motion } from "framer-motion";
import { useLang } from "./language-context";
import { portfolio } from "./data";
import { SectionHeading } from "./section-heading";
import { Icon } from "./icon";
import { cn } from "@/lib/utils";

export function About() {
  const { t, lang } = useLang();

  return (
    <section id="about" className="py-20 sm:py-28 relative">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow={lang === "ar" ? "تعرّف عليّ" : "Meet Me"}
          title={portfolio.about.title}
          subtitle={portfolio.about.subtitle}
        />

        <div className="mt-14 grid lg:grid-cols-12 gap-8 items-start">
          {/* Body text */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7"
          >
            <div className="relative rounded-3xl border border-border/60 bg-card p-7 sm:p-10 shadow-[0_8px_40px_rgba(15,81,50,0.05)]">
              {/* Quote mark */}
              <div className="absolute -top-5 start-7 flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-primary to-primary/70 text-primary-foreground shadow-lg font-serif-en text-xl">
                &ldquo;
              </div>

              <p
                className={cn(
                  "text-base sm:text-lg leading-relaxed text-foreground/85 first-letter:text-5xl first-letter:font-bold first-letter:gradient-text first-letter:font-serif-en first-letter:float-start first-letter:me-2 first-letter:leading-none first-letter:mt-1",
                  lang === "ar" ? "font-arabic" : ""
                )}
              >
                {t(portfolio.about.body)}
              </p>

              {/* Signature */}
              <div className="mt-6 pt-6 border-t border-border/60 flex items-center justify-between gap-4">
                <div>
                  <div
                    className={cn(
                      "text-lg font-bold text-primary font-serif-en",
                      lang === "ar" && "font-arabic"
                    )}
                  >
                    {lang === "ar" ? portfolio.nameAr : portfolio.name}
                  </div>
                  <div
                    className={cn(
                      "text-xs text-muted-foreground",
                      lang === "ar" ? "font-arabic" : ""
                    )}
                  >
                    {t(portfolio.title)}
                  </div>
                </div>
                <div className="h-12 w-12 rounded-full bg-gradient-to-br from-accent/30 to-primary/30 flex items-center justify-center">
                  <span className="text-sm font-bold gradient-text font-serif-en">
                    {(lang === "ar" ? portfolio.nameAr : portfolio.name)
                      .split(" ")
                      .map((w) => w[0])
                      .slice(0, 2)
                      .join("")}
                  </span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Highlight cards */}
          <div className="lg:col-span-5 grid sm:grid-cols-2 gap-4">
            {portfolio.about.highlights.map((h, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="group relative rounded-2xl border border-border/60 bg-card p-5 hover:border-primary/40 hover:shadow-[0_12px_40px_rgba(15,81,50,0.08)] transition-all hover:-translate-y-1"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-primary/15 to-accent/15 text-primary mb-3 group-hover:scale-110 transition-transform">
                  <Icon name={h.icon} className="h-5 w-5" />
                </div>
                <h3
                  className={cn(
                    "text-base font-bold text-foreground mb-1.5",
                    lang === "ar" ? "font-arabic" : "font-serif-en"
                  )}
                >
                  {t(h.title)}
                </h3>
                <p
                  className={cn(
                    "text-xs text-muted-foreground leading-relaxed",
                    lang === "ar" ? "font-arabic" : ""
                  )}
                >
                  {t(h.desc)}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
