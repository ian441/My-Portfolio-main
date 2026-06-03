import type { Metadata } from "next";
import Link from "next/link";
import { Mail, MessageCircle, CalendarClock, MapPin, Clock3 } from "lucide-react";
import { Container } from "@/components/ui/container";
import { PageHeader } from "@/components/shared/page-header";
import { Reveal } from "@/components/shared/reveal";
import { ContactForm } from "@/components/contact/contact-form";
import { JsonLd } from "@/components/shared/json-ld";
import { breadcrumbSchema } from "@/lib/schema";
import { siteConfig } from "@/lib/site";
import {
  GitHubIcon,
  LinkedInIcon,
  XIcon,
} from "@/components/shared/brand-icons";

export const metadata: Metadata = {
  title: "Contact — Book a Free BI & Automation Strategy Call",
  description:
    "Get in touch to discuss your Power BI, business intelligence or AI automation project. Book a free strategy call, message us on WhatsApp or send an email.",
  alternates: { canonical: "/contact" },
};

const channels = [
  {
    icon: Mail,
    title: "Email us",
    value: siteConfig.contact.email,
    href: `mailto:${siteConfig.contact.email}`,
    accent: "text-primary",
  },
  {
    icon: MessageCircle,
    title: "WhatsApp",
    value: siteConfig.contact.whatsappDisplay,
    href: `https://wa.me/${siteConfig.contact.whatsapp}`,
    accent: "text-success",
  },
  {
    icon: CalendarClock,
    title: "Book a call",
    value: "Schedule a free intro call",
    href: siteConfig.contact.calendly,
    accent: "text-accent",
  },
];

const socials = [
  { icon: LinkedInIcon, href: siteConfig.social.linkedin, label: "LinkedIn" },
  { icon: XIcon, href: siteConfig.social.twitter, label: "Twitter / X" },
  { icon: GitHubIcon, href: siteConfig.social.github, label: "GitHub" },
];

export default function ContactPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", url: "/" },
          { name: "Contact", url: "/contact" },
        ])}
      />

      <PageHeader
        eyebrow="Contact"
        title={
          <>
            Let&apos;s build your{" "}
            <span className="text-gradient">data advantage</span>
          </>
        }
        description="Tell us about your project and we'll get back to you within 48 hours with a clear, no-obligation plan."
      />

      <section className="pb-24">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[1fr_1.4fr]">
            {/* Left: channels */}
            <div className="flex flex-col gap-6">
              <Reveal className="flex flex-col gap-4">
                {channels.map((c) => (
                  <a
                    key={c.title}
                    href={c.href}
                    target={c.href.startsWith("http") ? "_blank" : undefined}
                    rel="noopener noreferrer"
                    className="card-hover flex items-center gap-4 rounded-2xl border border-border bg-card p-5"
                  >
                    <span
                      className={`flex size-12 items-center justify-center rounded-xl bg-muted ${c.accent}`}
                    >
                      <c.icon className="size-6" />
                    </span>
                    <span className="flex flex-col">
                      <span className="text-sm font-semibold">{c.title}</span>
                      <span className="text-sm text-muted-foreground">
                        {c.value}
                      </span>
                    </span>
                  </a>
                ))}
              </Reveal>

              <Reveal delay={1}>
                <div className="flex flex-col gap-4 rounded-2xl border border-border bg-card p-6">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <MapPin className="size-4 text-primary" />
                    {siteConfig.contact.location}
                  </div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Clock3 className="size-4 text-primary" />
                    Response within 48 hours · Flexible across timezones
                  </div>
                  <div className="flex items-center gap-3 pt-2">
                    {socials.map((s) => (
                      <a
                        key={s.label}
                        href={s.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={s.label}
                        className="flex size-10 items-center justify-center rounded-xl border border-border text-muted-foreground transition-colors hover:border-primary/40 hover:text-primary"
                      >
                        <s.icon className="size-4" />
                      </a>
                    ))}
                  </div>
                </div>
              </Reveal>

              {/* Calendly placeholder */}
              <Reveal delay={2}>
                <div className="flex flex-col items-center gap-3 rounded-2xl border border-dashed border-border bg-card/50 p-8 text-center">
                  <CalendarClock className="size-8 text-primary" />
                  <p className="text-sm font-semibold">Prefer to book directly?</p>
                  <p className="text-xs text-muted-foreground">
                    Embed your Calendly here, or use the button below.
                  </p>
                  <Link
                    href={siteConfig.contact.calendly}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-primary to-accent px-5 py-2.5 text-sm font-semibold text-white"
                  >
                    Open scheduling <CalendarClock className="size-4" />
                  </Link>
                </div>
              </Reveal>
            </div>

            {/* Right: form */}
            <Reveal delay={1}>
              <ContactForm />
            </Reveal>
          </div>
        </Container>
      </section>
    </>
  );
}
