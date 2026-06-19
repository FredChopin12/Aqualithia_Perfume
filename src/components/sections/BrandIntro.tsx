"use client";

import { SectionTitle } from "@/components/ui/SectionTitle";
import { FadeIn } from "@/components/ui/FadeIn";

export function BrandIntro() {
  return (
    <section className="section-padding bg-pearl relative overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 bg-mist/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
      <div className="absolute bottom-0 left-0 w-72 h-72 bg-gold/5 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />

      <div className="relative max-w-4xl mx-auto px-5 md:px-8 text-center">
        <SectionTitle
          label="The Concept"
          title="Where Every Scent Becomes a Destination"
          description="AQUALITHIA was born from the idea that fragrance can transport you to another world. Each perfume represents a different island — a different atmosphere, emotion, and natural landscape captured in scent."
        />

        <FadeIn delay={0.3}>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
            {[
              {
                name: "Skyland",
                icon: "~",
                desc: "Fresh air, silver rivers, and misty forests",
                color: "text-skyland-primary",
              },
              {
                name: "Woodland",
                icon: "~",
                desc: "Warm amber, deep forests, and polished wood",
                color: "text-woodland-primary",
              },
              {
                name: "Dreamland",
                icon: "~",
                desc: "Soft clouds, vanilla warmth, and creamy musk",
                color: "text-dreamland-accent",
              },
            ].map((item) => (
              <div
                key={item.name}
                className="p-6 rounded-2xl bg-white/50 border border-white/60 hover:border-gold/20 transition-all duration-300"
              >
                <span className={`text-3xl ${item.color} mb-3 block font-serif`}>
                  {item.icon}
                </span>
                <h3 className="font-serif text-lg text-navy mb-2">{item.name}</h3>
                <p className="text-sm text-navy/60">{item.desc}</p>
              </div>
            ))}
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
