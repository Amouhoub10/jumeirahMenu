import { createFileRoute, useNavigate, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { MapPinned } from "lucide-react";
import { Wordmark, Ornament } from "@/components/brand";
import { languages, copy, type Lang } from "@/lib/content";
import { useLang } from "@/lib/lang-store";

export const Route = createFileRoute("/")({
  component: LanguageSplash,
});

function LanguageSplash() {
  const [lang, setLang] = useLang();
  const navigate = useNavigate();

  const choose = (l: Lang) => {
    setLang(l);
    navigate({ to: "/menu" });
  };

  return (
    <main className="relative flex min-h-screen flex-col items-center justify-center bg-transparent px-6 py-16">
      <div className="absolute right-4 top-4 flex items-center gap-2 sm:right-8 sm:top-8">
        <Link
          to="/trouvez-nous"
          className="inline-flex items-center gap-2 rounded-full border border-border/60 bg-paper/80 px-3 py-2 text-xs font-medium tracking-[0.16em] uppercase text-navy shadow-sm backdrop-blur transition-all hover:border-gold/60 hover:text-gold"
        >
          <MapPinned className="h-4 w-4" />
          <span className="hidden sm:inline">{copy.find_us[lang]}</span>
        </Link>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="flex w-full max-w-2xl flex-col items-center rounded-[1.75rem] border border-paper/50 bg-paper/35 px-6 py-10 text-center shadow-[0_16px_50px_rgba(26,42,74,0.08)] backdrop-blur-md sm:px-10 sm:py-12"
      >
        <Wordmark size="lg" />
        <p className="mt-4 text-xs uppercase tracking-[0.35em] text-navy/70 sm:text-sm font-sans">
          {copy.tagline[lang]}
        </p>

        <div className="my-12 w-full sm:my-16">
          <Ornament />
        </div>

        <div className="mb-10 space-y-1.5">
          {languages.map((l) => (
            <p
              key={l.code}
              className="text-xs italic text-navy/70 sm:text-sm font-serif"
              style={l.code === "ar" ? { fontFamily: "Cairo, sans-serif" } : undefined}
            >
              {copy.select_language[l.code]}
            </p>
          ))}
        </div>

        <div className="grid w-full max-w-md grid-cols-1 gap-4 sm:grid-cols-2">
          {languages.map((l, i) => (
            <motion.button
              key={l.code}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 + i * 0.08 }}
              onClick={() => choose(l.code)}
              className="group relative overflow-hidden border border-navy bg-paper px-6 py-4 text-navy transition-all duration-300 hover:bg-navy hover:text-paper"
              dir={l.code === "ar" ? "rtl" : "ltr"}
            >
              <span className="flex items-center justify-center gap-3 font-sans text-sm tracking-wider sm:text-base">
                <span className="text-xl">{l.flag}</span>
                <span style={l.code === "ar" ? { fontFamily: "Cairo, sans-serif" } : undefined}>
                  {l.native}
                </span>
              </span>
              <span className="absolute bottom-0 left-1/2 h-[2px] w-0 -translate-x-1/2 bg-gold transition-all duration-300 group-hover:w-1/2" />
            </motion.button>
          ))}
        </div>
      </motion.div>
    </main>
  );
}
