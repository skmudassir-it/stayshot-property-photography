import Link from "next/link";
import { Camera, Home } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export default function NotFound() {
  return (
    <section className="flex min-h-[80vh] items-center justify-center px-4 pt-24 sm:px-6">
      <div className="glass-strong mx-auto max-w-xl rounded-[2rem] px-8 py-16 text-center">
        <span className="btn-gradient mx-auto flex h-16 w-16 items-center justify-center rounded-3xl">
          <Camera className="h-7 w-7 text-white" />
        </span>
        <p className="mt-8 font-display text-7xl font-semibold text-gradient">404</p>
        <h1 className="mt-4 font-display text-2xl font-semibold text-primary">
          This page checked out early
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
          The page you&rsquo;re looking for has been moved, renamed, or never made the listing.
          Let&rsquo;s get you back to something beautiful.
        </p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Link href="/" className={cn(buttonVariants({ size: "lg" }), "btn-gradient")}>
            <Home className="h-4 w-4" />
            Back home
          </Link>
          <Link
            href="/services"
            className={cn(buttonVariants({ size: "lg", variant: "outline" }), "glass text-primary")}
          >
            Browse services
          </Link>
        </div>
      </div>
    </section>
  );
}
