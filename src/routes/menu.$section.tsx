import { createFileRoute, Link, notFound, useNavigate } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { ChevronLeft, Globe } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { FadeIn, Ornament } from "@/components/brand";
import { menuData, sections, type Section } from "@/lib/menu-data";
import { cat, t } from "@/lib/i18n";
import { useLang } from "@/lib/lang-store";

export const Route = createFileRoute("/menu/$section")({
  head: ({ params }) => ({
    meta: [
      { title: `Jumeirah — ${params.section}` },
      { name: "description", content: "Carte Jumeirah." },
    ],
  }),
  component: SectionPage,
  notFoundComponent: () => (
    <div className="p-10 text-center text-navy">Section introuvable</div>
  ),
  loader: ({ params }) => {
    const s = sections.find((x) => x.key === params.section);
    if (!s) throw notFound();
    return { section: s };
  },
});

function SectionPage() {
  const { section } = Route.useLoaderData() as { section: Section };
  const [lang] = useLang();
  const navigate = useNavigate();
  const [active, setActive] = useState(section.subcategories[0]?.key ?? "");
  const refs = useRef<Record<string, HTMLDivElement | null>>({});

  useEffect(() => {
    // intersection observer to update active tab on scroll
    const obs = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActive(visible.target.getAttribute("data-sub") || "");
      },
      { rootMargin: "-30% 0px -55% 0px", threshold: [0, 0.25, 0.5, 1] }
    );
    Object.values(refs.current).forEach((el) => el && obs.observe(el));
    return () => obs.disconnect();
  }, [section.key]);

  const scrollTo = (key: string) => {
    const el = refs.current[key];
    if (el) {
      const top = el.getBoundingClientRect().top + window.scrollY - 140;
      window.scrollTo({ top, behavior: "smooth" });
    }
  };

  return (
    <main className="min-h-screen bg-paper">
      {/* sticky header */}
      <header className="sticky top-0 z-40 bg-paper/95 backdrop-blur">
        <div className="max-w-5xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between">
          <button
            onClick={() => navigate({ to: "/menu" })}
            className="flex items-center gap-2 text-navy hover:text-gold transition-colors text-sm tracking-wider"
            aria-label={t.back[lang]}
          >
            <ChevronLeft className="w-4 h-4 rtl:rotate-180" />
            <span className="hidden sm:inline uppercase tracking-[0.2em] text-xs">{t.back[lang]}</span>
          </button>
          <Link to="/menu" className="font-serif text-lg sm:text-xl tracking-[0.2em] text-navy uppercase">
            Jumeirah
          </Link>
          <Link to="/" aria-label="Change language" className="text-navy hover:text-gold transition-colors p-2">
            <Globe className="w-5 h-5" />
          </Link>
        </div>
        <span className="gold-rule" />

        {/* breadcrumb */}
        <div className="max-w-5xl mx-auto px-5 sm:px-8 py-3 text-xs sm:text-sm text-navy/80 font-sans tracking-wide">
          <Link to="/menu" className="hover:text-gold transition-colors">{t.home[lang]}</Link>
          <span className="mx-2 text-gold">/</span>
          <span className="text-navy font-medium">{cat[section.key][lang]}</span>
        </div>

        {/* subcategory pills */}
        <div className="border-y border-gold/30 bg-paper">
          <div className="max-w-5xl mx-auto px-5 sm:px-8 py-3 flex gap-2 overflow-x-auto scrollbar-hide">
            {section.subcategories.map((s) => {
              const isActive = active === s.key;
              return (
                <button
                  key={s.key}
                  onClick={() => scrollTo(s.key)}
                  className={`shrink-0 relative px-4 py-1.5 text-xs sm:text-sm rounded-full border transition-all duration-200 uppercase tracking-[0.15em] ${
                    isActive
                      ? "bg-navy text-paper border-navy"
                      : "bg-paper text-navy border-navy/40 hover:border-navy"
                  }`}
                >
                  {cat[s.key][lang]}
                  {isActive && (
                    <span className="absolute -bottom-[6px] left-1/2 -translate-x-1/2 h-[2px] w-6 bg-gold" />
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </header>

      <FadeIn className="max-w-3xl mx-auto px-5 sm:px-8 pt-12 pb-6 text-center">
        <h2 className="font-serif text-3xl sm:text-5xl text-navy">{cat[section.key][lang]}</h2>
        <div className="mt-5 max-w-xs mx-auto">
          <Ornament />
        </div>
      </FadeIn>

      <section className="max-w-3xl mx-auto px-5 sm:px-8 pb-32">
        {section.subcategories.map((sub) => (
          <div
            key={sub.key}
            ref={(el) => { refs.current[sub.key] = el; }}
            data-sub={sub.key}
            className="pt-14 first:pt-6"
          >
            <SubcategoryHeader name={cat[sub.key][lang]} />
            <SubcategoryBody categoryKey={sub.categoryKey} lang={lang} />
          </div>
        ))}

        <div className="mt-20 max-w-sm mx-auto">
          <Ornament />
        </div>
      </section>
    </main>
  );
}

function SubcategoryHeader({ name }: { name: string }) {
  return (
    <div className="text-center mb-8">
      <Ornament />
      <h3 className="navy-head font-serif text-xl sm:text-2xl my-4">{name}</h3>
      <Ornament />
    </div>
  );
}

function SubcategoryBody({ categoryKey, lang }: { categoryKey: string; lang: "fr" | "en" | "ar" | "nl" }) {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const data: any = (menuData.menu as any)[categoryKey];
  if (!data) return null;

  // simple array of items
  if (Array.isArray(data)) {
    return <ItemList items={data} lang={lang} />;
  }

  // viandes / poissons : { plats, sauces }
  if ("plats" in data && "sauces" in data) {
    return (
      <div className="space-y-8">
        <ItemList items={data.plats} lang={lang} />
        <SubBlock title={t.sauces_au_choix[lang]} items={data.sauces} />
      </div>
    );
  }
  // pates : { types, plats }
  if ("plats" in data && "types" in data) {
    return (
      <div className="space-y-8">
        <SubBlock title={t.types_de_pates[lang]} items={data.types} />
        <ItemList items={data.plats} lang={lang} />
      </div>
    );
  }
  // glaces
  if ("prix_boule" in data) {
    return (
      <div className="space-y-8">
        <ItemRow name={t.par_boule[lang]} price={data.prix_boule} lang={lang} />
        <ItemRow name={t.milk_shake[lang]} price={data.milk_shake.prix} lang={lang} />
        <SubBlock title={t.parfums[lang]} items={data.parfums} />
      </div>
    );
  }
  // jus
  if ("normaux" in data) {
    return (
      <div className="space-y-8">
        <ItemList items={data.normaux} lang={lang} />
        <div>
          <h4 className="navy-head font-serif text-sm sm:text-base mb-4 text-center">
            <span className="inline-block px-3 bg-paper">{t.presses[lang]}</span>
          </h4>
          <ItemList items={data.presses} lang={lang} />
        </div>
        <p className="text-center text-xs text-navy/70 italic">
          {t.extra_gingembre[lang]}: <span className="price">{data.extra_gingembre} {t.currency[lang]}</span>
        </p>
      </div>
    );
  }
  // formule_enfants : { prix, options }
  if ("options" in data && "prix" in data) {
    return (
      <div className="space-y-6">
        <div className="text-center">
          <span className="price text-2xl sm:text-3xl">{data.prix} {t.currency[lang]}</span>
        </div>
        <ul className="space-y-3 max-w-md mx-auto">
          {data.options.map((o: string, i: number) => (
            <li key={i} className="text-center text-sm text-navy/90 border-t border-gold/40 pt-3 first:border-t-0 first:pt-0">
              {o}
            </li>
          ))}
        </ul>
      </div>
    );
  }
  return null;
}

function SubBlock({ title, items }: { title: string; items: string[] }) {
  return (
    <div className="text-center">
      <h4 className="navy-head font-serif text-sm sm:text-base mb-3">{title}</h4>
      <p className="text-sm text-navy/80 italic">
        {items.join(" · ")}
      </p>
    </div>
  );
}

function ItemList({ items, lang }: { items: { nom: string; prix?: number; description?: string }[]; lang: "fr" | "en" | "ar" | "nl" }) {
  return (
    <ul>
      {items.map((it, i) => (
        <motion.li
          key={`${it.nom}-${i}`}
          initial={{ opacity: 0, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ delay: Math.min(i, 8) * 0.04, duration: 0.4 }}
          className="border-b border-gold/40 last:border-b-0 py-4"
        >
          <ItemRowContent name={it.nom} price={it.prix} description={it.description} lang={lang} />
        </motion.li>
      ))}
    </ul>
  );
}

function ItemRow({ name, price, lang }: { name: string; price?: number; lang: "fr" | "en" | "ar" | "nl" }) {
  return (
    <div className="border-b border-gold/40 py-4">
      <ItemRowContent name={name} price={price} lang={lang} />
    </div>
  );
}

function ItemRowContent({
  name,
  price,
  description,
  lang,
}: {
  name: string;
  price?: number;
  description?: string;
  lang: "fr" | "en" | "ar" | "nl";
}) {
  return (
    <>
      <div className="flex items-baseline gap-2">
        <span className="font-sans font-medium text-ink text-[0.95rem] sm:text-base">{name}</span>
        <span className="dotted-fill" aria-hidden="true" />
        {typeof price === "number" && (
          <span className="price text-[0.95rem] sm:text-base shrink-0">
            {price} <span className="text-xs">{t.currency[lang]}</span>
          </span>
        )}
      </div>
      {description && (
        <p className="mt-1.5 text-xs sm:text-sm text-navy/60 italic font-serif leading-relaxed pr-16">
          {description}
        </p>
      )}
    </>
  );
}
