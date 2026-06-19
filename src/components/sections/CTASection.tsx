"use client";

import { Button } from "@/components/ui/Button";
import { FadeIn } from "@/components/ui/FadeIn";
import { generateWhatsAppUrl } from "@/lib/whatsapp";

export function CTASection() {
  return (
    <section className="section-padding bg-navy relative overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-gold/5 rounded-full blur-3xl animate-drift" />
        <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-mist/5 rounded-full blur-3xl animate-drift" style={{ animationDelay: "-10s" }} />
      </div>

      <div className="relative max-w-3xl mx-auto px-5 md:px-8 text-center">
        <FadeIn>
          <p className="text-gold text-xs tracking-[0.4em] uppercase mb-5 font-medium">
            Begin Your Journey
          </p>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl text-pearl font-medium leading-tight mb-6">
            Ready to Discover Your Land?
          </h2>
          <p className="text-silver/60 text-base md:text-lg leading-relaxed mb-10 max-w-xl mx-auto">
            Choose your AQUALITHIA fragrance today and let the scent carry you
            to a world of beauty, elegance, and wonder.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button href="/collection" size="lg">
              Shop Collection
            </Button>
            <a
              href={generateWhatsAppUrl({})}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center px-9 py-4 rounded-full border-2 border-gold/40 text-gold text-base font-medium tracking-wide hover:bg-gold hover:text-navy transition-all duration-300"
            >
              Contact via WhatsApp
            </a>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
