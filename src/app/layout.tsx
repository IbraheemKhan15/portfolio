import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { profile, siteUrl } from "@/content";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const title = `${profile.shortName}: AI Engineer, Voice Agents & Agentic AI`;
const description =
  "AI Engineer in Islamabad building production voice agents (LiveKit, OpenAI Realtime, MCP), RAG systems and document intelligence for healthcare. Open to roles.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  keywords: [
    "AI Engineer",
    "Voice AI",
    "Voice agents",
    "LiveKit",
    "OpenAI Realtime",
    "MCP",
    "RAG",
    "LangGraph",
    "Healthcare AI",
    "Islamabad",
    "Pakistan",
  ],
  authors: [{ name: profile.name, url: siteUrl }],
  openGraph: {
    type: "website",
    url: siteUrl,
    siteName: profile.shortName,
    title,
    description,
  },
  twitter: { card: "summary_large_image", title, description },
};

// Structured data so search engines understand who the site is about.
const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  jobTitle: profile.role,
  url: siteUrl,
  email: `mailto:${profile.email}`,
  address: { "@type": "PostalAddress", addressLocality: "Islamabad", addressCountry: "PK" },
  alumniOf: "Institute of Space Technology",
  worksFor: { "@type": "Organization", name: "CareCloud" },
  sameAs: [profile.links.linkedin, profile.links.github],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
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
