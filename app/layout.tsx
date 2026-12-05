import type { Metadata } from "next";
import { Cormorant_Garamond, Outfit, JetBrains_Mono } from "next/font/google";
import { profile } from "@/lib/content";
import "./globals.css";

const display = Cormorant_Garamond({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
});

const sans = Outfit({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
});

const mono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
});

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  jobTitle: "DevOps · SRE · Platform Engineer",
  url: "https://himanshusaini.online",
  email: `mailto:${profile.email}`,
  telephone: profile.phone,
  sameAs: [profile.linkedin, profile.github],
};

export const metadata: Metadata = {
  metadataBase: new URL("https://himanshusaini.online"),
  alternates: { canonical: "/" },
  title: "Himanshu Saini — DevOps, SRE & Platform Engineering",
  description:
    "Portfolio of Himanshu Saini. End-to-end ownership of cloud platforms, GitOps, reliability, cost, and security — Axis Bank and WizCommerce.",
  openGraph: {
    type: "website",
    url: "https://himanshusaini.online",
    siteName: "Himanshu Saini",
    title: "Himanshu Saini — DevOps, SRE & Platform Engineering",
    description:
      "End-to-end ownership of cloud platforms, GitOps, reliability, cost, and security — Axis Bank and WizCommerce.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Himanshu Saini — DevOps, SRE & Platform Engineering",
    description:
      "End-to-end ownership of cloud platforms, GitOps, reliability, cost, and security — Axis Bank and WizCommerce.",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${display.variable} ${sans.variable} ${mono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
