"use client";

import { motion } from "framer-motion";
import {
  MapPin,
  Phone,
  Mail,
  GraduationCap,
  ArrowDown,
  Stethoscope,
  Sparkles,
  type LucideIcon,
} from "lucide-react";
import { useLang } from "./language-context";
import { portfolio } from "./data";
import { cn } from "@/lib/utils";

export function Hero() {
  const { t, lang } = useLang();

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center overflow-hidden pt-24 pb-16"
    >
      {/* Decorative background */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute -top-32 -start-32 h-96 w-96 rounded-full bg-primary/15 blur-3xl animate-blob" />
        <div className="absolute top-1/3 -end-32 h-[28rem] w-[28rem] rounded-full bg-accent/20 blur-3xl animate-blob animation-delay-2000" />
        <div className="absolute -bottom-32 start-1/4 h-80 w-80 rounded-full bg-primary/10 blur-3xl animate-blob animation-delay-4000" />
      </div>

      {/* Decorative grid lines */}
      <div
        className="absolute inset-0 -z-10 opacity-[0.04]"
        style={{
          backgroundImage:
            "linear-gradient(to right, oklch(0.38 0.09 165) 1px, transparent 1px), linear-gradient(to bottom, oklch(0.38 0.09 165) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          {/* LEFT: Text content */}
          <div className="lg:col-span-7 order-2 lg:order-1">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 rounded-full border border-accent/40 bg-accent/10 px-4 py-1.5 text-xs font-semibold text-accent-foreground mb-6"
            >
              <Sparkles className="h-3.5 w-3.5" />
              <span className={lang === "ar" ? "font-arabic" : ""}>
                {t(portfolio.hero.greeting)}
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className={cn(
                "text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.05] mb-4",
                lang === "ar" ? "font-arabic" : "font-serif-en"
              )}
            >
              <span className="block text-foreground/90">
                {lang === "ar" ? "أروى عادل" : "Arwa Adel"}
              </span>
              <span className="block gradient-text">
                {lang === "ar" ? "محمد" : "Mohammed"}
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className={cn(
                "text-lg sm:text-xl text-primary font-semibold mb-3 flex items-center gap-2",
                lang === "ar" ? "font-arabic" : ""
              )}
            >
              <Stethoscope className="h-5 w-5 shrink-0" />
              {t(portfolio.hero.role)}
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className={cn(
                "text-base text-muted-foreground leading-relaxed mb-6 max-w-xl",
                lang === "ar" ? "font-arabic" : ""
              )}
            >
              {t(portfolio.about.body).slice(0, 180)}
              {"..."}
            </motion.p>

            {/* Quick info chips */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.4 }}
              className="flex flex-wrap gap-2.5 mb-8"
            >
              <InfoChip icon={MapPin} text={t(portfolio.location)} />
              <InfoChip icon={Phone} text={portfolio.phone} href={`tel:${portfolio.phone}`} />
              <InfoChip
                icon={Mail}
                text={portfolio.email}
                href={`mailto:${portfolio.email}`}
              />
              <InfoChip
                icon={GraduationCap}
                text={`${t({ en: "Graduated", ar: "تخرجت" })} ${portfolio.graduationYear}`}
              />
            </motion.div>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.5 }}
              className="flex flex-wrap gap-3"
            >
              <button
                onClick={() =>
                  document.getElementById("about")?.scrollIntoView({ behavior: "smooth" })
                }
                className={cn(
                  "group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-primary to-primary/80 px-6 py-3 text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/25 transition-all hover:shadow-xl hover:shadow-primary/30 hover:-translate-y-0.5",
                  lang === "ar" ? "font-arabic" : ""
                )}
              >
                {t(portfolio.hero.cta.primary)}
                <ArrowDown className="h-4 w-4 transition-transform group-hover:translate-y-0.5" />
              </button>
              <button
                onClick={() =>
                  document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })
                }
                className={cn(
                  "inline-flex items-center gap-2 rounded-full border border-primary/30 bg-card/70 backdrop-blur-md px-6 py-3 text-sm font-semibold text-primary transition-all hover:bg-primary/5 hover:-translate-y-0.5",
                  lang === "ar" ? "font-arabic" : ""
                )}
              >
                {t(portfolio.hero.cta.secondary)}
              </button>
            </motion.div>
          </div>

          {/* RIGHT: Photo + decorative ring */}
          <div className="lg:col-span-5 order-1 lg:order-2 flex justify-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="relative"
            >
              {/* Rotating decorative ring */}
              <div className="absolute inset-0 -m-8 animate-slow-spin pointer-events-none">
                <svg viewBox="0 0 400 400" className="h-full w-full opacity-30">
                  <defs>
                    <linearGradient id="ring-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="oklch(0.38 0.09 165)" />
                      <stop offset="50%" stopColor="oklch(0.7 0.11 80)" />
                      <stop offset="100%" stopColor="oklch(0.38 0.09 165)" />
                    </linearGradient>
                  </defs>
                  <circle
                    cx="200"
                    cy="200"
                    r="195"
                    fill="none"
                    stroke="url(#ring-grad)"
                    strokeWidth="1"
                    strokeDasharray="2 8"
                  />
                  <circle
                    cx="200"
                    cy="200"
                    r="180"
                    fill="none"
                    stroke="url(#ring-grad)"
                    strokeWidth="0.5"
                    strokeDasharray="1 4"
                  />
                </svg>
              </div>

              {/* Floating decorative pills */}
              <motion.div
                className="absolute -top-6 -end-4 z-20 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-accent to-accent/70 text-accent-foreground shadow-xl rotate-12"
                animate={{ y: [0, -10, 0], rotate: [12, 18, 12] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              >
                <Stethoscope className="h-7 w-7" />
              </motion.div>
              <motion.div
                className="absolute -bottom-4 -start-6 z-20 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-primary to-primary/70 text-primary-foreground shadow-xl -rotate-12"
                animate={{ y: [0, 12, 0], rotate: [-12, -6, -12] }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 1 }}
              >
                <GraduationCap className="h-6 w-6" />
              </motion.div>

              {/* Photo container */}
              <div className="relative z-10">
                {/* Gradient ring around photo */}
                <div className="absolute -inset-2 rounded-[2.5rem] bg-gradient-to-br from-primary via-accent/60 to-primary opacity-70 blur-md" />

                {/* ============================================================
                    PLACE YOUR PERSONAL PHOTO HERE
                    ضع صورتك الشخصية هنا

                    1. Add your photo to:  /public/profile.jpg
                    2. Or replace the <img> src below with your photo URL/path
                    3. Recommended: square image, at least 600x600px
                   ============================================================ */}
                <div className="relative h-72 w-72 sm:h-80 sm:w-80 lg:h-96 lg:w-96 rounded-[2.5rem] overflow-hidden bg-gradient-to-br from-primary/10 to-accent/10 border-4 border-background shadow-2xl">
                  {/* Placeholder — Replace with: <img src="/profile.jpg" alt="Arwa Adel Mohammed" className="h-full w-full object-cover" /> */}
                  <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 p-6 text-center">
                    <div className="flex h-24 w-24 items-center justify-center rounded-full bg-gradient-to-br from-primary/20 to-accent/20 border-2 border-dashed border-primary/40">
                      <span className="text-4xl font-bold gradient-text font-serif-en">
                        AM
                      </span>
                    </div>
                    <p
                      className={cn(
                        "text-xs text-muted-foreground/80 max-w-[14rem] leading-relaxed",
                        lang === "ar" ? "font-arabic" : ""
                      )}
                    >
                      {lang === "ar"
                        ? "ضع صورتك الشخصية في public/profile.jpg"
                        : "Place your photo at public/profile.jpg"}
                    </p>
                  </div>

                  {/* Subtle decorative overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-primary/30 via-transparent to-transparent opacity-40 pointer-events-none" />
                </div>

                {/* Floating badge */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.9 }}
                  className="absolute -bottom-5 start-1/2 -translate-x-1/2 lg:translate-x-0 lg:start-auto lg:end-6 z-30 flex items-center gap-2 rounded-full bg-card px-4 py-2 shadow-xl border border-border/60"
                >
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full rounded-full bg-green-500 opacity-75 animate-ping" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-green-500" />
                  </span>
                  <span
                    className={cn(
                      "text-xs font-semibold text-primary whitespace-nowrap",
                      lang === "ar" ? "font-arabic" : ""
                    )}
                  >
                    {t(portfolio.tagline)}
                  </span>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Stats strip */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.6 }}
          className="mt-16 lg:mt-20 grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4"
        >
          {portfolio.hero.stats.map((stat, i) => (
            <div
              key={i}
              className="glass-card rounded-2xl p-5 text-center hover:-translate-y-1 transition-transform"
            >
              <div className="text-3xl sm:text-4xl font-bold gradient-text mb-1 font-serif-en">
                {stat.value}
              </div>
              <div
                className={cn(
                  "text-xs sm:text-sm text-muted-foreground",
                  lang === "ar" ? "font-arabic" : ""
                )}
              >
                {t(stat.label)}
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

function InfoChip({
  icon: Icon,
  text,
  href,
}: {
  icon: LucideIcon;
  text: string;
  href?: string;
}) {
  const { lang } = useLang();
  const content = (
    <>
      <Icon className="h-3.5 w-3.5 shrink-0 text-accent-foreground" />
      <span className={lang === "ar" ? "font-arabic" : ""}>{text}</span>
    </>
  );
  const cls =
    "inline-flex items-center gap-1.5 rounded-full border border-border/60 bg-card/70 backdrop-blur-md px-3 py-1.5 text-xs font-medium text-foreground/80 hover:border-primary/30 hover:text-primary transition-colors";
  if (href) {
    return (
      <a href={href} className={cls} target={href.startsWith("http") ? "_blank" : undefined} rel="noreferrer">
        {content}
      </a>
    );
  }
  return <span className={cls}>{content}</span>;
}
