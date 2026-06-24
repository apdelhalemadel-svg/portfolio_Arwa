"use client";

import { motion } from "framer-motion";
import { useLang } from "./language-context";
import { portfolio } from "./data";
import { SectionHeading } from "./section-heading";
import { Icon } from "./icon";
import { cn } from "@/lib/utils";

export function Skills() {
  const { t, lang } = useLang();

  return (
    <section
      id="skills"
      className="py-20 sm:py-28 relative bg-gradient-to-b from-transparent via-accent/[0.04] to-transparent"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow={lang === "ar" ? "نقاط القوة" : "Strengths"}
          title={portfolio.skills.title}
          subtitle={portfolio.skills.subtitle}
        />

        <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {portfolio.skills.items.map((skill, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.06 }}
              className="group relative overflow-hidden rounded-2xl border border-border/60 bg-card p-5 sm:p-6 hover:border-primary/40 hover:shadow-[0_14px_40px_rgba(15,81,50,0.08)] transition-all hover:-translate-y-1"
            >
              <div className="flex items-start gap-4 mb-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-primary/15 to-accent/15 text-primary group-hover:from-primary group-hover:to-primary/70 group-hover:text-primary-foreground transition-all group-hover:scale-110">
                  <Icon name={skill.icon} className="h-5 w-5" />
                </div>
                <div className="flex-1 min-w-0">
                  <h3
                    className={cn(
                      "text-base font-bold text-foreground leading-tight",
                      lang === "ar" ? "font-arabic" : "font-serif-en"
                    )}
                  >
                    {t(skill.name)}
                  </h3>
                  <span className="text-xs text-muted-foreground">
                    {skill.level}% {lang === "ar" ? "إتقان" : "proficiency"}
                  </span>
                </div>
              </div>

              {/* Progress bar */}
              <div className="relative h-2 w-full rounded-full bg-secondary overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: `${skill.level}%` }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 1, delay: 0.2 + i * 0.06, ease: "easeOut" }}
                  className="absolute inset-y-0 start-0 rounded-full bg-gradient-to-r from-primary via-primary to-accent"
                >
                  <div className="absolute inset-0 shimmer opacity-30 rounded-full" />
                </motion.div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
