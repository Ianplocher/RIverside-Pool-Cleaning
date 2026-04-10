import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { siteConfig } from "@/config/site.config";
import { LocalBusinessSchema } from "@/components/structured-data";

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" });

export const metadata: Metadata = {
  metadataBase: new URL(`https://${siteConfig.domain}`),
  title: {
    default: `Pool Cleaning Service Riverside CA | ${siteConfig.brand}`,
    template: `%s | ${siteConfig.brand}`,
  },
  description: `Professional pool cleaning and maintenance service in Riverside, CA. Weekly cleaning, green pool cleanup, equipment repair. Licensed & insured. Call ${siteConfig.phone}`,
  keywords: [
    "pool cleaning riverside ca",
    "pool service riverside",
    "pool maintenance riverside ca",
    "pool cleaning service riverside",
    "green pool cleanup riverside",
    "pool repair riverside ca",
    "weekly pool service riverside",
  ],
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: siteConfig.brand,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: {
    canonical: `https://${siteConfig.domain}`,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={cn("scroll-smooth", inter.variable)}>
      <body className="min-h-screen bg-background font-sans antialiased">
        <LocalBusinessSchema />
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
