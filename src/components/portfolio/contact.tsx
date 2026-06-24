"use client";

import { motion } from "framer-motion";
import { Phone, Mail, MapPin, ArrowUpRight, Pill } from "lucide-react";
import { useLang } from "./language-context";
import { portfolio } from "./data";
import { SectionHeading } from "./section-heading";
import { cn } from "@/lib/utils";

export function Contact() {
  const { t, lang } = useLang();

  return (
    <section
      id="contact"
      className="py-20 sm:py-28 relative overflow-hidden"
    >
      {/* Background gradient */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-transparent via-primary/[0.04] to-primary/[0.08]" />
      <div className="absolute -top-32 start-1/2 -translate-x-1/2 h-64 w-[40rem] rounded-full bg-accent/15 blur-3xl -z-10" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow={lang === "ar" ? "تواصل" : "Reach Out"}
          title={portfolio.contact.title}
          subtitle={portfolio.contact.subtitle}
        />

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="mt-14 relative overflow-hidden rounded-[2rem] border border-primary/20 bg-gradient-to-br from-primary via-primary/95 to-primary/90 p-7 sm:p-12 shadow-2xl shadow-primary/20"
        >
          {/* Decorative pattern */}
          <div
            className="absolute inset-0 opacity-[0.08] pointer-events-none"
            style={{
              backgroundImage:
                "radial-gradient(circle at 1px 1px, oklch(0.98 0.005 85) 1px, transparent 0)",
              backgroundSize: "24px 24px",
            }}
          />

          {/* Decorative blobs */}
          <div className="absolute -top-16 -end-16 h-48 w-48 rounded-full bg-accent/20 blur-3xl" />
          <div className="absolute -bottom-16 -start-16 h-48 w-48 rounded-full bg-accent/15 blur-3xl" />

          <div className="relative grid lg:grid-cols-2 gap-10 items-center">
            {/* Left: CTA text */}
            <div className="text-primary-foreground">
              <span className="inline-flex items-center gap-2 rounded-full bg-accent/20 px-3 py-1.5 text-xs font-semibold text-accent-foreground mb-4 border border-accent/30">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full rounded-full bg-accent opacity-75 animate-ping" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
                </span>
                {lang === "ar" ? "متاحة للفرص" : "Open to opportunities"}
              </span>

              <h3
                className={cn(
                  "text-3xl sm:text-4xl font-bold mb-4 leading-tight",
                  lang === "ar" ? "font-arabic" : "font-serif-en"
                )}
              >
                {t(portfolio.contact.cta)}
              </h3>

              <p
                className={cn(
                  "text-primary-foreground/80 text-sm sm:text-base leading-relaxed mb-7 max-w-md",
                  lang === "ar" ? "font-arabic" : ""
                )}
              >
                {lang === "ar"
                  ? "سواء كنت تبحث عن ممثلة طبية شغوفة أو ترغب في معرفة المزيد عن مسيرتي، يسعدني تواصلك في أي وقت."
                  : "Whether you're looking for a passionate medical representative or simply want to learn more about my journey, I'd love to hear from you."}
              </p>

              <div className="flex flex-wrap gap-3">
                <a
                  href={`mailto:${portfolio.email}`}
                  className="group inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-bold text-accent-foreground shadow-lg shadow-accent/30 transition-all hover:-translate-y-0.5 hover:shadow-xl hover:shadow-accent/40"
                >
                  <Mail className="h-4 w-4" />
                  <span className={lang === "ar" ? "font-arabic" : ""}>
                    {lang === "ar" ? "أرسل بريداً" : "Email Me"}
                  </span>
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
                <a
                  href={`tel:${portfolio.phone}`}
                  className="group inline-flex items-center gap-2 rounded-full border border-primary-foreground/30 bg-primary-foreground/10 px-6 py-3 text-sm font-bold text-primary-foreground backdrop-blur-sm transition-all hover:bg-primary-foreground/15 hover:-translate-y-0.5"
                >
                  <Phone className="h-4 w-4" />
                  <span className={lang === "ar" ? "font-arabic" : ""}>
                    {lang === "ar" ? "اتصل بي" : "Call Me"}
                  </span>
                </a>
              </div>
            </div>

            {/* Right: Contact cards */}
            <div className="grid gap-3">
              <ContactCard
                icon={Phone}
                label={lang === "ar" ? "الهاتف" : "Phone"}
                value={portfolio.phone}
                href={`tel:${portfolio.phone}`}
              />
              <ContactCard
                icon={Mail}
                label={lang === "ar" ? "البريد الإلكتروني" : "Email"}
                value={portfolio.email}
                href={`mailto:${portfolio.email}`}
              />
              <ContactCard
                icon={MapPin}
                label={lang === "ar" ? "العنوان" : "Location"}
                value={t(portfolio.location)}
              />
            </div>
          </div>
        </motion.div>
      </div>

      {/* Footer */}
      <footer className="mt-20 sm:mt-24 border-t border-border/60">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-primary/70 text-primary-foreground shadow-md">
                <Pill className="h-4 w-4" />
              </span>
              <div className="leading-tight">
                <div
                  className={cn(
                    "text-sm font-bold text-primary",
                    lang === "ar" ? "font-arabic" : "font-serif-en"
                  )}
                >
                  {lang === "ar" ? portfolio.nameAr : portfolio.name}
                </div>
                <div
                  className={cn(
                    "text-[11px] text-muted-foreground",
                    lang === "ar" ? "font-arabic" : ""
                  )}
                >
                  {t(portfolio.footer.builtWith)}
                </div>
              </div>
            </div>

            <div
              className={cn(
                "text-xs text-muted-foreground",
                lang === "ar" ? "font-arabic" : ""
              )}
            >
              © {new Date().getFullYear()}{" "}
              {lang === "ar" ? portfolio.nameAr : portfolio.name}.{" "}
              {t(portfolio.footer.rights)}
            </div>
          </div>
        </div>
      </footer>
    </section>
  );
}

function ContactCard({
  icon: Icon,
  label,
  value,
  href,
}: {
  icon: typeof Phone;
  label: string;
  value: string;
  href?: string;
}) {
  const { lang } = useLang();
  const content = (
    <div className="group flex items-center gap-4 rounded-2xl border border-primary-foreground/15 bg-primary-foreground/[0.07] backdrop-blur-sm px-4 py-4 hover:bg-primary-foreground/[0.12] transition-all hover:translate-x-1 rtl:hover:-translate-x-1">
      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-accent/20 text-accent-foreground group-hover:scale-110 transition-transform">
        <Icon className="h-5 w-5" />
      </div>
      <div className="min-w-0 flex-1">
        <div
          className={cn(
            "text-[11px] uppercase tracking-wider text-primary-foreground/60 mb-0.5",
            lang === "ar" ? "font-arabic" : ""
          )}
        >
          {label}
        </div>
        <div
          className={cn(
            "text-sm font-semibold text-primary-foreground truncate",
            lang === "ar" ? "font-arabic" : ""
          )}
        >
          {value}
        </div>
      </div>
      {href && (
        <ArrowUpRight className="h-4 w-4 text-primary-foreground/60 group-hover:text-accent-foreground transition-colors" />
      )}
    </div>
  );
  if (href) {
    return <a href={href}>{content}</a>;
  }
  return content;
}
