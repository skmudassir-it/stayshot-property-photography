import type { Metadata } from "next";
import Image from "next/image";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import Reveal from "@/components/reveal";
import QuoteForm from "@/components/quote-form";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get a free quote for your vacation rental photography. Tell us about your property and we'll reply within 24 hours.",
};

export default function ContactPage() {
  return (
    <>
      {/* Hero */}
      <section className="px-4 pt-32 pb-12 sm:px-6 sm:pt-40">
        <div className="mx-auto max-w-7xl">
          <Reveal className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-semibold uppercase tracking-widest text-accent">
              Get a free quote
            </p>
            <h1 className="mt-4 font-display text-4xl font-semibold leading-tight tracking-tight text-primary sm:text-5xl">
              Let&rsquo;s make your listing <span className="text-gradient">unforgettable.</span>
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
              Tell us about your property and we&rsquo;ll reply within 24 hours with a tailored
              quote — plus a free sample edit of one photo.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="px-4 pb-20 sm:px-6">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-5">
          {/* Contact info */}
          <Reveal className="lg:col-span-2">
            <div className="glass-strong h-full rounded-3xl p-8">
              <div className="relative overflow-hidden rounded-2xl">
                <Image
                  src="/images/service-airbnb.jpg"
                  alt="Styled vacation rental bedroom with crisp white bedding and warm morning light"
                  width={1280}
                  height={720}
                  className="aspect-[16/9] w-full rounded-2xl object-cover"
                />
              </div>
              <h2 className="mt-8 font-display text-xl font-semibold text-primary">
                Talk to a human
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                Prefer email or phone? Reach us any way you like — we&rsquo;re real people who
                love talking about great homes.
              </p>
              <ul className="mt-6 space-y-4 text-sm text-primary">
                <li className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                  {siteConfig.address}
                </li>
                <li className="flex items-center gap-3">
                  <Phone className="h-4 w-4 shrink-0 text-accent" />
                  <a href="tel:+14155550184" className="transition-colors hover:text-accent">
                    {siteConfig.phone}
                  </a>
                </li>
                <li className="flex items-center gap-3">
                  <Mail className="h-4 w-4 shrink-0 text-accent" />
                  <a
                    href={`mailto:${siteConfig.email}`}
                    className="transition-colors hover:text-accent"
                  >
                    {siteConfig.email}
                  </a>
                </li>
                <li className="flex items-center gap-3">
                  <Clock className="h-4 w-4 shrink-0 text-accent" />
                  {siteConfig.hours}
                </li>
              </ul>
              <div className="mt-8 border-t border-border pt-6">
                <h3 className="text-sm font-semibold uppercase tracking-widest text-accent">
                  Follow along
                </h3>
                <div className="mt-3 flex gap-2.5">
                  {siteConfig.socials.map((s) => (
                    <a
                      key={s.label}
                      href={s.href}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={s.label}
                      className="flex h-11 w-11 items-center justify-center rounded-full bg-white/60 text-primary transition-colors hover:bg-accent hover:text-white"
                    >
                      <i className={`${s.icon} text-base`} aria-hidden />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>

          {/* Form */}
          <Reveal delay={0.1} className="lg:col-span-3">
            <div className="glass-strong rounded-3xl p-8 sm:p-10">
              <h2 className="font-display text-2xl font-semibold text-primary">
                Request your free quote
              </h2>
              <p className="mt-2 text-sm text-muted-foreground">
                Fields marked with validation are required. We never share your details.
              </p>
              <div className="mt-8">
                <QuoteForm />
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
