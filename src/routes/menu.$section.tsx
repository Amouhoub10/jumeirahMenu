import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { ChevronLeft, Globe, MapPinned } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { FadeIn, Ornament } from "@/components/brand";
import { copy, type Lang } from "@/lib/content";
import { useCategoryData } from "@/lib/menu-api";
import { sections } from "@/lib/menu-data";
import { useLang } from "@/lib/lang-store";
import { menuLabel, useMenuSections, type MenuSection } from "@/lib/menu-structure";

export const Route = createFileRoute("/menu/$section")({
  component: SectionPage,
  notFoundComponent: () => <div className="p-10 text-center text-navy">Section introuvable</div>,
});

function SectionPage() {
  const { section: sectionKey } = Route.useParams();
  const { data: menuSections = sections as MenuSection[] } = useMenuSections();
  const section = menuSections.find((item) => item.key === sectionKey);
  const [lang] = useLang();
  const navigate = useNavigate();
  const [active, setActive] = useState(section?.subcategories[0]?.key ?? "");
  const refs = useRef<Record<string, HTMLDivElement | null>>({});
  const pillsContainerRef = useRef<HTMLDivElement | null>(null);
  const pillButtonsRef = useRef<Record<string, HTMLButtonElement | null>>({});

  useEffect(() => {
    if (section?.subcategories[0] && !section.subcategories.some((subcategory) => subcategory.key === active)) {
      setActive(section.subcategories[0].key);
    }
  }, [section, active]);

  useEffect(() => {
    // intersection observer to update active tab on scroll
    const obs = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActive(visible.target.getAttribute("data-sub") || "");
      },
      { rootMargin: "-30% 0px -55% 0px", threshold: [0, 0.25, 0.5, 1] },
    );
    Object.values(refs.current).forEach((el) => el && obs.observe(el));
    return () => obs.disconnect();
  }, [section?.key]);

  // Auto-scroll the pills container to show the active category
  useEffect(() => {
    const container = pillsContainerRef.current;
    const activeButton = pillButtonsRef.current[active];
    if (container && activeButton) {
      const containerRect = container.getBoundingClientRect();
      const buttonRect = activeButton.getBoundingClientRect();

      // Check if button is out of view
      if (buttonRect.left < containerRect.left) {
        // Scroll left
        container.scrollBy({ left: buttonRect.left - containerRect.left - 20, behavior: "smooth" });
      } else if (buttonRect.right > containerRect.right) {
        // Scroll right
        container.scrollBy({
          left: buttonRect.right - containerRect.right + 20,
          behavior: "smooth",
        });
      }
    }
  }, [active]);

  const scrollTo = (key: string) => {
    const el = refs.current[key];
    if (el) {
      const top = el.getBoundingClientRect().top + window.scrollY - 140;
      window.scrollTo({ top, behavior: "smooth" });
    }
  };

  if (!section) return <div className="p-10 text-center text-navy">Section introuvable</div>;

  return (
    <main className="min-h-screen bg-transparent">
      {/* sticky header */}
      <header className="sticky top-0 z-40 bg-paper/90 backdrop-blur-xl border-b border-border/60 shadow-sm">
        <div className="max-w-5xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between">
          <button
            onClick={() => navigate({ to: "/menu" })}
            className="flex items-center gap-2 text-navy hover:text-gold transition-colors text-sm tracking-wider"
            aria-label={copy.back[lang]}
          >
            <ChevronLeft className="w-4 h-4 rtl:rotate-180" />
            <span className="hidden sm:inline uppercase tracking-[0.2em] text-xs">
              {copy.back[lang]}
            </span>
          </button>
          <Link
            to="/menu"
            className="font-serif text-lg sm:text-xl tracking-[0.2em] text-navy uppercase"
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

        {/* breadcrumb */}
        <div className="max-w-5xl mx-auto px-5 sm:px-8 py-3 text-xs sm:text-sm text-navy/80 font-sans tracking-wide">
          <Link to="/menu" className="hover:text-gold transition-colors">
            {copy.home[lang]}
          </Link>
          <span className="mx-2 text-gold">/</span>
          <span className="text-navy font-medium">{menuLabel(section.key, lang, section.label)}</span>
        </div>

        {/* subcategory pills */}
        <div className="bg-paper/90">
          <div
            className="max-w-5xl mx-auto px-5 sm:px-8 py-3 flex gap-2 overflow-x-auto scrollbar-hide"
            ref={pillsContainerRef}
          >
            {section.subcategories.map((s) => {
              const isActive = active === s.key;
              return (
                <button
                  key={s.key}
                  ref={(el) => {
                    pillButtonsRef.current[s.key] = el;
                  }}
                  onClick={() => scrollTo(s.key)}
                  className={`shrink-0 relative px-4 py-1.5 text-xs sm:text-sm rounded-full border transition-all duration-200 uppercase tracking-[0.15em] ${
                    isActive
                      ? "bg-navy text-paper border-navy shadow-sm"
                      : "bg-paper/95 text-navy border-navy/30 hover:border-navy/60"
                  }`}
                >
                  {menuLabel(s.key, lang, s.label)}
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
        <h2 className="font-serif text-3xl sm:text-5xl text-navy">
          {menuLabel(section.key, lang, section.label)}
        </h2>
        <div className="mt-5 max-w-xs mx-auto">
          <Ornament />
        </div>
      </FadeIn>

      <section className="max-w-3xl mx-auto px-5 sm:px-8 pb-32">
        {section.subcategories.map((sub) => (
          <motion.div
            key={sub.key}
            ref={(el) => {
              refs.current[sub.key] = el;
            }}
            data-sub={sub.key}
            className="pt-14 first:pt-6"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
          >
            <SubcategoryHeader name={menuLabel(sub.key, lang, sub.label)} />
            <SubcategoryBody categoryKey={sub.categoryKey} lang={lang} />
          </motion.div>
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
      <h3 className="navy-head font-serif text-xl sm:text-2xl">{name}</h3>
    </div>
  );
}

function SubcategoryBody({ categoryKey, lang }: { categoryKey: string; lang: Lang }) {
  const { data, isLoading } = useCategoryData(categoryKey);

  if (isLoading) {
    return (
      <p className="text-center text-sm text-navy/50 py-6 animate-pulse">Chargement…</p>
    );
  }

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const categoryData: any = data;
  if (!categoryData) return null;

  // simple array of items
  if (Array.isArray(categoryData)) {
    return <ItemList items={categoryData} lang={lang} />;
  }

  // viandes / poissons : { plats, sauces }
  if ("plats" in categoryData && "sauces" in categoryData) {
    return (
      <div className="space-y-8">
        <ItemList items={categoryData.plats} lang={lang} />
        <SubBlock title={copy.sauces_au_choix[lang]} items={categoryData.sauces} lang={lang} />
        {"garnitures" in categoryData && (
          <SubBlock
            title={copy.garnitures_au_choix[lang]}
            items={categoryData.garnitures}
            lang={lang}
          />
        )}
      </div>
    );
  }
  // pates : { types, plats }
  if ("plats" in categoryData && "types" in categoryData) {
    return (
      <div className="space-y-8">
        <SubBlock title={copy.types_de_pates[lang]} items={categoryData.types} lang={lang} />
        <ItemList items={categoryData.plats} lang={lang} />
      </div>
    );
  }
  // glaces
  if ("prix_boule" in categoryData) {
    return (
      <div className="space-y-8">
        <ItemRow name={copy.par_boule[lang]} price={categoryData.prix_boule} lang={lang} />
        <ItemRow name={copy.milk_shake[lang]} price={categoryData.milk_shake.prix} lang={lang} />
        <SubBlock title={copy.parfums[lang]} items={categoryData.parfums} lang={lang} />
      </div>
    );
  }
  // jus
  if ("normaux" in categoryData) {
    return (
      <div className="space-y-8">
        <ItemList items={categoryData.normaux} lang={lang} />
        <div>
          <h4 className="navy-head font-serif text-sm sm:text-base mb-4 text-center">
            <span className="inline-block px-3 bg-paper">{copy.presses[lang]}</span>
          </h4>
          <ItemList items={categoryData.presses} lang={lang} />
        </div>
        <p className="text-center text-xs text-navy/70 italic">
          {copy.extra_gingembre[lang]}:{" "}
          <span className="price">
            {categoryData.extra_gingembre} {copy.currency[lang]}
          </span>
        </p>
      </div>
    );
  }
  // formule_enfants : { prix, options }
  if ("options" in categoryData && "prix" in categoryData) {
    return (
      <div className="space-y-6">
        <div className="text-center">
          <span className="price text-2xl sm:text-3xl">
            {categoryData.prix} {copy.currency[lang]}
          </span>
        </div>
        <ul className="space-y-3 max-w-md mx-auto">
          {categoryData.options.map((o: Record<Lang, string>, i: number) => (
            <li
              key={i}
              className="text-center text-sm text-navy/90 border-t border-gold/40 pt-3 first:border-t-0 first:pt-0"
            >
              {o[lang]}
            </li>
          ))}
        </ul>
      </div>
    );
  }
  return null;
}

function SubBlock({
  title,
  items,
  lang,
}: {
  title: string;
  items: Record<Lang, string>[];
  lang: Lang;
}) {
  return (
    <div className="text-center">
      <h4 className="navy-head font-serif text-sm sm:text-base mb-3">{title}</h4>
      <p className="text-sm text-navy/80 italic">{items.map((it) => it[lang]).join(" · ")}</p>
    </div>
  );
}

function ItemList({
  items,
  lang,
}: {
  items: { nom: Record<Lang, string>; prix?: number; description?: Record<Lang, string> }[];
  lang: Lang;
}) {
  return (
    <ul>
      {items.map((it, i) => (
        <motion.li
          key={`${it.nom[lang]}-${i}`}
          initial={{ opacity: 0, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ delay: Math.min(i, 8) * 0.04, duration: 0.4 }}
          className="border-b border-gold/40 last:border-b-0 py-4"
        >
          <ItemRowContent
            name={it.nom[lang]}
            price={it.prix}
            description={it.description ? it.description[lang] : undefined}
            lang={lang}
          />
        </motion.li>
      ))}
    </ul>
  );
}

function ItemRow({ name, price, lang }: { name: string; price?: number; lang: Lang }) {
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
  lang: Lang;
}) {
  return (
    <>
      <div className="flex items-baseline gap-2">
        <span className="font-sans font-medium text-ink text-[0.95rem] sm:text-base">{name}</span>
        <span className="dotted-fill" aria-hidden="true" />
        {typeof price === "number" && (
          <span className="price text-[0.95rem] sm:text-base shrink-0">
            {price} <span className="text-xs">{copy.currency[lang]}</span>
          </span>
        )}
      </div>
      {description && (
        <p className="mt-1.5 text-sm sm:text-base text-navy/60 italic font-serif leading-relaxed pr-16">
          {description}
        </p>
      )}
    </>
  );
}
