import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import "./navigation.css";
import "./typography.css";
import SectionNavigation from "@/components/layout/SectionNavigation";
import SectionAnimations from "@/components/layout/SectionAnimations";
import { allowIndexing, siteDescription, siteName, siteUrl } from "@/lib/site";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: "WAARR Defence Academy | NDA, CDS, AFCAT & SSB Preparation",
  description: siteDescription,
  applicationName: siteName,
  // "./" resolves against each page's own path, so every page gets a
  // self-referencing canonical without query strings.
  alternates: { canonical: "./" },
  openGraph: {
    type: "website",
    siteName,
    locale: "en_IN",
    url: "./",
  },
  twitter: { card: "summary_large_image" },
  robots: allowIndexing
    ? { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 } }
    : { index: false, follow: false },
  icons: { icon: [{ url: "/favicon.ico" }, { url: "/favicon.svg", type: "image/svg+xml" }] },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col"><SectionNavigation /><SectionAnimations />{children}</body>
    </html>
  );
}
