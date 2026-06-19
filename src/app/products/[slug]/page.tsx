import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import { products, getProductBySlug, getOtherProducts } from "@/data/products";
import { FragranceNotes } from "@/components/product/FragranceNotes";
import { ProductCard } from "@/components/product/ProductCard";
import { FadeIn } from "@/components/ui/FadeIn";
import { Button } from "@/components/ui/Button";
import { generateQuickOrderUrl, generateWhatsAppUrl } from "@/lib/whatsapp";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) return {};

  const titles: Record<string, string> = {
    skyland: "AQUALITHIA Skyland | Fresh Aquatic Green Perfume",
    woodland: "AQUALITHIA Woodland | Woody Amber Perfume",
    dreamland: "AQUALITHIA Dreamland | Sweet Vanilla Musk Perfume",
  };

  const descriptions: Record<string, string> = {
    skyland:
      "Skyland is a fresh and airy perfume inspired by misty forests, flowing rivers, silver skies, and birds in the morning air.",
    woodland:
      "Woodland is a warm woody amber perfume inspired by deep forests, polished wood, golden resin, and earthy elegance.",
    dreamland:
      "Dreamland is a soft sweet musky perfume inspired by vanilla clouds, creamy white skies, and dreamy warmth.",
  };

  return {
    title: titles[slug] || product.name,
    description: descriptions[slug] || product.shortDescription,
    openGraph: {
      title: titles[slug] || product.name,
      description: descriptions[slug] || product.shortDescription,
    },
  };
}

const variantBg: Record<string, string> = {
  skyland: "from-skyland-primary/15 via-skyland-secondary/5 to-pearl",
  woodland: "from-woodland-primary/10 via-woodland-accent/5 to-pearl",
  dreamland: "from-dreamland-primary/15 via-dreamland-accent/5 to-pearl",
};

const variantHeroBg: Record<string, string> = {
  skyland: "from-navy via-skyland-secondary/10 to-navy",
  woodland: "from-navy via-woodland-primary/10 to-navy",
  dreamland: "from-navy via-dreamland-primary/10 to-navy",
};

