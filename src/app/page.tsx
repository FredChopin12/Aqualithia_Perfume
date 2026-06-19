import { HeroSection } from "@/components/sections/HeroSection";
import { BrandIntro } from "@/components/sections/BrandIntro";
import { CollectionPreview } from "@/components/sections/CollectionPreview";
import { SignatureBottle } from "@/components/sections/SignatureBottle";
import { FragranceJourney } from "@/components/sections/FragranceJourney";
import { WhyAqualithia } from "@/components/sections/WhyAqualithia";
import { CTASection } from "@/components/sections/CTASection";

export default function Home() {
  return (
    <>
      <HeroSection />
      <BrandIntro />
      <CollectionPreview />
      <SignatureBottle />
      <FragranceJourney />
      <WhyAqualithia />
      <CTASection />
    </>
  );
}
