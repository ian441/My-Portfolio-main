import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Clock, Calendar } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/shared/reveal";
import { Aurora, GridBackdrop } from "@/components/shared/aurora";
import { CtaSection } from "@/components/home/cta";
import { JsonLd } from "@/components/shared/json-ld";
import { blogPostSchema, breadcrumbSchema } from "@/lib/schema";
import { blogPosts } from "@/lib/data";
import { formatDate } from "@/lib/format";
import { siteConfig } from "@/lib/site";

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.excerpt,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      type: "article",
      title: post.title,
      description: post.excerpt,
      url: `${siteConfig.url}/blog/${post.slug}`,
      publishedTime: post.date,
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.excerpt,
    },
  };
}

export default async function BlogPostPage({ params }: Params) {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);
  if (!post) notFound();

  const related = blogPosts
    .filter((p) => p.slug !== post.slug)
    .filter((p) => p.category === post.category)
    .concat(blogPosts.filter((p) => p.slug !== post.slug))
    .slice(0, 3);

  return (
    <>
      <JsonLd data={blogPostSchema(post)} />
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", url: "/" },
          { name: "Blog", url: "/blog" },
          { name: post.title, url: `/blog/${post.slug}` },
        ])}
      />

      <article className="relative overflow-hidden pt-36 pb-16 sm:pt-44">
        <Aurora />
        <GridBackdrop />
        <Container className="max-w-3xl">
          <Reveal className="flex flex-col gap-5">
            <Link
              href="/blog"
              className="inline-flex w-fit items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-primary"
            >
              <ArrowLeft className="size-4" /> Back to blog
            </Link>
            <Badge variant="primary" className="w-fit">
              {post.category}
            </Badge>
            <h1 className="text-balance font-display text-3xl font-bold leading-[1.12] tracking-tight sm:text-4xl lg:text-5xl">
              {post.title}
            </h1>
            <p className="text-lg leading-relaxed text-muted-foreground">
              {post.excerpt}
            </p>
            <div className="flex flex-wrap items-center gap-4 border-y border-border py-4 text-sm text-muted-foreground">
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="size-4" /> {formatDate(post.date)}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock className="size-4" /> {post.readingTime} min read
              </span>
              <span>By {post.author}</span>
            </div>
          </Reveal>
        </Container>
      </article>

      <Container className="max-w-3xl pb-10">
        <Reveal className="flex flex-col gap-8">
          {post.content.map((section, i) => (
            <section key={i} className="flex flex-col gap-3">
              <h2 className="font-display text-2xl font-semibold tracking-tight">
                {section.heading}
              </h2>
              <p className="text-base leading-relaxed text-muted-foreground">
                {section.body}
              </p>
            </section>
          ))}

          <div className="mt-4 flex flex-col gap-4 rounded-2xl border border-border bg-gradient-to-br from-primary/10 via-card to-accent/10 p-7">
            <h3 className="font-display text-xl font-bold tracking-tight">
              Want results like these for your business?
            </h3>
            <p className="text-sm text-muted-foreground">
              Let&apos;s talk about how Power BI and automation can move your key
              metrics.
            </p>
            <Button asChild variant="gradient" className="w-fit">
              <Link href="/contact">
                Book a free call <ArrowUpRight className="size-4" />
              </Link>
            </Button>
          </div>
        </Reveal>
      </Container>

      {/* Related */}
      <section className="border-t border-border py-20">
        <Container>
          <h2 className="font-display text-2xl font-bold tracking-tight">
            Related articles
          </h2>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {related.map((p) => (
              <Link
                key={p.slug}
                href={`/blog/${p.slug}`}
                className="group card-hover flex h-full flex-col gap-3 rounded-2xl border border-border bg-card p-6"
              >
                <Badge variant="primary" className="w-fit">
                  {p.category}
                </Badge>
                <h3 className="text-base font-semibold leading-snug tracking-tight">
                  {p.title}
                </h3>
                <p className="flex-1 text-sm text-muted-foreground">{p.excerpt}</p>
                <span className="inline-flex items-center gap-1 text-xs text-muted-foreground">
                  <Clock className="size-3" /> {p.readingTime} min read
                </span>
              </Link>
            ))}
          </div>
        </Container>
      </section>

      <CtaSection />
    </>
  );
}
