"use client";

import { useCallback } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";
import { testimonials } from "@/lib/site";

export default function TestimonialSlider() {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true });

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);

  return (
    <div>
      <div className="embla" ref={emblaRef}>
        <div className="embla__container">
          {testimonials.map((t) => (
            <div key={t.name} className="embla__slide">
              <figure className="glass card-hover h-full rounded-3xl p-8">
                <div className="flex gap-1 text-accent" aria-label="5 out of 5 stars">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-current" />
                  ))}
                </div>
                <blockquote className="mt-4 text-base leading-relaxed text-primary/90">
                  &ldquo;{t.quote}&rdquo;
                </blockquote>
                <figcaption className="mt-6 flex items-center gap-3">
                  <span className="btn-gradient flex h-10 w-10 items-center justify-center rounded-full font-display text-sm font-semibold">
                    {t.initials}
                  </span>
                  <span>
                    <span className="block text-sm font-semibold text-primary">{t.name}</span>
                    <span className="block text-xs text-muted-foreground">{t.role}</span>
                  </span>
                </figcaption>
              </figure>
            </div>
          ))}
        </div>
      </div>
      <div className="mt-6 flex justify-center gap-3">
        <button type="button" onClick={scrollPrev} className="embla__button" aria-label="Previous testimonials">
          <ChevronLeft className="h-5 w-5" />
        </button>
        <button type="button" onClick={scrollNext} className="embla__button" aria-label="Next testimonials">
          <ChevronRight className="h-5 w-5" />
        </button>
      </div>
    </div>
  );
}
