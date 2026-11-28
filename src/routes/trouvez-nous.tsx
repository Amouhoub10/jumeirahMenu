import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Facebook, Globe, Instagram, MapPinned } from "lucide-react";
import type { ReactNode } from "react";
import { copy } from "@/lib/content";
import { useLang } from "@/lib/lang-store";

export const Route = createFileRoute("/trouvez-nous")({
  component: FindUsPage,
});

function FindUsPage() {
  const [lang] = useLang();

  return (
    <main className="min-h-screen bg-transparent">
      <header className="sticky top-0 z-40 border-b border-border/60 bg-paper/90 shadow-sm backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
          <Link
            to="/menu"
            className="font-serif text-lg sm:text-xl tracking-[0.2em] text-navy uppercase"
          >
            Jumeirah Tanger
          </Link>
          <div className="flex items-center gap-1 sm:gap-2">
            <Link
              to="/"
              aria-label={copy.change_language[lang]}
              className="text-navy hover:text-gold transition-colors p-2"
            >
              <Globe className="h-5 w-5" />
            </Link>
          </div>
        </div>
      </header>

      <section className="mx-auto max-w-6xl px-5 py-8 sm:px-8 sm:py-12 lg:py-16">
        <div className="mb-8 flex flex-col gap-4 text-center sm:mb-12">
          <span className="text-[0.65rem] uppercase tracking-[0.42em] text-gold sm:text-xs">
            Jumeirah Tanger
          </span>
          <h1 className="font-serif text-4xl text-navy sm:text-6xl">{copy.find_us[lang]}</h1>
          <p className="mx-auto max-w-2xl text-sm text-navy/70 sm:text-base">
            {copy.follow_us[lang]}
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="rounded-3xl border border-border/60 bg-paper/90 p-5 shadow-[0_18px_50px_rgba(26,42,74,0.08)] sm:p-6"
          >
            <div className="flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-navy text-paper shadow-sm">
                <MapPinned className="h-5 w-5" />
              </span>
              <div>
                <h2 className="font-serif text-2xl text-navy">{copy.address[lang]}</h2>
                <p className="text-sm text-navy/65">{copy.location_hint[lang]}</p>
              </div>
            </div>

            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              <SocialCard
                href="https://www.instagram.com/jumeirahtanger/"
                icon={<Instagram className="h-5 w-5" />}
                label="Instagram"
                tone="instagram"
                lang={lang}
              />
              <SocialCard
                href="https://web.facebook.com/people/Jumeirah-Tanger/61579468860371/"
                icon={<Facebook className="h-5 w-5" />}
                label="Facebook"
                tone="facebook"
                lang={lang}
              />
              <SocialCard
                href="https://www.tiktok.com/@jumeirah.tanger"
                icon={<TikTokIcon />}
                label="TikTok"
                tone="tiktok"
                lang={lang}
              />
              <SocialCard
                href="https://glovoapp.com/fr/ma/tanger/stores/jumeirah-tng"
                icon={<GlovoIcon />}
                label="Glovo"
                tone="glovo"
                lang={lang}
              />
            </div>

            <div className="mt-6 rounded-2xl border border-dashed border-border/70 bg-background/55 p-4">
              <p className="text-xs leading-6 text-navy/75 sm:text-sm">{copy.follow_us[lang]}</p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.05 }}
            className="rounded-3xl border border-border/60 bg-paper/90 p-3 shadow-[0_18px_50px_rgba(26,42,74,0.08)] sm:p-4"
          >
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl sm:aspect-[16/10]">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3238.041683986652!2d-5.8441130999999995!3d35.7497802!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xd0b870030a6a48d%3A0xde2bcd5023dd9762!2sJumeirah%20Tanger!5e0!3m2!1sfr!2sma!4v1781937780373!5m2!1sfr!2sma"
                className="absolute inset-0 h-full w-full border-0"
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title={copy.location_hint[lang]}
              />
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  );
}

function SocialCard({
  href,
  icon,
  label,
  tone,
  lang,
}: {
  href: string;
  icon: ReactNode;
  label: string;
  tone: "instagram" | "facebook" | "tiktok" | "glovo";
  lang: "fr" | "en" | "ar" | "nl" | "es";
}) {
  const toneClass =
    tone === "instagram"
      ? "from-rose-500/10 to-orange-500/10"
      : tone === "facebook"
        ? "from-sky-500/10 to-blue-500/10"
        : tone === "tiktok"
          ? "from-black/10 to-fuchsia-500/10"
          : "from-emerald-500/10 to-lime-500/10";

  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className={`flex items-center gap-4 rounded-2xl border border-border/60 bg-gradient-to-br ${toneClass} px-4 py-4 shadow-sm transition-transform duration-200 hover:-translate-y-0.5`}
    >
      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-paper/90 text-navy shadow-sm">
        {icon}
      </span>
      <div>
        <p className="text-sm font-medium uppercase tracking-[0.16em] text-navy">{label}</p>
        <p className="text-xs text-navy/60">{copy.platform_available[lang]}</p>
      </div>
    </a>
  );
}

function TikTokIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-5 w-5"
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M14 4v8.5a4.5 4.5 0 1 1-4-4.47" />
      <path d="M14 4c1.1 2.2 2.8 3.5 5 3.8" />
      <path d="M14 8.5v4.8" />
    </svg>
  );
}

function GlovoIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-5 w-5"
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M12 3.5c-3.5 0-6.5 2.8-6.5 6.3 0 4.7 6.5 10.7 6.5 10.7S18.5 14.5 18.5 9.8C18.5 6.3 15.5 3.5 12 3.5z" />
      <path d="M9.7 9.6h4.6" />
      <path d="M11.1 12.2h2.2" />
    </svg>
  );
}
