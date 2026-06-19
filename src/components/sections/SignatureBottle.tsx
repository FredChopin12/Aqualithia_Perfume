"use client";

import { SectionTitle } from "@/components/ui/SectionTitle";
import { FadeIn } from "@/components/ui/FadeIn";

export function SignatureBottle() {
  return (
    <section className="section-padding bg-navy relative overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-navy via-navy-light/20 to-navy" />
        <div className="absolute top-1/4 right-0 w-96 h-96 bg-gold/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 left-0 w-80 h-80 bg-mist/5 rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-6xl mx-auto px-5 md:px-8">
        <SectionTitle
          label="Signature Design"
          title="The Bird Cap Identity"
          description="Every AQUALITHIA bottle features a sculptural bird-shaped cap — a symbol of freedom, elegance, and the spirit of flight that connects all three islands."
          light
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 mt-12">
          {[
            {
              title: "Sculptural Cap",
              desc: "Each bottle is crowned with a hand-finished bird-shaped cap, representing the graceful birds that inhabit the AQUALITHIA islands.",
              icon: "Cap",
            },
            {
              title: "Cohesive Identity",
              desc: "All three variants share the same bottle silhouette and premium label design, creating a unified product family that feels collected and complete.",
              icon: "Bottle",
            },
            {
              title: "Gift-Ready Packaging",
              desc: "Premium box design with variant-specific illustrations makes every AQUALITHIA fragrance a perfect gift for any occasion.",
              icon: "Box",
            },
          ].map((item, i) => (
            <FadeIn key={item.title} delay={i * 0.15}>
              <div className="glass-dark rounded-2xl p-8 h-full hover:border-gold/30 transition-all duration-500">
                <div className="w-12 h-12 rounded-xl bg-gold/10 flex items-center justify-center mb-5">
                  <span className="text-gold text-lg font-serif">{item.icon[0]}</span>
                </div>
                <h3 className="font-serif text-lg text-pearl mb-3">{item.title}</h3>
                <p className="text-sm text-silver/60 leading-relaxed">{item.desc}</p>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
