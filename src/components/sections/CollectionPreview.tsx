"use client";

import { products } from "@/data/products";
import { ProductCard } from "@/components/product/ProductCard";
import { SectionTitle } from "@/components/ui/SectionTitle";

export function CollectionPreview() {
  return (
    <section className="section-padding bg-gradient-to-b from-pearl via-white to-pearl relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gold/3 rounded-full blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-5 md:px-8">
        <SectionTitle
          label="The Collection"
          title="Three Islands, Three Stories"
          description="Each AQUALITHIA fragrance is designed as a destination. Explore the freshness of Skyland, the warmth of Woodland, and the sweetness of Dreamland."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {products.map((product, index) => (
            <ProductCard key={product.id} product={product} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
