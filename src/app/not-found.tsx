import Link from "next/link";
import { ArrowLeft, Home } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { Aurora, GridBackdrop } from "@/components/shared/aurora";

export default function NotFound() {
  return (
    <section className="relative flex min-h-[70vh] items-center overflow-hidden py-32">
      <Aurora />
      <GridBackdrop />
      <Container className="flex flex-col items-center gap-6 text-center">
        <span className="font-display text-7xl font-bold text-gradient sm:text-8xl">
          404
        </span>
        <h1 className="font-display text-3xl font-bold tracking-tight">
          Page not found
        </h1>
        <p className="max-w-md text-muted-foreground">
          The page you&apos;re looking for doesn&apos;t exist or has moved. Let&apos;s
          get you back on track.
        </p>
        <div className="flex flex-col gap-3 sm:flex-row">
          <Button asChild variant="gradient" size="lg">
            <Link href="/">
              <Home className="size-4" /> Back home
            </Link>
          </Button>
          <Button asChild variant="outline" size="lg">
            <Link href="/contact">
              <ArrowLeft className="size-4" /> Contact us
            </Link>
          </Button>
        </div>
      </Container>
    </section>
  );
}
