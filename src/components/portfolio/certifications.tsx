"use client";

import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import { useLang } from "./language-context";
import { portfolio } from "./data";
import { SectionHeading } from "./section-heading";
import { Icon } from "./icon";
import { cn } from "@/lib/utils";

export function Certifications() {
  const { t, lang } = useLang();

  return (
    <section id="certifications" className="py-20 sm:py-28 relative">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow={lang === "ar" ? "تطوّر مستمر" : "Continuous Growth"}
          title={portfolio.certifications.title}
          subtitle={portfolio.certifications.subtitle}
        />

        <div className="mt-14 grid lg:grid-cols-2 gap-6">
          {/* Left: Certification cards */}
          <div className="space-y-5">
            {portfolio.certifications.items.map((cert, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: lang === "ar" ? 24 : -24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.55, delay: i * 0.1 }}
                className="group relative overflow-hidden rounded-3xl border border-border/60 bg-card p-6 sm:p-7 shadow-[0_8px_40px_rgba(15,81,50,0.05)] hover:shadow-[0_16px_50px_rgba(15,81,50,0.1)] hover:-translate-y-1 transition-all"
              >
                {/* Decorative ribbon */}
                <div className="absolute top-0 end-0 h-24 w-24 bg-gradient-to-bl from-accent/15 to-transparent rounded-bl-[3rem] pointer-events-none" />

                <div className="relative flex items-start gap-4">
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-primary to-primary/70 text-primary-foreground shadow-lg shadow-primary/20 group-hover:scale-110 group-hover:-rotate-6 transition-all">
                    <Icon name={cert.icon} className="h-6 w-6" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3
                      className={cn(
                        "text-lg sm:text-xl font-bold text-foreground leading-tight mb-1",
                        lang === "ar" ? "font-arabic" : "font-serif-en"
                      )}
                    >
                      {t(cert.title)}
                    </h3>
                    <p
                      className={cn(
                        "text-sm text-primary font-semibold mb-2",
                        lang === "ar" ? "font-arabic" : ""
                      )}
                    >
                      {t(cert.issuer)}
                    </p>
                    {cert.note && (
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-accent/15 px-3 py-1 text-[11px] font-semibold text-accent-foreground">
                        <CheckCircle2 className="h-3 w-3" />
                        <span className={lang === "ar" ? "font-arabic" : ""}>
                          {t(cert.note)}
                        </span>
                      </span>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Right: STAD sessions list */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6 }}
            className="relative overflow-hidden rounded-3xl border border-accent/40 bg-gradient-to-br from-primary/[0.04] via-card to-accent/[0.04] p-7 sm:p-9 shadow-[0_8px_40px_rgba(15,81,50,0.05)]"
          >
            {/* Decorative elements */}
            <div className="absolute -top-20 -end-20 h-48 w-48 rounded-full bg-accent/15 blur-3xl" />
            <div className="absolute -bottom-20 -start-20 h-48 w-48 rounded-full bg-primary/10 blur-3xl" />

            <div className="relative">
              <div className="flex items-center gap-3 mb-6">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-accent to-accent/70 text-accent-foreground shadow-lg">
                  <Icon name="Award" className="h-6 w-6" />
                </div>
                <div>
                  <h3
                    className={cn(
                      "text-lg font-bold text-foreground leading-tight",
                      lang === "ar" ? "font-arabic" : "font-serif-en"
                    )}
                  >
                    {lang === "ar" ? "جلسات STAD 2024" : "STAD 2024 Sessions"}
                  </h3>
                  <p
                    className={cn(
                      "text-xs text-muted-foreground",
                      lang === "ar" ? "font-arabic" : ""
                    )}
                  >
                    {lang === "ar"
                      ? "٧ جلسات متخصصة حضرتها"
                      : "7 specialized sessions I attended"}
                  </p>
                </div>
              </div>

              <ul className="space-y-2.5">
                {portfolio.certifications.stadSessions.map((session, i) => (
                  <motion.li
                    key={i}
                    initial={{ opacity: 0, x: lang === "ar" ? -12 : 12 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: 0.2 + i * 0.06 }}
                    className="group flex items-center gap-3 rounded-xl border border-border/50 bg-card/70 backdrop-blur-sm px-3.5 py-2.5 hover:border-accent/50 hover:bg-card transition-all"
                  >
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-primary/15 to-accent/15 text-primary text-[11px] font-bold font-serif-en">
                      {i + 1}
                    </span>
                    <span
                      className={cn(
                        "text-sm font-medium text-foreground/85 flex-1",
                        lang === "ar" ? "font-arabic" : ""
                      )}
                    >
                      {t(session)}
                    </span>
                    <CheckCircle2 className="h-4 w-4 text-accent-foreground/70 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </motion.li>
                ))}
              </ul>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
