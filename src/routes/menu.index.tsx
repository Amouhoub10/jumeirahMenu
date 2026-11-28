import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Globe, MapPinned } from "lucide-react";
import { FadeIn, Ornament } from "@/components/brand";
import { copy } from "@/lib/content";
import { sections } from "@/lib/menu-data";
import { useLang } from "@/lib/lang-store";
import { menuLabel, useMenuSections } from "@/lib/menu-structure";

export const Route = createFileRoute("/menu/")({
  component: CategoriesPage,
});

function CategoriesPage() {
  const [lang] = useLang();
  const { data: menuSections = sections } = useMenuSections();

  return (
    <main className="min-h-screen bg-transparent">
      {/* sticky top bar */}
      <header className="sticky top-0 z-40 bg-paper/90 backdrop-blur-xl border-b border-border/60 shadow-sm">
        <div className="max-w-5xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between">
          <Link
            to="/menu"
            className="font-serif text-xl sm:text-2xl tracking-[0.2em] text-navy uppercase"
          >
            Jumeirah Tanger
          </Link>
          <div className="flex items-center gap-1 sm:gap-2">
            <Link
              to="/trouvez-nous"
              className="inline-flex items-center gap-2 rounded-full border border-border/60 bg-paper/80 px-3 py-2 text-xs font-medium tracking-[0.16em] uppercase text-navy shadow-sm backdrop-blur transition-all hover:border-gold/60 hover:text-gold"
            >
              <MapPinned className="h-4 w-4" />
              <span className="hidden sm:inline">{copy.find_us[lang]}</span>
            </Link>

            <Link
              to="/"
              aria-label={copy.change_language[lang]}
              className="text-navy hover:text-gold transition-colors p-2"
            >
              <Globe className="w-5 h-5" />
            </Link>
          </div>
        </div>
        <span className="gold-rule" />
      </header>

      <FadeIn className="max-w-5xl mx-auto px-5 sm:px-8 pt-12 sm:pt-16 pb-6 text-center">
        <p className="text-[0.65rem] sm:text-xs tracking-[0.4em] uppercase text-gold mb-3">
          {copy.est[lang]}
        </p>
        <h2 className="font-serif text-3xl sm:text-5xl text-navy">{copy.menu[lang]}</h2>
        <div className="mt-6 max-w-xs mx-auto">
          <Ornament />
        </div>
      </FadeIn>

      <section className="max-w-5xl mx-auto px-5 sm:px-8 pb-24">
        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 mt-10">
          {menuSections.map((s, i) => (
            <motion.li
              key={s.key}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.05 * i, duration: 0.5 }}
            >
              <Link
                to="/menu/$section"
                params={{ section: s.key }}
                className="group relative block rounded-2xl border border-border/70 bg-paper/92 px-6 py-8 shadow-[0_10px_30px_rgba(26,42,74,0.06)] transition-all duration-300 hover:bg-navy active:scale-[0.99] sm:py-10"
              >
                <span className="block text-[0.65rem] tracking-[0.35em] text-gold/80 group-hover:text-gold mb-2">
                  0{i + 1}
                </span>
                <h3 className="font-serif text-2xl sm:text-3xl text-navy group-hover:text-paper uppercase tracking-wider transition-colors duration-300">
                  {menuLabel(s.key, lang, s.label)}
                </h3>
                <span className="block text-xs mt-3 text-navy/60 group-hover:text-paper/80 font-sans tracking-wide">
                  {s.subcategories.length} {copy.subcategories[lang]}
                </span>
              </Link>
            </motion.li>
          ))}
        </ul>

        {/* Google Reviews Section */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="mt-16 rounded-2xl border border-border/70 bg-paper/92 p-6 sm:p-10 shadow-[0_10px_30px_rgba(26,42,74,0.06)] text-center max-w-2xl mx-auto"
        >
          <div className="flex flex-col items-center gap-4">
            {/* Google Logo / Star Representation */}
            <div className="flex items-center gap-2">
              <span className="font-sans font-bold tracking-wider text-navy text-lg sm:text-xl">
                <span className="text-[#4285F4]">G</span>
                <span className="text-[#EA4335]">o</span>
                <span className="text-[#FBBC05]">o</span>
                <span className="text-[#4285F4]">g</span>
                <span className="text-[#34A853]">l</span>
                <span className="text-[#EA4335]">e</span>
              </span>
              <span className="text-navy/40 text-sm">|</span>
              <span className="text-xs uppercase tracking-[0.2em] text-navy/70">Reviews</span>
            </div>

            {/* Stars */}
            <div className="flex gap-1">
              {[...Array(5)].map((_, i) => (
                <svg
                  key={i}
                  className="w-5 h-5 fill-gold stroke-gold"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
                </svg>
              ))}
            </div>

            <h3 className="font-serif text-xl sm:text-2xl text-navy">
              {copy.google_reviews_title[lang]}
            </h3>

            <p className="text-sm sm:text-base text-navy/60 max-w-md">
              {copy.google_reviews_subtitle[lang]}
            </p>

            <a
              href="https://search.google.com/local/writereview?placeid=ChIJjaSmMACHCw0RYpfdI1DNK94"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-flex items-center justify-center rounded-full bg-navy text-paper border border-navy px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.16em] transition-all hover:bg-gold hover:border-gold hover:text-navy shadow-sm"
            >
              {copy.google_reviews_button[lang]}
            </a>
          </div>
        </motion.div>

        <div className="mt-16 max-w-sm mx-auto">
          <Ornament />
        </div>
      </section>
    </main>
  );
}
