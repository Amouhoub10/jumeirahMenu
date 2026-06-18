import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Globe } from "lucide-react";
import { FadeIn, Ornament } from "@/components/brand";
import { sections } from "@/lib/menu-data";
import { cat, t } from "@/lib/i18n";
import { useLang } from "@/lib/lang-store";

export const Route = createFileRoute("/menu/")({
  head: () => ({
    meta: [
      { title: "Jumeirah — Catégories" },
      { name: "description", content: "Parcourez les catégories du menu Jumeirah." },
    ],
  }),
  component: CategoriesPage,
});

function CategoriesPage() {
  const [lang] = useLang();

  return (
    <main className="min-h-screen bg-paper">
      {/* sticky top bar */}
      <header className="sticky top-0 z-40 bg-paper/95 backdrop-blur border-b border-transparent">
        <div className="max-w-5xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between">
          <Link to="/menu" className="font-serif text-xl sm:text-2xl tracking-[0.2em] text-navy uppercase">
            Jumeirah
          </Link>
          <Link
            to="/"
            aria-label="Change language"
            className="text-navy hover:text-gold transition-colors p-2"
          >
            <Globe className="w-5 h-5" />
          </Link>
        </div>
        <span className="gold-rule" />
      </header>

      <FadeIn className="max-w-5xl mx-auto px-5 sm:px-8 pt-12 sm:pt-16 pb-6 text-center">
        <p className="text-[0.65rem] sm:text-xs tracking-[0.4em] uppercase text-gold mb-3">
          {t.est[lang]}
        </p>
        <h2 className="font-serif text-3xl sm:text-5xl text-navy">{t.menu[lang]}</h2>
        <div className="mt-6 max-w-xs mx-auto">
          <Ornament />
        </div>
      </FadeIn>

      <section className="max-w-5xl mx-auto px-5 sm:px-8 pb-24">
        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 mt-10">
          {sections.map((s, i) => (
            <motion.li
              key={s.key}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.05 * i, duration: 0.5 }}
            >
              <Link
                to="/menu/$section"
                params={{ section: s.key }}
                className="group relative block bg-paper border-b-2 border-gold px-6 py-8 sm:py-10 transition-all duration-300 hover:bg-navy active:scale-[0.99]"
              >
                <span className="block text-[0.65rem] tracking-[0.35em] text-gold/80 group-hover:text-gold mb-2">
                  0{i + 1}
                </span>
                <h3 className="font-serif text-2xl sm:text-3xl text-navy group-hover:text-paper uppercase tracking-wider transition-colors duration-300">
                  {cat[s.key][lang]}
                </h3>
                <span className="block text-xs mt-3 text-navy/60 group-hover:text-paper/80 font-sans tracking-wide">
                  {s.subcategories.length} {lang === "fr" ? "sous-catégories" : lang === "ar" ? "فئات فرعية" : lang === "nl" ? "subcategorieën" : "subcategories"}
                </span>
              </Link>
            </motion.li>
          ))}
        </ul>

        <div className="mt-16 max-w-sm mx-auto">
          <Ornament />
        </div>
      </section>
    </main>
  );
}
