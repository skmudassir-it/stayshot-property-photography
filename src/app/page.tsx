import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check, Clock, Star } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import Reveal from "@/components/reveal";
import ServiceCard from "@/components/service-card";
import TestimonialSlider from "@/components/testimonial-slider";
import Faq from "@/components/faq";
import CtaBand from "@/components/cta-band";
import { services } from "@/lib/services";
import { siteConfig, stats, faqs } from "@/lib/site";

export const metadata: Metadata = {
  title: "Airbnb & Vacation Rental Photography",
  description:
    "Bright, inviting listing photos, twilight exteriors, virtual staging, 3D tours, and drone aerials that help hosts fill more nights. 72-hour delivery, 4.9/5 host rating.",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: siteConfig.name,
  url: siteConfig.url,
  image: `${siteConfig.url}/images/hero.jpg`,
  description: siteConfig.description,
  telephone: siteConfig.phone,
  email: siteConfig.email,
  priceRange: "$$",
  address: {
    "@type": "PostalAddress",
    streetAddress: "1824 Harbor View Lane",
    addressLocality: "San Diego",
    addressRegion: "CA",
    postalCode: "92109",
    addressCountry: "US",
  },
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "4.9",
    reviewCount: "320",
  },
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Hero */}
      <section className="px-4 pt-32 pb-16 sm:px-6 sm:pt-40">
        <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2">
          <Reveal>
            <p className="text-sm font-semibold uppercase tracking-widest text-accent">
              Airbnb &amp; vacation rental photography
            </p>
            <h1 className="mt-4 font-display text-4xl font-semibold leading-tight tracking-tight text-primary sm:text-5xl lg:text-6xl">
              Photos that <span className="text-gradient">fill your calendar.</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">
              StayShot creates bright, inviting listing photos — twilight exteriors, virtual
              staging, 3D tours, and drone aerials — that help hosts earn more bookings.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/services"
                className={cn(buttonVariants({ size: "lg" }), "btn-gradient")}
              >
                View services
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/contact"
                className={cn(
                  buttonVariants({ size: "lg", variant: "outline" }),
                  "glass text-primary"
                )}
              >
                Get a free quote
              </Link>
            </div>
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-muted-foreground">
              <span className="inline-flex items-center gap-1.5">
                <Star className="h-4 w-4 fill-current text-accent" /> 4.9/5 from 320+ hosts
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock className="h-4 w-4 text-accent" /> 72-hour delivery
              </span>
            </div>
          </Reveal>

          <Reveal delay={0.15}>
            <div className="relative">
              <div
                aria-hidden
                className="absolute -inset-3 rounded-[2rem] bg-gradient-to-br from-accent/40 to-accent/10 blur-2xl"
              />
              <div className="glass-strong relative overflow-hidden rounded-[2rem] p-2.5">
                <Image
                  src="/images/hero.jpg"
                  alt="Bright, styled vacation rental living room with linen sofa and coral accents"
                  width={1280}
                  height={720}
                  priority
                  className="aspect-[16/10] w-full rounded-3xl object-cover"
                />
              </div>
              <div className="glass-strong absolute -bottom-6 -left-4 rounded-2xl px-5 py-4 sm:-left-8">
                <p className="font-display text-2xl font-semibold text-accent">850+</p>
                <p className="text-xs font-medium text-muted-foreground">homes photographed</p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Stats strip */}
      <section className="px-4 sm:px-6">
        <Reveal>
          <div className="glass mx-auto grid max-w-7xl grid-cols-2 gap-8 rounded-3xl px-6 py-10 md:grid-cols-4">
            {stats.map((s) => (
              <div key={s.label} className="text-center">
                <p className="font-display text-3xl font-semibold text-primary sm:text-4xl">
                  {s.value}
                </p>
                <p className="mt-1.5 text-sm text-muted-foreground">{s.label}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </section>

      {/* Services grid */}
      <section className="px-4 py-20 sm:px-6">
        <div className="mx-auto max-w-7xl">
          <Reveal className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-semibold uppercase tracking-widest text-accent">
              What we do
            </p>
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-primary sm:text-4xl">
              Services built for hosts
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground">
              One team for every visual your listing needs — shoot once, dominate the search
              results.
            </p>
          </Reveal>
          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {services.map((service, i) => (
              <Reveal key={service.slug} delay={i * 0.08}>
                <ServiceCard service={service} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* About teaser */}
      <section className="px-4 pb-20 sm:px-6">
        <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2">
          <Reveal>
            <div className="relative">
              <div
                aria-hidden
                className="absolute -inset-3 rounded-[2rem] bg-gradient-to-tr from-primary/20 to-accent/30 blur-2xl"
              />
              <div className="glass-strong relative overflow-hidden rounded-[2rem] p-2.5">
                <Image
                  src="/images/gallery-kitchen.jpg"
                  alt="Styled vacation rental kitchen with terracotta tile backsplash and ceramic decor"
                  width={1280}
                  height={720}
                  className="aspect-[16/10] w-full rounded-3xl object-cover"
                />
              </div>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="text-sm font-semibold uppercase tracking-widest text-accent">
              More than photos
            </p>
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-primary sm:text-4xl">
              A booking machine, not just a photo shoot
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground">
              Every frame is engineered for conversion — styled like a boutique hotel, lit like a
              golden morning, and ordered to make guests hit &ldquo;reserve&rdquo;.
            </p>
            <ul className="mt-6 space-y-3">
              {[
                "Award-winning composition and color",
                "Host-focused storytelling in every shot",
                "Delivered in 72 hours, guaranteed",
              ].map((item) => (
                <li key={item} className="flex items-start gap-3 text-primary">
                  <span className="btn-gradient mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full">
                    <Check className="h-3.5 w-3.5 text-white" />
                  </span>
                  <span className="font-medium">{item}</span>
                </li>
              ))}
            </ul>
            <Link
              href="/about"
              className={cn(buttonVariants({ variant: "outline" }), "glass mt-8 text-primary")}
            >
              Meet StayShot
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* Testimonials */}
      <section className="px-4 pb-20 sm:px-6">
        <div className="mx-auto max-w-7xl">
          <Reveal className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-semibold uppercase tracking-widest text-accent">
              Host love
            </p>
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-primary sm:text-4xl">
              What hosts say after the shoot
            </h2>
          </Reveal>
          <Reveal delay={0.1} className="mt-12">
            <TestimonialSlider />
          </Reveal>
        </div>
      </section>

      {/* FAQ */}
      <section className="px-4 pb-20 sm:px-6">
        <div className="mx-auto max-w-7xl">
          <Reveal className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-semibold uppercase tracking-widest text-accent">FAQ</p>
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-primary sm:text-4xl">
              Questions, answered
            </h2>
          </Reveal>
          <Reveal delay={0.1} className="mt-12">
            <Faq items={faqs} />
          </Reveal>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
