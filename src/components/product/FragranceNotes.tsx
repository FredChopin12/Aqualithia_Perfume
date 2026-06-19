"use client";

import { motion } from "framer-motion";

interface FragranceNotesProps {
  top: string[];
  middle: string[];
  base: string[];
  variant?: string;
}

const variantColors: Record<string, { top: string; middle: string; base: string }> = {
  skyland: {
    top: "from-skyland-primary/30 to-skyland-primary/10",
    middle: "from-skyland-secondary/30 to-skyland-secondary/10",
    base: "from-skyland-accent/30 to-skyland-accent/10",
  },
  woodland: {
    top: "from-woodland-accent/30 to-woodland-accent/10",
    middle: "from-woodland-primary/30 to-woodland-primary/10",
    base: "from-woodland-secondary/30 to-woodland-secondary/10",
  },
  dreamland: {
    top: "from-dreamland-accent/30 to-dreamland-accent/10",
    middle: "from-dreamland-primary/30 to-dreamland-primary/10",
    base: "from-dreamland-secondary/30 to-dreamland-secondary/10",
  },
};

export function FragranceNotes({ top, middle, base, variant = "skyland" }: FragranceNotesProps) {
  const colors = variantColors[variant] || variantColors.skyland;

  const layers = [
    { label: "Top Notes", notes: top, gradient: colors.top, width: "max-w-sm" },
    { label: "Middle Notes", notes: middle, gradient: colors.middle, width: "max-w-md" },
    { label: "Base Notes", notes: base, gradient: colors.base, width: "max-w-lg" },
  ];

  return (
    <div className="flex flex-col items-center gap-6">
      {layers.map((layer, i) => (
        <motion.div
          key={layer.label}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: i * 0.15 }}
          className={`w-full ${layer.width} mx-auto`}
        >
          <div
            className={`rounded-2xl p-6 md:p-8 bg-gradient-to-b ${layer.gradient} border border-white/40 text-center`}
          >
            <p className="text-xs tracking-[0.25em] uppercase text-gold mb-3 font-medium">
              {layer.label}
            </p>
            <div className="flex flex-wrap justify-center gap-2">
              {layer.notes.map((note) => (
                <span
                  key={note}
                  className="px-4 py-1.5 rounded-full bg-white/50 text-navy/80 text-sm"
                >
                  {note}
                </span>
              ))}
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  );
}
