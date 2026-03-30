import { Hero } from "@/components/home/hero";
import { NeedPaths } from "@/components/home/need-paths";
import { CategoryBrowser } from "@/components/home/category-browser";
import { SpotlightSection } from "@/components/home/spotlight-section";
import { TrustStrip } from "@/components/home/trust-strip";
import { GuidanceSection } from "@/components/home/guidance-section";
import { SubmitCTA } from "@/components/home/submit-cta";
import { CrisisBlock } from "@/components/home/crisis-block";

export default function HomePage() {
  return (
    <>
      <Hero />
      <NeedPaths />
      <CategoryBrowser />
      <SpotlightSection />
      <TrustStrip />
      <GuidanceSection />
      <SubmitCTA />
      <CrisisBlock />
    </>
  );
}
