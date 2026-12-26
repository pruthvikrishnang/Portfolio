import type { Metadata } from "next";
import "./globals.css";
import { SITE_CONFIG } from "@/data/site";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.canonicalBaseUrl),
  title: {
    default: `${SITE_CONFIG.name} (pruthvikrishnang) — Applied AI & Full-Stack Engineer`,
    template: `%s | ${SITE_CONFIG.name}`,
  },
  description: `${SITE_CONFIG.name} (pruthvikrishnang): ${SITE_CONFIG.openingStatement}`,
  keywords: [
    "pruthvikrishnang",
    "Pruthvi Krishna N G",
    "Pruthvi Krishna NG",
    "Applied AI Engineer",
    "LLM Engineer",
    "Full-Stack Developer",
    "RV University",
  ],
  authors: [{ name: SITE_CONFIG.name, url: SITE_CONFIG.canonicalBaseUrl }],
  creator: SITE_CONFIG.name,
  alternates: {
    canonical: SITE_CONFIG.canonicalBaseUrl,
  },
  openGraph: {
    type: "website",
    url: SITE_CONFIG.canonicalBaseUrl,
    title: `${SITE_CONFIG.name} (pruthvikrishnang) — Applied AI & Full-Stack Engineer`,
    description: SITE_CONFIG.openingStatement,
    siteName: SITE_CONFIG.name,
    images: [
      {
        url: "/images/pruthvi-studio.jpg",
        width: 1024,
        height: 1024,
        alt: `${SITE_CONFIG.name} portrait`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE_CONFIG.name} (pruthvikrishnang) — Applied AI & Full-Stack Engineer`,
    description: SITE_CONFIG.openingStatement,
    images: ["/images/pruthvi-studio.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
  verification: {
    google: "Yledopr4D78dmN68Rpjurb2uMbd6khOhcQLSu6MxlaE",
  },
};

const themeInitScript = `
(function() {
  try {
    var saved = localStorage.getItem('theme');
    var sysDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    var theme = (saved === 'light' || saved === 'dark') ? saved : (sysDark ? 'dark' : 'light');
    document.documentElement.setAttribute('data-theme', theme);
  } catch (e) {}
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const personJsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: SITE_CONFIG.name,
    alternateName: ["pruthvikrishnang", "Pruthvi Krishna NG", "Pruthvi Krishna N.G."],
    identifier: "pruthvikrishnang",
    url: SITE_CONFIG.canonicalBaseUrl,
    email: `mailto:${SITE_CONFIG.email}`,
    jobTitle: "Applied AI & Full-Stack Engineer",
    affiliation: {
      "@type": "CollegeOrUniversity",
      name: "RV University",
      address: "Bengaluru, India",
    },
    sameAs: [
      SITE_CONFIG.githubUrl,
      SITE_CONFIG.linkedinUrl,
      SITE_CONFIG.kaggleUrl,
      SITE_CONFIG.skillsProfileUrl,
    ],
  };

  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){var l=document.createElement('link');l.rel='stylesheet';l.href='https://fonts.googleapis.com/css2?family=IBM+Plex+Sans:wght@400;500;600&family=JetBrains+Mono:wght@400;500&family=Space+Grotesk:wght@500;600;700&display=swap';document.head.appendChild(l);})();`,
          }}
        />
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
      </head>
      <body className="min-h-screen antialiased selection:bg-[var(--accent-primary)] selection:text-[var(--accent-primary-ink)]">
        {children}
      </body>
    </html>
  );
}
