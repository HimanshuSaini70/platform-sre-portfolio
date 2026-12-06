import type { Metadata } from "next";
import type { Viewport } from "next";
import { Bricolage_Grotesque, JetBrains_Mono } from "next/font/google";
import { profile } from "@/lib/content";
import "./globals.css";

const sans = Bricolage_Grotesque({
  variable: "--font-sans",
  subsets: ["latin"],
  axes: ["opsz", "wdth"],
  display: "swap",
});

const mono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f5f7fb" },
    { media: "(prefers-color-scheme: dark)", color: "#080d1a" },
  ],
};

// Runs before paint: saved choice wins, otherwise follow the OS setting.
const themeScript = `(function(){try{var t=localStorage.getItem("theme");var d=t?t==="dark":window.matchMedia("(prefers-color-scheme: dark)").matches;if(d)document.documentElement.classList.add("dark")}catch(e){}})()`;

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
      suppressHydrationWarning
      className={`${sans.variable} ${mono.variable} h-full antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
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
