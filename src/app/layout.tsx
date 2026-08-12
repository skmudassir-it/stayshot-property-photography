import type { Metadata } from "next";
import { Inter, Fraunces } from "next/font/google";
import "@fortawesome/fontawesome-free/css/all.min.css";
import "./globals.css";
import { Toaster } from "sonner";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import { siteConfig } from "@/lib/site";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const fraunces = Fraunces({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-fraunces",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `${siteConfig.name} — Airbnb & Vacation Rental Photography`,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  keywords: [
    "Airbnb photography",
    "vacation rental photography",
    "real estate photography",
    "virtual staging",
    "3D virtual tours",
    "drone photography",
    "listing photos",
  ],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteConfig.url,
    siteName: siteConfig.name,
    title: `${siteConfig.name} — Airbnb & Vacation Rental Photography`,
    description: siteConfig.description,
    images: [
      {
        url: "/images/og.jpg",
        width: 1200,
        height: 630,
        alt: siteConfig.name,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.name} — Airbnb & Vacation Rental Photography`,
    description: siteConfig.description,
    images: ["/images/og.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${fraunces.variable}`}>
      <body className="min-h-screen antialiased">
        <div
          aria-hidden
          className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
        >
          <div className="blob animate-blob left-[-10%] top-[-15%] h-[34rem] w-[34rem] bg-accent/30" />
          <div
            className="blob animate-blob right-[-12%] top-[25%] h-[30rem] w-[30rem] bg-primary/15"
            style={{ animationDelay: "-6s" }}
          />
          <div
            className="blob animate-blob bottom-[-18%] left-[20%] h-[32rem] w-[32rem] bg-accent/20"
            style={{ animationDelay: "-11s" }}
          />
        </div>
        <Navbar />
        <main>{children}</main>
        <Footer />
        <Toaster position="top-right" richColors closeButton />
      </body>
    </html>
  );
}
