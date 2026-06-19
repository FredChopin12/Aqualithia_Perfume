import type { Metadata } from "next";
import { FadeIn } from "@/components/ui/FadeIn";
import { Button } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Our Story | AQUALITHIA — The Origin of Island Fragrances",
  description:
    "Discover the story behind AQUALITHIA. A luxury perfume brand inspired by mystical islands, nature, and the graceful freedom of birds.",
  openGraph: {
    title: "Our Story | AQUALITHIA",
    description: "Discover the story behind AQUALITHIA.",
  },
};

const storySections = [
  {
    label: "Origin",
    title: "Born from Imagination",
    content:
      "AQUALITHIA was created from a vision — what if fragrance could take you to another world? What if every scent was a place, a feeling, a memory waiting to be discovered? From this idea, AQUALITHIA was born: a perfume brand that turns fragrance into a journey across imaginary islands.",
  },
  {
    label: "The Name",
    title: "What AQUALITHIA Means",
    content:
      "The name AQUALITHIA combines the essence of water (Aqua), the strength of stone (Lithos), and the mystery of an untold land. It represents a place where nature, elegance, and wonder come together — a world where every island holds a different scent and every scent tells a different story.",
  },
  {
    label: "The Concept",
    title: "Island-Inspired Fragrance",
    content:
      "Each AQUALITHIA perfume is designed as a destination. Skyland is the island of fresh air, silver rivers, and misty forests. Woodland is the island of warm amber, deep woods, and golden earth. Dreamland is the island of soft clouds, vanilla sweetness, and creamy warmth. Together, they form a collection of worlds waiting to be explored.",
  },
  {
    label: "The Signature",
    title: "The Bird Cap",
    content:
      "Every AQUALITHIA bottle features a sculptural bird-shaped cap — a symbol of freedom, grace, and the spirit of flight. The bird connects all three islands, representing the journey between worlds. It is the brand's most recognizable element, designed to be both beautiful and meaningful.",
  },
  {
    label: "Philosophy",
    title: "Design Philosophy",
    content:
      "AQUALITHIA believes that perfume is more than scent. It is a visual object, a personal statement, and a gift of emotion. Every detail — from the bottle shape to the box illustration to the fragrance notes — is crafted to create a complete sensory experience that feels premium, artistic, and memorable.",
  },
  {
    label: "Promise",
    title: "Our Product Promise",
    content:
      "Every AQUALITHIA fragrance is designed with care: premium glass bottles, sculptural caps, elegant packaging, and carefully composed scent profiles. We promise that every product looks as beautiful as it smells, and every purchase feels like receiving a gift.",
  },
];

export default function StoryPage() {
  return (
    <>
      <section className="relative pt-32 pb-20 md:pt-40 md:pb-28 bg-navy overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-gold/5 rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-1/3 w-80 h-80 bg-mist/5 rounded-full blur-3xl" />
        </div>
        <div className="relative max-w-4xl mx-auto px-5 md:px-8 text-center">
          <FadeIn>
            <p className="text-gold text-xs tracking-[0.4em] uppercase mb-5 font-medium">
              Brand Story
            </p>
            <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl text-pearl font-medium leading-tight mb-6">
              The World of AQUALITHIA
            </h1>
            <p className="text-silver/60 text-base md:text-lg leading-relaxed max-w-xl mx-auto">
              Every great fragrance begins with a story. Ours begins on islands
              that exist only in the most beautiful imagination.
            </p>
          </FadeIn>
        </div>
      </section>

      <section className="section-padding bg-pearl">
        <div className="max-w-4xl mx-auto px-5 md:px-8">
          <div className="space-y-20 md:space-y-28">
            {storySections.map((section, i) => (
              <FadeIn key={section.label} delay={0.1}>
                <div
                  className={`flex flex-col ${
                    i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                  } gap-8 md:gap-12 items-start`}
                >
                  <div className="md:w-1/3">
                    <p className="text-gold text-xs tracking-[0.25em] uppercase mb-2 font-medium">
                      {section.label}
                    </p>
                    <h2 className="font-serif text-2xl md:text-3xl text-navy">
                      {section.title}
                    </h2>
                  </div>
                  <div className="md:w-2/3">
                    <p className="text-navy/70 text-base md:text-lg leading-relaxed">
                      {section.content}
                    </p>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-gradient-to-b from-pearl to-white">
        <div className="max-w-6xl mx-auto px-5 md:px-8">
          <FadeIn>
            <div className="text-center mb-12">
              <p className="text-gold text-xs tracking-[0.25em] uppercase mb-4 font-medium">
                The Collection
              </p>
              <h2 className="font-serif text-2xl md:text-3xl text-navy">
                Three Islands to Explore
              </h2>
            </div>
          </FadeIn>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                name: "Skyland",
                desc: "The island of fresh air, silver rivers, misty forests, and birds in the morning sky.",
                color: "bg-gradient-to-b from-skyland-primary/15 to-skyland-secondary/5",
              },
              {
                name: "Woodland",
                desc: "The island of warm amber, deep forests, polished wood, and golden earth.",
                color: "bg-gradient-to-b from-woodland-primary/15 to-woodland-accent/5",
              },
              {
                name: "Dreamland",
                desc: "The island of soft clouds, vanilla warmth, creamy musk, and gentle dreams.",
                color: "bg-gradient-to-b from-dreamland-primary/15 to-dreamland-accent/5",
              },
            ].map((island, i) => (
              <FadeIn key={island.name} delay={i * 0.15}>
                <div
                  className={`rounded-2xl ${island.color} border border-white/40 p-8 text-center h-full`}
                >
                  <h3 className="font-serif text-xl text-navy mb-3">
                    {island.name}
                  </h3>
                  <p className="text-sm text-navy/60 leading-relaxed">
                    {island.desc}
                  </p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-navy text-center">
        <div className="max-w-2xl mx-auto px-5 md:px-8">
          <FadeIn>
            <h2 className="font-serif text-2xl md:text-3xl text-pearl mb-4">
              Begin Your Journey
            </h2>
            <p className="text-silver/60 mb-8">
              Discover which AQUALITHIA island speaks to you.
            </p>
            <Button href="/collection" size="lg">
              Explore Collection
            </Button>
          </FadeIn>
        </div>
      </section>
    </>
  );
}
