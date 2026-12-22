import { ApproachPreview } from "@/components/sections/home/ApproachPreview";
import { CareersPreview } from "@/components/sections/home/CareersPreview";
import { FamilySupport } from "@/components/sections/home/FamilySupport";
import { Hero } from "@/components/sections/home/Hero";
import { LocationsPreview } from "@/components/sections/home/LocationsPreview";
import { ServicesOverview } from "@/components/sections/home/ServicesOverview";
import { TrustIntro } from "@/components/sections/home/TrustIntro";
import { WhyEverwell } from "@/components/sections/home/WhyEverwell";
import { CtaBand } from "@/components/sections/shared/CtaBand";
import { FaqSection } from "@/components/sections/shared/FaqSection";
import { homeFaqs } from "@/data/faqs";
import { site } from "@/data/site";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Compassionate ABA Therapy",
  description: site.description,
  path: "/",
});

export default function HomePage() {
  return (
    <>
      <Hero />
      <TrustIntro />
      <ServicesOverview />
      <ApproachPreview />
      <FamilySupport />
      <WhyEverwell />
      <LocationsPreview />
      <CareersPreview />
      <FaqSection items={homeFaqs} />
      <CtaBand />
    </>
  );
}
