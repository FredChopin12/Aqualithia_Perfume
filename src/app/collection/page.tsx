import type { Metadata } from "next";
import { products } from "@/data/products";
import { ProductCard } from "@/components/product/ProductCard";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { FadeIn } from "@/components/ui/FadeIn";
import { Button } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Collection | AQUALITHIA — Three Islands, Three Fragrances",
  description:
    "Explore the AQUALITHIA perfume collection: Skyland for freshness, Woodland for warmth, and Dreamland for sweetness. Each fragrance is inspired by a unique island world.",
  openGraph: {
    title: "Collection | AQUALITHIA",
    description:
      "Explore the AQUALITHIA perfume collection: Skyland, Woodland, and Dreamland.",
  },
};

export default function CollectionPage() {
  return (
    <>
      <section className="relative pt-32 pb-20 md:pt-40 md:pb-28 bg-navy overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-0 left-1/3 w-96 h-96 bg-gold/5 rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-mist/5 rounded-full blur-3xl" />
        </div>
        <div className="relative max-w-4xl mx-auto px-5 md:px-8 text-center">
          <FadeIn>
            <p className="text-gold text-xs tracking-[0.4em] uppercase mb-5 font-medium">
              The Collection
            </p>
            <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl text-pearl font-medium leading-tight mb-6">
              Three Islands, Three Stories
            </h1>
            <p className="text-silver/60 text-base md:text-lg leading-relaxed max-w-xl mx-auto">
              Each AQUALITHIA fragrance represents a different world. Find the
              island that resonates with your soul.
            </p>
          </FadeIn>
        </div>
      </section>

      <section className="section-padding bg-pearl relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gold/3 rounded-full blur-3xl" />
        <div className="relative max-w-7xl mx-auto px-5 md:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {products.map((product, index) => (
              <ProductCard key={product.id} product={product} index={index} />
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-gradient-to-b from-pearl to-white">
        <div className="max-w-4xl mx-auto px-5 md:px-8">
          <FadeIn>
            <div className="rounded-3xl bg-white/60 border border-white/60 p-8 md:p-12">
              <h2 className="font-serif text-2xl md:text-3xl text-navy mb-6 text-center">
                Compare the Islands
              </h2>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-navy/10">
                      <th className="py-3 px-4 text-left font-medium text-navy/60">Feature</th>
                      {products.map((p) => (
                        <th key={p.id} className="py-3 px-4 text-center font-serif text-navy">
                          {p.variantName}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="text-navy/70">
                    <tr className="border-b border-navy/5">
                      <td className="py-3 px-4 font-medium">Scent Family</td>
                      {products.map((p) => (
                        <td key={p.id} className="py-3 px-4 text-center">{p.scentFamily}</td>
                      ))}
                    </tr>
                    <tr className="border-b border-navy/5">
                      <td className="py-3 px-4 font-medium">Character</td>
                      {products.map((p) => (
                        <td key={p.id} className="py-3 px-4 text-center">{p.mood.join(", ")}</td>
                      ))}
                    </tr>
                    <tr className="border-b border-navy/5">
                      <td className="py-3 px-4 font-medium">Top Notes</td>
                      {products.map((p) => (
                        <td key={p.id} className="py-3 px-4 text-center">{p.notes.top.slice(0, 2).join(", ")}</td>
                      ))}
                    </tr>
                    <tr>
                      <td className="py-3 px-4 font-medium">Best For</td>
                      {products.map((p) => (
                        <td key={p.id} className="py-3 px-4 text-center">{p.occasion[0]}</td>
                      ))}
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      <section className="py-20 bg-navy text-center">
        <div className="max-w-2xl mx-auto px-5 md:px-8">
          <FadeIn>
            <h2 className="font-serif text-2xl md:text-3xl text-pearl mb-4">
              Not Sure Which Island?
            </h2>
            <p className="text-silver/60 mb-8">
              Contact us and we will help you find the perfect AQUALITHIA fragrance for your personality and occasion.
            </p>
            <Button href="/contact" size="lg">
              Get in Touch
            </Button>
          </FadeIn>
        </div>
      </section>
    </>
  );
}
