import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Wordmark, Ornament } from "@/components/brand";
import { languages, t, type Lang } from "@/lib/i18n";
import { useLang } from "@/lib/lang-store";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Jumeirah — Menu" },
      { name: "description", content: "Sélectionnez votre langue pour découvrir la carte du restaurant Jumeirah." },
    ],
  }),
  component: LanguageSplash,
});

function LanguageSplash() {
  const [, setLang] = useLang();
  const navigate = useNavigate();

  const choose = (l: Lang) => {
    setLang(l);
    navigate({ to: "/menu" });
  };

  return (
    <main className="min-h-screen bg-paper flex flex-col items-center justify-center px-6 py-16">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="flex flex-col items-center text-center w-full max-w-2xl"
      >
        <Wordmark size="lg" />
        <p className="mt-4 text-xs sm:text-sm tracking-[0.35em] uppercase text-navy/70 font-sans">
          Restaurant &nbsp;·&nbsp; Café
        </p>

        <div className="my-12 sm:my-16 w-full">
          <Ornament />
        </div>

        <div className="space-y-1.5 mb-10">
          {languages.map((l) => (
            <p
              key={l.code}
              className="text-xs sm:text-sm text-navy/70 italic font-serif"
              style={l.code === "ar" ? { fontFamily: "Cairo, sans-serif" } : undefined}
            >
              {t.select_language[l.code]}
            </p>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full max-w-md">
          {languages.map((l, i) => (
            <motion.button
              key={l.code}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 + i * 0.08 }}
              onClick={() => choose(l.code)}
              className="group relative border border-navy bg-paper text-navy px-6 py-4 transition-all duration-300 hover:bg-navy hover:text-paper overflow-hidden"
              dir={l.code === "ar" ? "rtl" : "ltr"}
            >
              <span className="flex items-center justify-center gap-3 font-sans tracking-wider text-sm sm:text-base">
                <span className="text-xl">{l.flag}</span>
                <span style={l.code === "ar" ? { fontFamily: "Cairo, sans-serif" } : undefined}>
                  {l.native}
                </span>
              </span>
              <span className="absolute bottom-0 left-1/2 -translate-x-1/2 h-[2px] w-0 bg-gold transition-all duration-300 group-hover:w-1/2" />
            </motion.button>
          ))}
        </div>
      </motion.div>
    </main>
  );
}
