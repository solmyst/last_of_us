import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";

import "./globals.css";
import Cursor from "@/components/cursor";
import { personal } from "@/lib/data";
import AmbientBackground from "@/components/ambient-background";
import { ThemeProvider } from "@/components/theme-provider";

const inter = Inter({ 
  subsets: ["latin"], 
  variable: "--font-inter",
  display: "swap"
});

const jetbrainsMono = JetBrains_Mono({ 
  subsets: ["latin"], 
  variable: "--font-jetbrains-mono",
  display: "swap"
});

export const metadata: Metadata = {
  metadataBase: new URL('https://anush.tech'),
  title: "Anush Gupta — Product Manager & Full-Stack Builder",
  description: "Product manager with four Park+ internships and an engineering background. User research, funnel optimization, and AI products built end to end.",
  alternates: {
    canonical: 'https://anush.tech',
  },
  openGraph: {
    title: "Anush Gupta — Product Manager & Full-Stack Builder",
    description: "Product manager with four Park+ internships and an engineering background. User research, funnel optimization, and AI products built end to end.",
    url: "https://anush.tech",
    siteName: "Anush Gupta Portfolio",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Anush Gupta — Product Manager & Full-Stack Builder",
    description: "Product manager with four Park+ internships and an engineering background. User research, funnel optimization, and AI products built end to end.",
  },
};

// Tells search engines that the name, the profiles and this site belong to one person.
const person = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: personal.name,
  url: "https://anush.tech",
  affiliation: { "@type": "CollegeOrUniversity", name: "JECRC University" },
  sameAs: [personal.linkedin, personal.github, personal.leetcode, personal.twitter, "https://buildverse.anush.tech"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    // The theme and first-visit scripts add classes to <html> before React hydrates.
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${inter.variable} ${jetbrainsMono.variable} font-sans antialiased text-text-primary bg-bg-base overflow-x-hidden transition-colors duration-300`}
      >
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }} />
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false}>
          <AmbientBackground />
          {children}
          <Cursor />
        </ThemeProvider>
      </body>
    </html>
  );
}
