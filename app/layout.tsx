import type { Metadata, Viewport } from "next";
import { Caveat, Figtree, Young_Serif } from "next/font/google";
import { EnquiryProvider } from "@/components/enquiry/enquiry-provider";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { MobileBar } from "@/components/mobile-bar";
import { siteUrl } from "@/lib/contact";
import { partnerKeywords, partners } from "@/lib/partners";
import { site } from "@/lib/site";
import "./globals.css";

const figtree = Figtree({ variable: "--font-figtree", subsets: ["latin"], display: "swap" });
const youngSerif = Young_Serif({ variable: "--font-young-serif", subsets: ["latin"], weight: "400", display: "swap" });
const caveat = Caveat({ variable: "--font-caveat", subsets: ["latin"], display: "swap" });

const title = "KM Developers | Homes in Bhayandar, Mira Road, Naigaon & Boisar";
const description =
  "KM Developers builds quality homes in Bhayandar, Mira Road, Naigaon and Boisar. 50+ completed projects and 3,000+ units sold since 2009. Book a site visit.";
const keywords = [
  "KM Developers",
  "KM Developers Bhayandar",
  "KM Developers Mira Road",
  "KM Developers Naigaon",
  "KM Developers Boisar",
  "real estate developers in Mira-Bhayandar",
  "builders in Bhayandar West",
  "new projects in Bhayandar",
  "new projects in Mira Road East",
  "new projects in Naigaon East",
  "new projects in Boisar East",
  "affordable homes in Boisar",
  "Kadam and Mehta KM Developers",
  ...partners.flatMap(partnerKeywords),
];

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: title, template: "%s | KM Developers" },
  description,
  keywords,
  applicationName: site.name,
  authors: [{ name: site.name, url: siteUrl }],
  creator: site.name,
  publisher: site.name,
  category: "Real estate",
  // Lets search results show full-size photos and longer snippets.
  robots: { "max-image-preview": "large", "max-snippet": -1 },
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: site.name,
    title,
    description,
    url: "/",
    locale: "en_IN",
    images: [{ url: "/images/cover.jpg", width: 1600, height: 800, alt: "KM Developers" }],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/images/cover.jpg"],
  },
};

export const viewport: Viewport = {
  themeColor: "#43461a",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-IN" className={`${figtree.variable} ${youngSerif.variable} ${caveat.variable} antialiased`}>
      <body className="flex min-h-dvh flex-col">
        <EnquiryProvider>
          <a
            href="#main"
            className="sr-only z-[60] rounded-full bg-olive px-5 py-3 text-cream focus:not-sr-only focus:fixed focus:top-4 focus:left-4"
          >
            Skip to content
          </a>
          <Header />
          <main id="main" className="flex-1">
            {children}
          </main>
          <Footer />
          <MobileBar />
        </EnquiryProvider>
      </body>
    </html>
  );
}
