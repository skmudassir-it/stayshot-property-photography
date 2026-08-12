"use client";

import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { quoteSchema, type QuoteInput } from "@/lib/quote-schema";
import { services } from "@/lib/services";

const propertyTypes = ["Apartment", "House", "Cabin", "Villa", "Studio", "Guesthouse", "Other"];

export default function QuoteForm() {
  const {
    register,
    control,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<QuoteInput>({
    resolver: zodResolver(quoteSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      propertyType: "",
      service: "",
      message: "",
    },
  });

  const onSubmit = async (data: QuoteInput) => {
    try {
      const res = await fetch("/api/quote", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = await res.json();
      if (res.ok && json.success) {
        toast.success("Quote request sent! We'll be in touch within 24 hours.");
        reset();
      } else {
        toast.error(json.error ?? "Something went wrong. Please try again.");
      }
    } catch {
      toast.error("Network error. Please try again.");
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="name">Full name</Label>
          <Input
            id="name"
            placeholder="Jordan Rivers"
            className="h-12 rounded-xl bg-white/70"
            {...register("name")}
          />
          {errors.name && <p className="text-sm text-destructive">{errors.name.message}</p>}
        </div>
        <div className="space-y-2">
          <Label htmlFor="email">Email</Label>
          <Input
            id="email"
            type="email"
            placeholder="you@example.com"
            className="h-12 rounded-xl bg-white/70"
            {...register("email")}
          />
          {errors.email && <p className="text-sm text-destructive">{errors.email.message}</p>}
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="phone">Phone (optional)</Label>
        <Input
          id="phone"
          type="tel"
          placeholder="+1 (555) 000-0000"
          className="h-12 rounded-xl bg-white/70"
          {...register("phone")}
        />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="propertyType">Property type</Label>
          <Controller
            control={control}
            name="propertyType"
            render={({ field }) => (
              <Select value={field.value} onValueChange={(v) => field.onChange(v ?? "")}>
                <SelectTrigger id="propertyType" className="h-12 w-full rounded-xl bg-white/70">
                  <SelectValue placeholder="Select property type" />
                </SelectTrigger>
                <SelectContent>
                  {propertyTypes.map((t) => (
                    <SelectItem key={t} value={t}>
                      {t}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            )}
          />
          {errors.propertyType && (
            <p className="text-sm text-destructive">{errors.propertyType.message}</p>
          )}
        </div>
        <div className="space-y-2">
          <Label htmlFor="service">Service of interest</Label>
          <Controller
            control={control}
            name="service"
            render={({ field }) => (
              <Select value={field.value} onValueChange={(v) => field.onChange(v ?? "")}>
                <SelectTrigger id="service" className="h-12 w-full rounded-xl bg-white/70">
                  <SelectValue placeholder="Select a service" />
                </SelectTrigger>
                <SelectContent>
                  {services.map((s) => (
                    <SelectItem key={s.slug} value={s.title}>
                      {s.title}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            )}
          />
          {errors.service && <p className="text-sm text-destructive">{errors.service.message}</p>}
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="message">Tell us about your property</Label>
        <Textarea
          id="message"
          placeholder="Bedrooms, location, what you'd love guests to feel when they see your listing…"
          rows={4}
          className="rounded-xl bg-white/70"
          {...register("message")}
        />
        {errors.message && <p className="text-sm text-destructive">{errors.message.message}</p>}
      </div>

      <Button type="submit" size="lg" className="btn-gradient w-full" disabled={isSubmitting}>
        {isSubmitting ? "Sending…" : "Request my free quote"}
      </Button>
      <p className="text-center text-xs text-muted-foreground">
        No spam, ever. We reply within 24 hours with a tailored quote.
      </p>
    </form>
  );
}
