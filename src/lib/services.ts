import {
  Camera,
  Sunset,
  Sofa,
  Box,
  Plane,
  Sparkles,
  Video,
  type LucideIcon,
} from "lucide-react";

export type Service = {
  slug: string;
  title: string;
  tagline: string;
  image: string;
  icon: LucideIcon;
  priceFrom: number;
  duration: string;
  overview: string;
  features: string[];
  includes: string[];
  process: { title: string; desc: string }[];
};

export const services: Service[] = [
  {
    slug: "airbnb-listing-photography",
    title: "Airbnb Listing Photography",
    tagline: "Scroll-stopping photos that turn lookers into bookers.",
    image: "/images/service-airbnb.jpg",
    icon: Camera,
    priceFrom: 249,
    duration: "1–2 hours on site",
    overview:
      "Your listing photo is the first handshake with every potential guest. We shoot bright, airy, magazine-quality photos that highlight your home's best features — and the lifestyle guests are actually booking.",
    features: [
      "Natural-light mastery for bright, airy rooms",
      "Wide-angle composition without distortion",
      "HDR blending for balanced windows and interiors",
      "Hotel-quality styling touch-ups on location",
      "Ordered for clicks: first photos win bookings",
    ],
    includes: [
      "20+ professionally edited photos",
      "RAW culling and color grading",
      "Basic retouching and straightening",
      "Full commercial license (Airbnb, VRBO, Booking.com)",
      "Delivery in 72 hours",
      "1 revision round included",
    ],
    process: [
      { title: "Book & brief", desc: "Pick a time, share your home's best features, and we'll plan the shot list around the light." },
      { title: "We shoot", desc: "A pro photographer visits, styles each room, and captures 100+ frames." },
      { title: "Styled & delivered", desc: "You receive hand-picked, edited photos ready to publish in 72 hours." },
    ],
  },
  {
    slug: "twilight-exterior-shoots",
    title: "Twilight & Exterior Shoots",
    tagline: "The golden-hour glow that makes guests fall in love before they arrive.",
    image: "/images/service-twilight.jpg",
    icon: Sunset,
    priceFrom: 349,
    duration: "Sunset + dusk coverage",
    overview:
      "A warm, lit-from-within exterior at dusk is the single highest-converting photo in vacation rental marketing. We time the light perfectly and capture your home at its most inviting moment.",
    features: [
      "Perfect timing: blue hour + dusk sequence",
      "Interior lights staged for a cozy glow",
      "Pool, patio, and landscape included",
      "Long-exposure mastery for crisp results",
      "Drone twilight option available",
    ],
    includes: [
      "10+ edited twilight and exterior photos",
      "HDR and exposure blending",
      "Sky replacement where needed",
      "Full commercial license",
      "Delivery in 72 hours",
      "1 revision round included",
    ],
    process: [
      { title: "Plan the light", desc: "We pick the best date for sunset conditions and plan the glow sequence." },
      { title: "Shoot at dusk", desc: "We capture the full transition — golden hour through blue hour." },
      { title: "Deliver the magic", desc: "Edited twilight photos that stop the scroll, in 72 hours." },
    ],
  },
  {
    slug: "virtual-staging",
    title: "Virtual Staging",
    tagline: "Furnished, warm, and ready to book — without moving a single sofa.",
    image: "/images/service-staging.jpg",
    icon: Sofa,
    priceFrom: 99,
    duration: "Per room, 48h delivery",
    overview:
      "Empty rooms photograph cold. We digitally furnish them with photorealistic, on-trend furniture that matches your space's architecture — so every room looks lived-in and bookable.",
    features: [
      "Photorealistic furniture and decor",
      "Styles matched to your home's vibe",
      "Scale-accurate to each room",
      "Invisible until you tell guests",
      "Fresh looks for every season",
    ],
    includes: [
      "Up to 5 rooms per session",
      "2 style concepts per room",
      "Unlimited small tweaks",
      "Source files included",
      "48-hour delivery",
      "Free re-do of one room",
    ],
    process: [
      { title: "Send photos", desc: "Share your empty-room photos and your preferred style direction." },
      { title: "We style", desc: "We furnish each room photorealistically, scaled to the architecture." },
      { title: "Approve & publish", desc: "You approve the look and we deliver final files in 48 hours." },
    ],
  },
  {
    slug: "3d-virtual-tours",
    title: "3D Virtual Tours",
    tagline: "Let guests walk every room before they book — and book with confidence.",
    image: "/images/service-3dtour.jpg",
    icon: Box,
    priceFrom: 299,
    duration: "Up to 2,000 sq ft",
    overview:
      "Guests who take a 3D tour book with confidence and cancel less. We capture a dollhouse view plus room-by-room walkthrough, embeddable in your listing in minutes.",
    features: [
      "Dollhouse + floor-plan views",
      "Room-by-room walkthroughs",
      "Embeddable in Airbnb and your site",
      "Works on phone, tablet, and desktop",
      "Optional labels and hotspots",
    ],
    includes: [
      "Full 3D capture up to 2,000 sq ft",
      "Hosted tour with your branding",
      "Embed code for any listing",
      "Optional floor plan diagram",
      "Delivery in 5 business days",
      "1 revision round included",
    ],
    process: [
      { title: "Schedule capture", desc: "We book a window and scan every room with pro 3D equipment." },
      { title: "We process", desc: "The tour is stitched, cleaned, and hosted with your branding." },
      { title: "Embed & publish", desc: "You drop in the embed code and guests start walking through." },
    ],
  },
  {
    slug: "drone-aerial-photography",
    title: "Drone Aerial Photography",
    tagline: "Show the setting, the views, and the wow factor from above.",
    image: "/images/service-drone.jpg",
    icon: Plane,
    priceFrom: 199,
    duration: "FAA-licensed pilot",
    overview:
      "The approach, the pool, the ocean view — some angles only exist from the air. Our licensed pilots capture cinematic aerials that give your listing instant premium status.",
    features: [
      "FAA-licensed, insured pilots",
      "Golden-hour flight scheduling",
      "Property + neighborhood context",
      "Pool, garden, and roofline detail shots",
      "Optional aerial video",
    ],
    includes: [
      "10+ edited aerial photos",
      "4K aerial video clips",
      "Color-graded to match interiors",
      "Full commercial license",
      "Delivery in 72 hours",
      "Weather rescheduling at no cost",
    ],
    process: [
      { title: "Check conditions", desc: "We verify airspace, weather, and the best light window." },
      { title: "Fly the property", desc: "A licensed pilot captures the property and its setting." },
      { title: "Deliver aerials", desc: "Edited, graded photos and clips that elevate the listing." },
    ],
  },
  {
    slug: "interior-styling-guidance",
    title: "Interior Styling Guidance",
    tagline: "Boutique-hotel styling direction that makes every frame irresistible.",
    image: "/images/service-styling.jpg",
    icon: Sparkles,
    priceFrom: 149,
    duration: "1-hour session",
    overview:
      "Great photos start with great styling. Our stylists give you a room-by-room plan — what to keep, what to add, where to move it — so your home photographs like a boutique hotel.",
    features: [
      "Room-by-room styling audit",
      "Curated decor shopping list",
      "Budget-friendly recommendations",
      "Before/after visual guides",
      "Works with any shoot package",
    ],
    includes: [
      "1-hour virtual or on-site session",
      "Written styling plan for every room",
      "Decor and prop shopping list",
      "Lighting tips for each space",
      "Follow-up email support",
      "Credited against Signature+ packages",
    ],
    process: [
      { title: "Walkthrough", desc: "We review your rooms and identify the quick wins." },
      { title: "Style plan", desc: "You get a room-by-room plan with a decor shopping list." },
      { title: "Shoot ready", desc: "Apply the plan and book your shoot — every frame will sing." },
    ],
  },
  {
    slug: "video-walkthroughs",
    title: "Video Walkthroughs",
    tagline: "Cinematic walkthroughs that show the flow, the light, and the feeling.",
    image: "/images/service-video.jpg",
    icon: Video,
    priceFrom: 399,
    duration: "60-second edit",
    overview:
      "Video listings get more saves, shares, and bookings. We produce a cinematic 60-second walkthrough that shows how the spaces flow — scored, stabilized, and listing-ready.",
    features: [
      "Cinematic gimbal movement",
      "Room-to-room flow storytelling",
      "Music scored to your property's vibe",
      "Vertical + horizontal versions",
      "Social media cutdowns included",
    ],
    includes: [
      "60-second hero walkthrough",
      "9:16 vertical and 16:9 versions",
      "Music licensing included",
      "Color grade matching your photos",
      "Delivery in 5 business days",
      "2 revision rounds included",
    ],
    process: [
      { title: "Plan the flow", desc: "We map the walkthrough route to tell your home's story." },
      { title: "Shoot & score", desc: "Cinematic capture on set, then edit and music in post." },
      { title: "Publish everywhere", desc: "Hero + social versions delivered, ready to post." },
    ],
  },
];

export function getService(slug: string): Service | undefined {
  return services.find((s) => s.slug === slug);
}
