import type { Metadata } from "next";
import Image from "next/image";
import { Award, Clock, Heart, ShieldCheck } from "lucide-react";
import Reveal from "@/components/reveal";
import CtaBand from "@/components/cta-band";
import { stats } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description:
    "The story behind StayShot — a team of photographers, stylists, and drone pilots obsessed with making vacation rentals look (and book) their best.",
};

const values = [
  {
    icon: Heart,
    title: "Hosts first",
    desc: "We shoot the way guests book — emotionally. Every frame is built to earn a reservation.",
  },
  {
    icon: Award,
    title: "Craft obsessed",
    desc: "Natural light, precise color, and styling that holds up at every screen size.",
  },
  {
    icon: Clock,
    title: "On time, every time",
    desc: "72-hour delivery is a promise, not a goal. Your listing never goes stale.",
  },
  {
    icon: ShieldCheck,
    title: "Licensed & insured",
    desc: "FAA-licensed pilots, insured shoots, and full commercial licensing for your photos.",
  },
];

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="px-4 pt-32 pb-16 sm:px-6 sm:pt-40">
        <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2">
          <Reveal>
            <p className="text-sm font-semibold uppercase tracking-widest text-accent">
              About StayShot
            </p>
            <h1 className="mt-4 font-display text-4xl font-semibold leading-tight tracking-tight text-primary sm:text-5xl">
              We make homes look{" "}
              <span className="text-gradient">the way they feel.</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">
              StayShot started with a simple frustration: incredible homes with forgettable
              listings. We built a studio that treats every vacation rental like a boutique
              hotel — because that&rsquo;s what guests are buying.
            </p>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-muted-foreground">
              Today our photographers, stylists, and drone pilots have shot 850+ homes across
              the West Coast, helping hosts earn more bookings, higher nightly rates, and
              five-star reviews.
            </p>
          </Reveal>
          <Reveal delay={0.15}>
            <div className="relative">
              <div
                aria-hidden
                className="absolute -inset-3 rounded-[2rem] bg-gradient-to-tr from-accent/40 to-primary/20 blur-2xl"
              />
              <div className="glass-strong relative overflow-hidden rounded-[2rem] p-2.5">
                <Image
                  src="/images/about.jpg"
                  alt="Professional camera on a tripod in a bright, styled vacation rental bedroom"
                  width={1280}
                  height={720}
                  className="aspect-[16/10] w-full rounded-3xl object-cover"
                />
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Stats */}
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

      {/* Values */}
      <section className="px-4 py-20 sm:px-6">
        <div className="mx-auto max-w-7xl">
          <Reveal className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-semibold uppercase tracking-widest text-accent">
              What we stand for
            </p>
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-primary sm:text-4xl">
              The StayShot standard
            </h2>
          </Reveal>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((v, i) => (
              <Reveal key={v.title} delay={i * 0.08}>
                <div className="glass card-hover h-full rounded-3xl p-7">
                  <span className="btn-gradient flex h-11 w-11 items-center justify-center rounded-2xl">
                    <v.icon className="h-5 w-5 text-white" />
                  </span>
                  <h3 className="mt-5 font-display text-lg font-semibold text-primary">
                    {v.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{v.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        title="Let's shoot your story"
        subtitle="Join 850+ hosts who trust StayShot to make their listings unforgettable."
      />
    </>
  );
}
