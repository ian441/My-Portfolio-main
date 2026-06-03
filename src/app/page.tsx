import { Hero } from "@/components/home/hero";
import { Trust } from "@/components/home/trust";
import { ServicesOverview } from "@/components/home/services-overview";
import { ShowcasePreview } from "@/components/home/showcase-preview";
import { Process } from "@/components/home/process";
import { PortfolioPreview } from "@/components/home/portfolio-preview";
import { Testimonials } from "@/components/home/testimonials";
import { Faq } from "@/components/home/faq";
import { CtaSection } from "@/components/home/cta";
import { JsonLd } from "@/components/shared/json-ld";
import { faqSchema } from "@/lib/schema";

export default function HomePage() {
  return (
    <>
      <JsonLd data={faqSchema()} />
      <Hero />
      <Trust />
      <ServicesOverview />
      <ShowcasePreview />
      <Process />
      <PortfolioPreview />
      <Testimonials />
      <Faq />
      <CtaSection />
    </>
  );
}
