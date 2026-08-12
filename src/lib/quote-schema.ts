import { z } from "zod";

export const quoteSchema = z.object({
  name: z.string().min(2, "Please enter your name"),
  email: z.email("Enter a valid email address"),
  phone: z.string().optional(),
  propertyType: z.string().min(1, "Select a property type"),
  service: z.string().min(1, "Select a service"),
  message: z.string().min(10, "Tell us a little more (min 10 characters)"),
});

export type QuoteInput = z.infer<typeof quoteSchema>;
