import Link from "next/link";
import { Sparkles, Mail, MessageCircle } from "lucide-react";
import { footerNav, siteConfig } from "@/lib/site";
import { Container } from "@/components/ui/container";
import { GitHubIcon, LinkedInIcon, XIcon } from "@/components/shared/brand-icons";

const social = [
  { icon: LinkedInIcon, href: siteConfig.social.linkedin, label: "LinkedIn" },
  { icon: XIcon, href: siteConfig.social.twitter, label: "Twitter / X" },
  { icon: GitHubIcon, href: siteConfig.social.github, label: "GitHub" },
];

export function Footer() {
  return (
    <footer className="relative mt-24 border-t border-border bg-card/30">
      <Container className="py-16">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div className="flex flex-col gap-4">
            <Link href="/" className="flex items-center gap-2.5">
              <span className="flex size-9 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-accent text-white">
                <Sparkles className="size-5" />
              </span>
              <span className="text-base font-bold tracking-tight">
                {siteConfig.name}
              </span>
            </Link>
            <p className="max-w-xs text-sm leading-relaxed text-muted-foreground">
              Business intelligence, Power BI and AI automation for ambitious
              companies worldwide. We turn data into decisions and operations
              into automated systems.
            </p>
            <div className="mt-2 flex items-center gap-3">
              {social.map((s) => (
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

          <FooterCol title="Services" links={footerNav.services} />
          <FooterCol title="Company" links={footerNav.company} />

          <div className="flex flex-col gap-4">
            <h3 className="text-sm font-semibold">Get in touch</h3>
            <a
              href={`mailto:${siteConfig.contact.email}`}
              className="flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-primary"
            >
              <Mail className="size-4" /> {siteConfig.contact.email}
            </a>
            <a
              href={`https://wa.me/${siteConfig.contact.whatsapp}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-primary"
            >
              <MessageCircle className="size-4" /> WhatsApp
            </a>
            <p className="text-sm text-muted-foreground">
              {siteConfig.contact.location}
            </p>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-border pt-8 text-sm text-muted-foreground sm:flex-row">
          <p>
            © {new Date().getFullYear()} {siteConfig.name}. All rights reserved.
          </p>
          <p className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <span>Serving USA · UK · Canada · UAE · Europe · Australia</span>
          </p>
        </div>
      </Container>
    </footer>
  );
}

function FooterCol({
  title,
  links,
}: {
  title: string;
  links: { title: string; href: string }[];
}) {
  return (
    <div className="flex flex-col gap-4">
      <h3 className="text-sm font-semibold">{title}</h3>
      <ul className="flex flex-col gap-2.5">
        {links.map((l) => (
          <li key={l.title}>
            <Link
              href={l.href}
              className="text-sm text-muted-foreground transition-colors hover:text-primary"
            >
              {l.title}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
