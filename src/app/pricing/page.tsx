import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check, Sparkles } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import Reveal from "@/components/reveal";
import Faq from "@/components/faq";
import CtaBand from "@/components/cta-band";

export const metadata: Metadata = {
  title: "Pricing",
  description:
    "Simple, transparent packages for vacation rental photography — from $249. Essential, Signature, and Premium options with 72-hour delivery.",
};

const tiers = [
  {
    name: "Essential",
    price: 249,
    blurb: "Perfect for new listings or refreshing a tired profile.",
    features: [
      "20+ professionally edited photos",
      "1–2 hours on-site coverage",
      "Basic retouching & color grading",
      "Full commercial license",
      "72-hour delivery",
      "1 revision round",
    ],
    popular: false,
  },
  {
    name: "Signature",
    price: 449,
    blurb: "Our most popular package — the full host upgrade.",
    features: [
      "40+ professionally edited photos",
      "Twilight & exterior shoot",
      "Advanced retouching & HDR",
      "Interior styling guidance session",
      "Full commercial license",
      "72-hour delivery",
      "2 revision rounds",
    ],
    popular: true,
  },
  {
    name: "Premium",
    price: 799,
    blurb: "The complete listing makeover, end to end.",
    features: [
      "Everything in Signature",
      "3D virtual tour (2,000 sq ft)",
      "Drone aerial photography",
      "Video walkthrough (60s)",
      "Virtual staging (up to 5 rooms)",
      "Priority scheduling",
      "Same-week delivery",
    ],
    popular: false,
  },
];

const addons = [
  { name: "Extra edited photos", price: "$12 / photo" },
  { name: "Same-day delivery", price: "$99" },
  { name: "Additional virtual staging rooms", price: "$49 / room" },
  { name: "Social media reel edit", price: "$149" },
  { name: "Floor plan diagram", price: "$59" },
];

const pricingFaqs = [
  {
    q: "What if my home is larger than the package covers?",
    a: "No problem — we'll quote a custom package based on square footage and room count. Most homes fit within Signature; Premium covers up to 2,000 sq ft for the 3D tour.",
  },
  {
    q: "Are there travel fees?",
    a: "Within 100 miles of San Diego, no. Beyond that we quote a flat travel fee before you book — no surprises.",
  },
  {
    q: "Can I upgrade after booking?",
    a: "Yes — upgrades are prorated and applied to your invoice. Many hosts start with Essential and add twilight or staging once they see the first results.",
  },
];

export default function PricingPage() {
  return (
    <>
      {/* Hero */}
      <section className="px-4 pt-32 pb-12 sm:px-6 sm:pt-40">
        <div className="mx-auto max-w-7xl">
          <Reveal className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-semibold uppercase tracking-widest text-accent">
              Pricing
            </p>
            <h1 className="mt-4 font-display text-4xl font-semibold leading-tight tracking-tight text-primary sm:text-5xl">
              Simple packages, <span className="text-gradient">serious results.</span>
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
              Transparent pricing with no hidden fees. Every package includes a free 15-minute
              consult and full commercial licensing.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Tiers */}
      <section className="px-4 py-12 sm:px-6">
        <div className="mx-auto grid max-w-7xl gap-6 lg:grid-cols-3">
          {tiers.map((tier, i) => (
            <Reveal key={tier.name} delay={i * 0.1}>
              <div
                className={cn(
                  "card-hover relative h-full rounded-3xl p-8",
                  tier.popular
                    ? "glass-strong ring-2 ring-accent"
                    : "glass"
                )}
              >
                {tier.popular && (
                  <span className="btn-gradient absolute -top-3.5 left-1/2 inline-flex -translate-x-1/2 items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-semibold">
                    <Sparkles className="h-3.5 w-3.5" /> Most popular
                  </span>
                )}
                <h2 className="font-display text-xl font-semibold text-primary">{tier.name}</h2>
                <p className="mt-1 text-sm text-muted-foreground">{tier.blurb}</p>
                <div className="mt-6 flex items-baseline gap-1.5">
                  <span className="font-display text-5xl font-semibold text-primary">
                    ${tier.price}
                  </span>
                  <span className="text-sm text-muted-foreground">/ package</span>
                </div>
                <ul className="mt-7 space-y-3">
                  {tier.features.map((f) => (
                    <li key={f} className="flex items-start gap-2.5 text-sm text-primary">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                      {f}
                    </li>
                  ))}
                </ul>
                <Link
                  href="/contact"
                  className={cn(
                    buttonVariants({ size: "lg" }),
                    tier.popular ? "btn-gradient mt-8 w-full" : "glass mt-8 w-full text-primary"
                  )}
                >
                  Choose {tier.name}
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Add-ons */}
      <section className="px-4 py-12 sm:px-6">
        <div className="mx-auto max-w-4xl">
          <Reveal className="text-center">
            <h2 className="font-display text-2xl font-semibold tracking-tight text-primary sm:text-3xl">
              Add-ons
            </h2>
            <p className="mt-2 text-sm text-muted-foreground">
              Mix and match to build the perfect package for your home.
            </p>
          </Reveal>
          <Reveal delay={0.1} className="mt-8">
            <div className="glass divide-y divide-border rounded-3xl">
              {addons.map((a) => (
                <div
                  key={a.name}
                  className="flex items-center justify-between gap-4 px-6 py-4"
                >
                  <span className="font-medium text-primary">{a.name}</span>
                  <span className="font-display font-semibold text-accent">{a.price}</span>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Pricing FAQ */}
      <section className="px-4 py-12 sm:px-6">
        <div className="mx-auto max-w-7xl">
          <Reveal className="mx-auto max-w-2xl text-center">
            <h2 className="font-display text-3xl font-semibold tracking-tight text-primary sm:text-4xl">
              Pricing questions
            </h2>
          </Reveal>
          <Reveal delay={0.1} className="mt-10">
            <Faq items={pricingFaqs} />
          </Reveal>
        </div>
      </section>

      <CtaBand
        title="Not sure which package fits?"
        subtitle="Tell us about your home and we'll recommend the package that pays for itself fastest."
      />
    </>
  );
}
