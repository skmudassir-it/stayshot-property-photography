import type { Metadata } from "next";
import Image from "next/image";
import Reveal from "@/components/reveal";
import CtaBand from "@/components/cta-band";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Case studies from real StayShot shoots — how better photography lifted bookings, occupancy, and nightly rates for vacation rental hosts.",
};

const projects = [
  {
    name: "Lakefront Pine Cabin",
    location: "Lake Tahoe, CA",
    image: "/images/project-cabin.jpg",
    alt: "Rustic modern mountain cabin interior with wood beams, linen sofa, and forest views",
    challenge:
      "A gorgeous A-frame hidden behind dark, phone-shot photos that made it look dated and cramped.",
    result:
      "We re-shot with natural light, added a twilight exterior, and staged the loft as a cozy reading nook.",
    metrics: [
      { value: "+38%", label: "booking rate" },
      { value: "+$42", label: "nightly rate" },
      { value: "4.97★", label: "guest rating" },
    ],
    quote:
      "The A-frame finally looks like the dream it is. We doubled our revenue in one season.",
    author: "— Sarah M., host",
  },
  {
    name: "Coastal Blue Apartment",
    location: "La Jolla, CA",
    image: "/images/project-coastal.jpg",
    alt: "Bright coastal apartment living room with white walls, blue and coral accents, and a sea view window",
    challenge:
      "A stunning one-bedroom with ocean views that guests kept calling 'smaller than expected'.",
    result:
      "Wide-angle composition, a 3D tour, and drone aerials showing the beachfront setting — plus a virtual-staged dining nook.",
    metrics: [
      { value: "+52%", label: "occupancy" },
      { value: "-23%", label: "cancellations" },
      { value: "8.4×", label: "inquiries" },
    ],
    quote:
      "Guests now say the listing is exactly what they got — or better. That never happened before.",
    author: "— David R., owner",
  },
  {
    name: "Villa Verde Estate",
    location: "Scottsdale, AZ",
    image: "/images/project-villa.jpg",
    alt: "Luxury villa bedroom with canopy bed, crisp white linen, terracotta accents, and arched window light",
    challenge:
      "A luxury estate marketing itself like a budget rental — no twilight shots, no aerials, no story.",
    result:
      "A full Premium package: twilight exteriors, drone flyover, video walkthrough, and 3D tour.",
    metrics: [
      { value: "+27%", label: "ADR growth" },
      { value: "2.1×", label: "direct bookings" },
      { value: "0", label: "empty weekends" },
    ],
    quote:
      "StayShot repositioned us as a destination, not a rental. The calendar speaks for itself.",
    author: "— Elena K., property manager",
  },
];

export default function ProjectsPage() {
  return (
    <>
      {/* Hero */}
      <section className="px-4 pt-32 pb-16 sm:px-6 sm:pt-40">
        <div className="mx-auto max-w-7xl">
          <Reveal className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-semibold uppercase tracking-widest text-accent">
              Case studies
            </p>
            <h1 className="mt-4 font-display text-4xl font-semibold leading-tight tracking-tight text-primary sm:text-5xl">
              Real homes. <span className="text-gradient">Real bookings.</span>
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
              A few recent shoots and what changed for the hosts behind them.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Case studies */}
      <section className="px-4 pb-16 sm:px-6">
        <div className="mx-auto max-w-7xl space-y-20">
          {projects.map((p, i) => (
            <Reveal key={p.name}>
              <article
                className={`grid items-center gap-10 lg:grid-cols-2 ${
                  i % 2 === 1 ? "lg:[&>*:first-child]:order-2" : ""
                }`}
              >
                <div className="relative">
                  <div
                    aria-hidden
                    className="absolute -inset-3 rounded-[2rem] bg-gradient-to-tr from-accent/30 to-primary/15 blur-2xl"
                  />
                  <div className="glass-strong relative overflow-hidden rounded-[2rem] p-2.5">
                    <Image
                      src={p.image}
                      alt={p.alt}
                      width={1280}
                      height={720}
                      className="aspect-[16/10] w-full rounded-3xl object-cover"
                    />
                  </div>
                </div>
                <div>
                  <p className="text-sm font-semibold uppercase tracking-widest text-accent">
                    {p.location}
                  </p>
                  <h2 className="mt-2 font-display text-2xl font-semibold tracking-tight text-primary sm:text-3xl">
                    {p.name}
                  </h2>
                  <div className="mt-5 space-y-4 text-sm leading-relaxed text-muted-foreground">
                    <p>
                      <span className="font-semibold text-primary">The challenge: </span>
                      {p.challenge}
                    </p>
                    <p>
                      <span className="font-semibold text-primary">The StayShot fix: </span>
                      {p.result}
                    </p>
                  </div>
                  <div className="mt-6 flex flex-wrap gap-3">
                    {p.metrics.map((m) => (
                      <span
                        key={m.label}
                        className="glass rounded-2xl px-5 py-3 text-center"
                      >
                        <span className="block font-display text-xl font-semibold text-accent">
                          {m.value}
                        </span>
                        <span className="block text-xs text-muted-foreground">{m.label}</span>
                      </span>
                    ))}
                  </div>
                  <blockquote className="mt-6 border-l-2 border-accent pl-4 text-sm italic leading-relaxed text-primary/80">
                    &ldquo;{p.quote}&rdquo; <span className="not-italic text-muted-foreground">{p.author}</span>
                  </blockquote>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <CtaBand
        title="Your home could be next"
        subtitle="See what great photography can do for your listing — starting with a free sample edit."
      />
    </>
  );
}
