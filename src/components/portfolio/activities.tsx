"use client";

import { motion } from "framer-motion";
import { Calendar } from "lucide-react";
import { useLang } from "./language-context";
import { portfolio } from "./data";
import { SectionHeading } from "./section-heading";
import { Icon } from "./icon";
import { cn } from "@/lib/utils";

export function Activities() {
  const { t, lang } = useLang();

  return (
    <section
      id="activities"
      className="py-20 sm:py-28 relative bg-gradient-to-b from-transparent via-primary/[0.025] to-transparent"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow={lang === "ar" ? "القيادة" : "Leadership"}
          title={portfolio.activities.title}
          subtitle={portfolio.activities.subtitle}
        />

        <div className="mt-14 grid sm:grid-cols-2 gap-5 sm:gap-6">
          {portfolio.activities.items.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.55, delay: i * 0.08 }}
              className="group relative overflow-hidden rounded-3xl border border-border/60 bg-card p-6 sm:p-7 shadow-[0_8px_40px_rgba(15,81,50,0.05)] hover:shadow-[0_18px_50px_rgba(15,81,50,0.1)] hover:-translate-y-1 transition-all"
            >
              {/* Side accent */}
              <div className="absolute top-0 start-0 h-full w-1 bg-gradient-to-b from-primary via-primary/50 to-accent opacity-70 group-hover:opacity-100 transition-opacity" />

              <div className="flex items-start gap-4 mb-4">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-accent/20 to-primary/20 text-primary border border-accent/30 group-hover:scale-110 group-hover:rotate-3 transition-all">
                  <Icon name={item.icon} className="h-6 w-6" />
                </div>
                <div className="flex-1 min-w-0">
                  <h3
                    className={cn(
                      "text-lg sm:text-xl font-bold text-foreground leading-tight mb-1",
                      lang === "ar" ? "font-arabic" : "font-serif-en"
                    )}
                  >
                    {t(item.role)}
                  </h3>
                  <p
                    className={cn(
                      "text-sm font-semibold text-primary",
                      lang === "ar" ? "font-arabic" : ""
                    )}
                  >
                    {t(item.org)}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-1.5 mb-3 text-xs">
                <Calendar className="h-3.5 w-3.5 text-accent-foreground" />
                <span
                  className={cn(
                    "font-medium text-muted-foreground",
                    lang === "ar" ? "font-arabic" : ""
                  )}
                >
                  {t(item.period)}
                </span>
              </div>

              <p
                className={cn(
                  "text-sm text-muted-foreground leading-relaxed",
                  lang === "ar" ? "font-arabic" : ""
                )}
              >
                {t(item.desc)}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
