"use client";

import { SectionTitle } from "@/components/ui/SectionTitle";
import { FadeIn } from "@/components/ui/FadeIn";

const reasons = [
  {
    title: "Premium Bottle Design",
    desc: "Each bottle is crafted with premium glass and finished with a sculptural bird-shaped cap.",
  },
  {
    title: "Unique Fragrance Story",
    desc: "Every variant represents a different island, creating an emotional journey through scent.",
  },
  {
    title: "Gift-Ready Packaging",
    desc: "Beautiful box design with variant-specific illustrations, ready to gift without wrapping.",
  },
  {
    title: "Three Distinct Personalities",
    desc: "Fresh for Skyland, warm for Woodland, sweet for Dreamland — there is a land for everyone.",
  },
  {
    title: "Elegant Visual Identity",
    desc: "A cohesive brand design that looks premium on your shelf, in your bag, and on social media.",
  },
  {
    title: "Island-Inspired Artistry",
    desc: "From fragrance notes to packaging illustration, every detail is crafted with care and creativity.",
  },
];

export function WhyAqualithia() {
  return (
    <section className="section-padding bg-gradient-to-b from-pearl to-white relative overflow-hidden">
      <div className="absolute top-1/2 right-0 w-96 h-96 bg-gold/3 rounded-full blur-3xl translate-x-1/2" />

      <div className="relative max-w-6xl mx-auto px-5 md:px-8">
        <SectionTitle
          label="Why AQUALITHIA"
          title="Designed to Be Remembered"
          description="AQUALITHIA is more than a perfume. It is a visual and sensory experience designed to feel premium from the first impression to the last drop."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reasons.map((reason, i) => (
            <FadeIn key={reason.title} delay={i * 0.1}>
              <div className="group p-6 rounded-2xl bg-white/60 border border-white/60 hover:border-gold/25 hover:shadow-lg hover:shadow-gold/5 transition-all duration-500">
                <div className="w-10 h-10 rounded-lg bg-gold/10 flex items-center justify-center mb-4 group-hover:bg-gold/20 transition-colors">
                  <span className="text-gold text-sm font-serif font-semibold">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </div>
                <h3 className="font-serif text-lg text-navy mb-2">{reason.title}</h3>
                <p className="text-sm text-navy/60 leading-relaxed">{reason.desc}</p>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
