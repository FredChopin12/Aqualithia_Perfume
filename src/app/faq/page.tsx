import type { Metadata } from "next";
import { faqs } from "@/data/faqs";
import { FAQAccordion } from "@/components/ui/FAQAccordion";
import { FadeIn } from "@/components/ui/FadeIn";
import { Button } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "FAQ | AQUALITHIA — Frequently Asked Questions",
  description:
    "Find answers to common questions about AQUALITHIA perfumes, ordering, shipping, and product details.",
  openGraph: {
    title: "FAQ | AQUALITHIA",
    description: "Find answers to common questions about AQUALITHIA perfumes.",
  },
};

export default function FAQPage() {
  return (
    <>
      <section className="relative pt-32 pb-20 md:pt-40 md:pb-28 bg-navy overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-0 right-1/4 w-96 h-96 bg-gold/5 rounded-full blur-3xl" />
        </div>
        <div className="relative max-w-3xl mx-auto px-5 md:px-8 text-center">
          <FadeIn>
            <p className="text-gold text-xs tracking-[0.4em] uppercase mb-5 font-medium">
              Support
            </p>
            <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl text-pearl font-medium leading-tight mb-6">
              Frequently Asked Questions
            </h1>
            <p className="text-silver/60 text-base md:text-lg leading-relaxed">
              Everything you need to know about AQUALITHIA perfumes.
            </p>
          </FadeIn>
        </div>
      </section>

      <section className="section-padding bg-pearl">
        <div className="max-w-3xl mx-auto px-5 md:px-8">
          <FadeIn>
            <FAQAccordion items={faqs} />
          </FadeIn>
        </div>
      </section>

      <section className="py-16 bg-gradient-to-b from-pearl to-white">
        <div className="max-w-2xl mx-auto px-5 md:px-8 text-center">
          <FadeIn>
            <h2 className="font-serif text-2xl text-navy mb-4">
              Still Have Questions?
            </h2>
            <p className="text-navy/60 mb-8">
              We are happy to help. Reach out to us through WhatsApp or our
              contact page.
            </p>
            <Button href="/contact" size="lg">
              Contact Us
            </Button>
          </FadeIn>
        </div>
      </section>
    </>
  );
}
