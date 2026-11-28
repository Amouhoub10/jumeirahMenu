import { useNavigate } from "@tanstack/react-router";
import { motion } from "framer-motion";

export function Wordmark({ size = "md" }: { size?: "sm" | "md" | "lg" }) {
  const cls = size === "lg" ? "text-5xl sm:text-6xl md:text-7xl" : size === "sm" ? "text-2xl" : "text-3xl sm:text-4xl";
  const navigate = useNavigate();
  return (
    <button onClick={() => navigate({ to: "/" })} className="inline-flex flex-col items-center gap-2 group">
      <h1 className={`font-serif tracking-[0.18em] uppercase text-navy ${cls} font-medium`}>
        Jumeirah Tanger
      </h1>
      <Ornament />
    </button>
  );
}

export function Ornament({ wide = false }: { wide?: boolean }) {
  return (
    <div className={`ornament mx-auto ${wide ? "w-full" : "w-32 sm:w-40"}`}>
      <span className="h-px bg-gold flex-1" />
      <span className="text-gold text-sm leading-none">✦</span>
      <span className="h-px bg-gold flex-1" />
    </div>
  );
}

export function FadeIn({
  children,
  delay = 0,
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
