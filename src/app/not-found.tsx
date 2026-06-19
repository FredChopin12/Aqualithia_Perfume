import { Button } from "@/components/ui/Button";
import { FadeIn } from "@/components/ui/FadeIn";

export default function NotFound() {
  return (
    <section className="min-h-screen flex items-center justify-center bg-navy">
      <div className="text-center px-5">
        <FadeIn>
          <p className="text-gold text-xs tracking-[0.4em] uppercase mb-5 font-medium">
            Lost in the Islands
          </p>
          <h1 className="font-serif text-6xl md:text-8xl text-pearl mb-6">
            404
          </h1>
          <p className="text-silver/60 text-lg mb-10 max-w-md mx-auto">
            This island does not exist in the AQUALITHIA archipelago. Let us
            guide you back.
          </p>
          <Button href="/" size="lg">
            Return Home
          </Button>
        </FadeIn>
      </div>
    </section>
  );
}
