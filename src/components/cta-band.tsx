import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import Reveal from "@/components/reveal";

export default function CtaBand({
  title = "Ready to fill your calendar?",
  subtitle = "Book your shoot today and get a free sample edit of one photo — no commitment, no pressure.",
  primaryLabel = "Get a free quote",
  primaryHref = "/contact",
  secondaryLabel = "See pricing",
  secondaryHref = "/pricing",
}: {
  title?: string;
  subtitle?: string;
  primaryLabel?: string;
  primaryHref?: string;
  secondaryLabel?: string;
  secondaryHref?: string;
}) {
  return (
    <section className="px-4 py-16 sm:px-6">
      <div className="relative mx-auto max-w-7xl overflow-hidden rounded-3xl bg-gradient-to-br from-primary via-[#57493f] to-[#7a4a3a] px-6 py-16 text-center sm:px-12">
        <div
          aria-hidden
          className="blob left-[-10%] top-[-40%] h-72 w-72 bg-accent/40"
        />
        <div
          aria-hidden
          className="blob bottom-[-50%] right-[-8%] h-80 w-80 bg-accent/30"
        />
        <Reveal>
          <h2 className="mx-auto max-w-2xl font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            {title}
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-white/80">
            {subtitle}
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link
              href={primaryHref}
              className={cn(buttonVariants({ size: "lg" }), "btn-gradient w-full sm:w-auto")}
            >
              {primaryLabel}
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href={secondaryHref}
              className={cn(
                buttonVariants({ size: "lg", variant: "outline" }),
                "w-full border-white/40 bg-white/10 text-white backdrop-blur hover:bg-white/20 hover:text-white sm:w-auto"
              )}
            >
              {secondaryLabel}
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