export default async function ProductPage({ params }: Props) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  const otherProducts = getOtherProducts(slug);

  return (
    <>
      <section className={`relative pt-32 pb-16 md:pt-40 md:pb-24 bg-gradient-to-b ${variantHeroBg[slug]} overflow-hidden`}>
        <div className="absolute inset-0">
          <div className="absolute top-1/4 right-0 w-96 h-96 bg-gold/5 rounded-full blur-3xl" />
        </div>
        <div className="relative max-w-7xl mx-auto px-5 md:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="text-center lg:text-left">
              <FadeIn>
                <p className="text-gold text-xs tracking-[0.3em] uppercase mb-4 font-medium">
                  {product.scentFamily}
                </p>
                <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl text-pearl font-medium leading-tight mb-4">
                  {product.name}
                </h1>
                <p className="font-serif text-lg md:text-xl text-gold/80 italic mb-6">
                  {product.tagline}
                </p>
                <p className="text-silver/60 text-base leading-relaxed mb-8 max-w-lg mx-auto lg:mx-0">
                  {product.shortDescription}
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                  <a
                    href={generateQuickOrderUrl(product.variantName)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center px-8 py-3.5 rounded-full bg-gold text-navy font-medium tracking-wide hover:bg-gold-light transition-all shadow-lg hover:shadow-gold/20"
                  >
                    Pre-Order {product.variantName}
                  </a>
                  <Button href="/collection" variant="ghost" size="md">
                    Back to Collection
                  </Button>
                </div>
              </FadeIn>
            </div>

            <FadeIn direction="right" delay={0.2}>
              <div className="flex items-center justify-center">
                <div className="animate-float-slow">
                  <Image
                    src={product.images.hero}
                    alt={product.name}
                    width={450}
                    height={450}
                    className="object-contain w-full max-w-sm h-auto drop-shadow-2xl"
                    priority
                  />
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      <section className="section-padding bg-pearl">
        <div className="max-w-4xl mx-auto px-5 md:px-8">
          <FadeIn>
            <div className="text-center mb-16">
              <p className="text-gold text-xs tracking-[0.25em] uppercase mb-4 font-medium">
                The Story
              </p>
              <h2 className="font-serif text-2xl md:text-3xl text-navy mb-6">
                Scent Story
              </h2>
              <p className="text-navy/60 text-base md:text-lg leading-relaxed max-w-2xl mx-auto">
                {product.story}
              </p>
            </div>
          </FadeIn>

          <FadeIn delay={0.1}>
            <p className="text-navy/70 leading-relaxed text-center max-w-2xl mx-auto">
              {product.longDescription}
            </p>
          </FadeIn>
        </div>
      </section>

      <section className={`section-padding bg-gradient-to-b ${variantBg[slug]}`}>
        <div className="max-w-2xl mx-auto px-5 md:px-8">
          <FadeIn>
            <div className="text-center mb-12">
              <p className="text-gold text-xs tracking-[0.25em] uppercase mb-4 font-medium">
                Fragrance
              </p>
              <h2 className="font-serif text-2xl md:text-3xl text-navy">
                Notes Pyramid
              </h2>
            </div>
          </FadeIn>
          <FragranceNotes
            top={product.notes.top}
            middle={product.notes.middle}
            base={product.notes.base}
            variant={slug}
          />
        </div>
      </section>

      <section className="section-padding bg-pearl">
        <div className="max-w-6xl mx-auto px-5 md:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <FadeIn>
              <div className="rounded-2xl bg-white/60 border border-white/60 p-8 h-full">
                <p className="text-gold text-xs tracking-[0.25em] uppercase mb-4 font-medium">
                  Bottle Design
                </p>
                <h3 className="font-serif text-xl text-navy mb-6">
                  Crafted with Care
                </h3>
                <div className="space-y-4 text-sm text-navy/70">
                  <div>
                    <span className="font-medium text-navy">Color:</span>{" "}
                    {product.bottle.color}
                  </div>
                  <div>
                    <span className="font-medium text-navy">Material:</span>{" "}
                    {product.bottle.material}
                  </div>
                  <div>
                    <span className="font-medium text-navy">Cap:</span>{" "}
                    {product.bottle.cap}
                  </div>
                  <div>
                    <span className="font-medium text-navy">Label:</span>{" "}
                    {product.bottle.label}
                  </div>
                  <div>
                    <span className="font-medium text-navy">Mood:</span>{" "}
                    {product.bottle.designMood}
                  </div>
                </div>
              </div>
            </FadeIn>

            <FadeIn delay={0.15}>
              <div className="rounded-2xl bg-white/60 border border-white/60 p-8 h-full">
                <p className="text-gold text-xs tracking-[0.25em] uppercase mb-4 font-medium">
                  Packaging
                </p>
                <h3 className="font-serif text-xl text-navy mb-6">
                  Gift-Ready Design
                </h3>
                <div className="space-y-4 text-sm text-navy/70">
                  <div>
                    <span className="font-medium text-navy">Color Palette:</span>{" "}
                    {product.packaging.colorPalette.join(", ")}
                  </div>
                  <div>
                    <span className="font-medium text-navy">Illustration:</span>{" "}
                    {product.packaging.illustration}
                  </div>
                  <div>
                    <span className="font-medium text-navy">Mood:</span>{" "}
                    {product.packaging.mood}
                  </div>
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      <section className="section-padding bg-gradient-to-b from-pearl to-white">
        <div className="max-w-4xl mx-auto px-5 md:px-8">
          <FadeIn>
            <div className="text-center mb-10">
              <p className="text-gold text-xs tracking-[0.25em] uppercase mb-4 font-medium">
                When to Wear
              </p>
              <h2 className="font-serif text-2xl md:text-3xl text-navy">
                Mood & Occasion
              </h2>
            </div>
          </FadeIn>

          <FadeIn delay={0.1}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="rounded-2xl bg-white/60 border border-white/60 p-6">
                <h4 className="font-serif text-lg text-navy mb-4">Mood</h4>
                <div className="flex flex-wrap gap-2">
                  {product.mood.map((m) => (
                    <span
                      key={m}
                      className="px-4 py-2 rounded-full bg-gold/10 text-gold text-sm"
                    >
                      {m}
                    </span>
                  ))}
                </div>
              </div>
              <div className="rounded-2xl bg-white/60 border border-white/60 p-6">
                <h4 className="font-serif text-lg text-navy mb-4">Occasion</h4>
                <div className="flex flex-wrap gap-2">
                  {product.occasion.map((o) => (
                    <span
                      key={o}
                      className="px-4 py-2 rounded-full bg-navy/5 text-navy/70 text-sm"
                    >
                      {o}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      <section className="section-padding bg-navy text-center">
        <div className="max-w-2xl mx-auto px-5 md:px-8">
          <FadeIn>
            <h2 className="font-serif text-2xl md:text-3xl text-pearl mb-4">
              Ready to Experience {product.variantName}?
            </h2>
            <p className="text-silver/60 mb-8">
              Pre-order your {product.name} today and let the scent carry you to{" "}
              {product.theme.toLowerCase()}.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href={generateWhatsAppUrl({
                  variant: product.variantName,
                  quantity: 1,
                })}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center px-8 py-3.5 rounded-full bg-gold text-navy font-medium tracking-wide hover:bg-gold-light transition-all shadow-lg"
              >
                Order via WhatsApp
              </a>
              <Button href="/collection" variant="secondary" size="md">
                View All Variants
              </Button>
            </div>
          </FadeIn>
        </div>
      </section>

      <section className="section-padding bg-pearl">
        <div className="max-w-7xl mx-auto px-5 md:px-8">
          <FadeIn>
            <div className="text-center mb-12">
              <p className="text-gold text-xs tracking-[0.25em] uppercase mb-4 font-medium">
                You May Also Like
              </p>
              <h2 className="font-serif text-2xl md:text-3xl text-navy">
                Other Islands
              </h2>
            </div>
          </FadeIn>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 max-w-3xl mx-auto">
            {otherProducts.map((p, i) => (
              <ProductCard key={p.id} product={p} index={i} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
