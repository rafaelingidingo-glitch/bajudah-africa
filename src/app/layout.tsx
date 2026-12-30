import type { Metadata, Viewport } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";
import { ScrollProgress } from "@/components/scroll-progress";
import { SmoothScroll } from "@/components/smooth-scroll";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-poppins",
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

const siteDescription =
  "BAJUDAH AFRICA sources minerals from independent miners and traders across East Africa and connects supply with international buyers. Explore gold, copper cathode, copper concentrate, copper wire scrap, tanzanite, diamond and ruby, and request a quote.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "BAJUDAH AFRICA | East African Minerals. Global Markets.",
    template: "%s | BAJUDAH AFRICA",
  },
  description: siteDescription,
  keywords: [
    "BAJUDAH AFRICA",
    "East African minerals",
    "mineral trading",
    "gold",
    "copper",
    "copper cathode",
    "copper concentrate",
    "copper wire scrap",
    "tanzanite",
    "diamond",
    "ruby",
    "Nairobi",
  ],
  openGraph: {
    type: "website",
    siteName: "BAJUDAH AFRICA",
    title: "BAJUDAH AFRICA | East African Minerals. Global Markets.",
    description: siteDescription,
    images: [
      {
        url: "/images/site/hero-minerals.webp",
        width: 1392,
        height: 752,
        alt: "Natural gold ore, copper, tanzanite, rough diamonds and ruby on dark slate",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "BAJUDAH AFRICA | East African Minerals. Global Markets.",
    description: siteDescription,
    images: ["/images/site/hero-minerals.webp"],
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0F1C38",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={poppins.variable}>
      <body className="min-h-screen bg-white font-sans text-navy antialiased">
        <noscript>
          <style>{
            "[data-reveal]{opacity:1!important;transform:none!important;clip-path:none!important}"
          }</style>
        </noscript>
        <SmoothScroll />
        <ScrollProgress />
        {children}
      </body>
    </html>
  );
}
