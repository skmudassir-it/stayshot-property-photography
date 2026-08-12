import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Check, Clock } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import Reveal from "@/components/reveal";
import CtaBand from "@/components/cta-band";
import ServiceCard from "@/components/service-card";
import { services, getService } from "@/lib/services";

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) {
    return { title: "Service not found" };
  }
  return {
    title: service.title,
    description: service.tagline,
    openGraph: {
      title: service.title,
      description: service.tagline,
      images: [service.image],
    },
  };
}

export default async function ServicePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) {
    notFound();
  }
  const related = services.filter((s) => s.slug !== service.slug).slice(0, 3);
  const Icon = service.icon;

  return (
    <>
      <section className="px-4 pt-28 pb-8 sm:px-6 sm:pt-36">
        <div className="mx-auto max-w-7xl">
          <Reveal>
            <Link
              href="/services"
              className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-accent"
            >
              <ArrowLeft className="h-4 w-4" /> All services
            </Link>
          </Reveal>

          <Reveal delay={0.05} className="mt-6">
            <div className="relative overflow-hidden rounded-[2rem]">
              <div
                aria-hidden
                className="absolute inset-0 bg-gradient-to-t from-black/45 via-black/10 to-transparent"
              />
              <Image
                src={service.image}
                alt={service.title}
                width={1600}
                height={720}
                priority
                className="aspect-[21/9] w-full object-cover"
              />
              <div className="absolute bottom-0 left-0 p-6 sm:p-10">
                <span className="btn-gradient mb-4 inline-flex h-12 w-12 items-center justify-center rounded-full">
                  <Icon className="h-5 w-5 text-white" />
                </span>
                <p className="text-sm font-semibold uppercase tracking-widest text-white/80">
                  From ${service.priceFrom} · {service.duration}
                </p>
                <h1 className="mt-2 font-display text-3xl font-semibold tracking-tight text-white sm:text-5xl">
                  {service.title}
                </h1>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="mx-auto mt-12 max-w-3xl">
            <p className="text-lg leading-relaxed text-muted-foreground">{service.overview}</p>
          </Reveal>

          <div className="mt-14 grid gap-10 lg:grid-cols-3">
            <Reveal className="lg:col-span-2">
              <h2 className="font-display text-2xl font-semibold tracking-tight text-primary">
                Why hosts choose this
              </h2>
              <ul className="mt-6 space-y-4">
                {service.features.map((f) => (
                  <li key={f} className="flex items-start gap-3 text-primary">
                    <span className="btn-gradient mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full">
                      <Check className="h-3.5 w-3.5 text-white" />
                    </span>
                    <span className="font-medium">{f}</span>
                  </li>
                ))}
              </ul>

              <h2 className="mt-14 font-display text-2xl font-semibold tracking-tight text-primary">
                How it works
              </h2>
              <div className="mt-6 space-y-4">
                {service.process.map((p, i) => (
                  <div key={p.title} className="glass card-hover rounded-2xl p-6">
                    <p className="font-display text-sm font-semibold text-accent">
                      Step {i + 1} · {p.title}
                    </p>
                    <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{p.desc}</p>
                  </div>
                ))}
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="glass-strong sticky top-24 rounded-3xl p-8">
                <p className="text-sm font-semibold uppercase tracking-widest text-accent">
                  What&rsquo;s included
                </p>
                <ul className="mt-5 space-y-3">
                  {service.includes.map((inc) => (
                    <li key={inc} className="flex items-start gap-2.5 text-sm text-primary">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                      {inc}
                    </li>
                  ))}
                </ul>
                <div className="mt-6 flex items-baseline gap-1.5 border-t border-border pt-6">
                  <span className="font-display text-3xl font-semibold text-primary">
                    ${service.priceFrom}
                  </span>
                  <span className="text-sm text-muted-foreground">starting price</span>
                </div>
                <div className="mt-2 flex items-center gap-2 text-sm text-muted-foreground">
                  <Clock className="h-4 w-4 text-accent" /> {service.duration}
                </div>
                <Link
                  href="/contact"
                  className={cn(buttonVariants({ size: "lg" }), "btn-gradient mt-6 w-full")}
                >
                  Get a free quote
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/pricing"
                  className={cn(
                    buttonVariants({ size: "lg", variant: "outline" }),
                    "glass mt-3 w-full text-primary"
                  )}
                >
                  Compare packages
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="px-4 py-16 sm:px-6">
        <div className="mx-auto max-w-7xl">
          <Reveal className="mx-auto max-w-2xl text-center">
            <h2 className="font-display text-3xl font-semibold tracking-tight text-primary sm:text-4xl">
              Pair it with
            </h2>
          </Reveal>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {related.map((s, i) => (
              <Reveal key={s.slug} delay={i * 0.08}>
                <ServiceCard service={s} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        title={`Ready for ${service.title.toLowerCase()}?`}
        subtitle="Get a tailored quote in under 24 hours — plus a free sample edit of one photo."
      />
    </>
  );
}
