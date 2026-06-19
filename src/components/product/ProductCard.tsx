"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Product } from "@/data/products";
import { generateQuickOrderUrl } from "@/lib/whatsapp";

interface ProductCardProps {
  product: Product;
  index?: number;
}

const variantAccents: Record<string, string> = {
  skyland: "from-skyland-primary/20 to-skyland-secondary/10",
  woodland: "from-woodland-primary/20 to-woodland-accent/10",
  dreamland: "from-dreamland-primary/20 to-dreamland-accent/10",
};

const variantGlows: Record<string, string> = {
  skyland: "glow-skyland",
  woodland: "glow-woodland",
  dreamland: "glow-dreamland",
};

export function ProductCard({ product, index = 0 }: ProductCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, delay: index * 0.15, ease: [0.22, 1, 0.36, 1] }}
      className="group"
    >
      <div
        className={`relative rounded-3xl overflow-hidden bg-gradient-to-b ${variantAccents[product.slug]} border border-white/40 hover:border-gold/30 transition-all duration-500 hover:-translate-y-2 ${variantGlows[product.slug]}`}
      >
        <div className="relative h-72 md:h-80 flex items-center justify-center p-8 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-white/50" />
          <Image
            src={product.images.bottle}
            alt={product.name}
            width={280}
            height={280}
            className="relative z-10 object-contain h-full w-auto group-hover:scale-105 transition-transform duration-700"
          />
        </div>

        <div className="relative p-6 md:p-8 bg-white/60 backdrop-blur-sm">
          <p className="text-xs text-gold tracking-[0.2em] uppercase mb-2 font-medium">
            {product.scentFamily}
          </p>
          <h3 className="font-serif text-xl md:text-2xl text-navy mb-3">
            {product.name}
          </h3>
          <p className="text-sm text-navy/60 leading-relaxed mb-5 line-clamp-2">
            {product.shortDescription}
          </p>

          <div className="flex flex-wrap gap-2 mb-6">
            {product.notes.top.slice(0, 3).map((note) => (
              <span
                key={note}
                className="text-xs px-3 py-1 rounded-full bg-navy/5 text-navy/60"
              >
                {note}
              </span>
            ))}
          </div>

          <div className="flex flex-col sm:flex-row gap-3">
            <Link
              href={`/products/${product.slug}`}
              className="flex-1 text-center px-5 py-3 rounded-full bg-navy text-pearl text-sm font-medium tracking-wide hover:bg-navy-light transition-colors"
            >
              View Details
            </Link>
            <a
              href={generateQuickOrderUrl(product.variantName)}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 text-center px-5 py-3 rounded-full bg-gold/15 text-gold text-sm font-medium tracking-wide border border-gold/30 hover:bg-gold hover:text-navy transition-all"
            >
              Pre-Order
            </a>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
