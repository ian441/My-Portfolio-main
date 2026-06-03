import type { Metadata } from "next";
import { PageHeader } from "@/components/shared/page-header";
import { Container } from "@/components/ui/container";
import { BlogList } from "@/components/blog/blog-list";
import { CtaSection } from "@/components/home/cta";
import { JsonLd } from "@/components/shared/json-ld";
import { breadcrumbSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Blog — Power BI, Analytics & Automation Insights",
  description:
    "Practical insights on Power BI, business intelligence, AI automation and data-driven growth. Guides, comparisons and strategies for modern businesses.",
  alternates: { canonical: "/blog" },
};

export default function BlogPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", url: "/" },
          { name: "Blog", url: "/blog" },
        ])}
      />

      <PageHeader
        eyebrow="Insights"
        title={
          <>
            Ideas on data, dashboards &amp;{" "}
            <span className="text-gradient">automation</span>
          </>
        }
        description="Practical, no-fluff insights to help you get more value from your data and automate the work that slows you down."
      />

      <section className="py-12">
        <Container>
          <BlogList />
        </Container>
      </section>

      <CtaSection />
    </>
  );
}
