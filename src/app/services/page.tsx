import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import Reveal from "@/components/reveal";
import ServiceCard from "@/components/service-card";
import CtaBand from "@/components/cta-band";
import { services } from "@/lib/services";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Airbnb listing photography, twilight & exterior shoots, virtual staging, 3D virtual tours, drone aerials, interior styling guidance, and video walkthroughs.",
};

const steps = [
  {
    title: "1. Book & brief",
    desc: "Tell us about your property and pick a package. We plan the shoot around the light.",
  },
  {
    title: "2. We shoot",
    desc: "Our photographers style and capture your home — interiors, exteriors, and aerials.",
  },
  {
    title: "3. Styled & delivered",
    desc: "Hand-picked, edited photos and tours delivered in as little as 72 hours.",
  },
];

export default function ServicesPage() {
  return (
    <>
      {/* Hero */}
      <section className="px-4 pt-32 pb-16 sm:px-6 sm:pt-40">
        <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2">
          <Reveal>
            <p className="text-sm font-semibold uppercase tracking-widest text-accent">
              Our services
            </p>
            <h1 className="mt-4 font-display text-4xl font-semibold leading-tight tracking-tight text-primary sm:text-5xl">
              Every angle. Every room.{" "}
              <span className="text-gradient">Every listing.</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">
              From the first glance at your exterior to a full 3D walkthrough, StayShot covers
              the complete visual story of your vacation rental.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link href="/contact" className={cn(buttonVariants({ size: "lg" }), "btn-gradient")}>
                Get a free quote
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/pricing"
                className={cn(buttonVariants({ size: "lg", variant: "outline" }), "glass text-primary")}
              >
                See pricing
              </Link>
            </div>
          </Reveal>
          <Reveal delay={0.15}>
            <div className="relative">
              <div
                aria-hidden
                className="absolute -inset-3 rounded-[2rem] bg-gradient-to-bl from-accent/40 to-primary/20 blur-2xl"
              />
              <div className="glass-strong relative overflow-hidden rounded-[2rem] p-2.5">
                <Image
                  src="/images/gallery-bath.jpg"
                  alt="Spa-like vacation rental bathroom with freestanding tub and warm wood accents"
                  width={1280}
                  height={720}
                  className="aspect-[16/10] w-full rounded-3xl object-cover"
                />
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Services grid */}
      <section className="px-4 py-16 sm:px-6">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {services.map((service, i) => (
              <Reveal key={service.slug} delay={i * 0.08}>
                <ServiceCard service={service} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="px-4 py-16 sm:px-6">
        <div className="mx-auto max-w-7xl">
          <Reveal className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-semibold uppercase tracking-widest text-accent">
              How it works
            </p>
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-primary sm:text-4xl">
              From booking to bookable in three steps
            </h2>
          </Reveal>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {steps.map((step, i) => (
              <Reveal key={step.title} delay={i * 0.1}>
                <div className="glass card-hover h-full rounded-3xl p-8">
                  <p className="font-display text-4xl font-semibold text-accent/70">{i + 1}</p>
                  <h3 className="mt-4 font-display text-lg font-semibold text-primary">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{step.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        title="Not sure what you need?"
        subtitle="Tell us about your property and we'll recommend the exact package that maximizes your bookings."
      />
    </>
  );
}
