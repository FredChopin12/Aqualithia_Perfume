"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { products } from "@/data/products";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { FadeIn } from "@/components/ui/FadeIn";

const variantGradients: Record<string, string> = {
  skyland: "from-skyland-primary/10 via-transparent to-skyland-secondary/5",
  woodland: "from-woodland-primary/10 via-transparent to-woodland-accent/5",
  dreamland: "from-dreamland-primary/10 via-transparent to-dreamland-accent/5",
};

export function FragranceJourney() {
  return (
    <section className="section-padding bg-pearl relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-b from-navy/5 to-transparent" />

      <div className="relative max-w-7xl mx-auto px-5 md:px-8">
        <SectionTitle
          label="Fragrance Journey"
          title="Explore Each Land"
          description="Every AQUALITHIA fragrance is a world of its own. Find the island that speaks to you."
        />

        <div className="space-y-16 md:space-y-24">
          {products.map((product, i) => (
            <FadeIn key={product.id} delay={0.1}>
              <Link href={`/products/${product.slug}`} className="block group">
                <div
                  className={`relative rounded-3xl overflow-hidden bg-gradient-to-r ${variantGradients[product.slug]} border border-white/40 hover:border-gold/20 transition-all duration-500`}
                >
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8 p-8 md:p-12 items-center">
                    <div className={`${i % 2 === 1 ? "md:order-2" : ""}`}>
                      <p className="text-xs text-gold tracking-[0.25em] uppercase mb-3 font-medium">
                        {product.theme}
                      </p>
                      <h3 className="font-serif text-2xl md:text-3xl text-navy mb-4">
                        {product.name}
                      </h3>
                      <p className="text-navy/60 leading-relaxed mb-6">
                        {product.story}
                      </p>
                      <div className="flex flex-wrap gap-2 mb-6">
                        {product.notes.top.slice(0, 3).map((note) => (
                          <span
                            key={note}
                            className="text-xs px-3 py-1.5 rounded-full bg-white/60 text-navy/70"
                          >
                            {note}
                          </span>
                        ))}
                        <span className="text-xs px-3 py-1.5 rounded-full bg-gold/10 text-gold">
                          +{product.notes.middle.length + product.notes.base.length} more
                        </span>
                      </div>
                      <span className="text-sm text-gold group-hover:text-gold-light transition-colors">
                        Explore this land →
                      </span>
                    </div>

                    <motion.div
                      className={`flex items-center justify-center ${i % 2 === 1 ? "md:order-1" : ""}`}
                      whileHover={{ scale: 1.02 }}
                      transition={{ duration: 0.4 }}
                    >
                      <Image
                        src={product.images.bottle}
                        alt={product.name}
                        width={320}
                        height={320}
                        className="object-contain w-full max-w-xs h-auto drop-shadow-xl"
                      />
                    </motion.div>
                  </div>
                </div>
              </Link>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
