import localFont from "next/font/local";
import "./globals.css";
import { site } from "@/data/site";

// Fonts are self-hosted (OFL-licensed files in app/fonts) and served through
// next/font, so they are preloaded, subset to Latin and never block render.
const inter = localFont({
  src: "./fonts/inter-latin-var.woff2",
  variable: "--font-sans",
  weight: "100 900",
  display: "swap",
});

const serif = localFont({
  // Only the italic is used (for editorial emphasis), so only it is loaded.
  src: [{ path: "./fonts/instrument-serif-italic.woff2", weight: "400", style: "italic" }],
  variable: "--font-serif",
  display: "swap",
});

const title = `${site.name} — Data Scientist · ML & LLM Applications`;

export const metadata = {
  metadataBase: new URL(site.url),
  title,
  description: site.description,
  alternates: { canonical: "/" },
  icons: {
    icon: "/icon.png",
    shortcut: "/icon.png",
    apple: "/icon.png",
  },
  openGraph: {
    title,
    description: site.description,
    url: "/",
    siteName: site.name,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description: site.description,
  },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#F6F5F1" },
    { media: "(prefers-color-scheme: dark)", color: "#0C0C0D" },
  ],
};

// Runs before first paint: applies the saved theme (or the system preference
// when nothing is saved) so there is no light/dark flash, and adds a `js`
// class so scroll-reveal styles only apply when JavaScript is running.
const bootstrap = `(function(){var d=document.documentElement;d.classList.add('js');try{var s=localStorage.getItem('theme');d.dataset.theme=s==='dark'||s==='light'?s:(matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light');}catch(e){d.dataset.theme='light';}})();`;

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  jobTitle: site.role,
  url: site.url,
  email: `mailto:${site.email}`,
  sameAs: [site.socials.github, site.socials.linkedin],
  knowsAbout: site.disciplines,
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${serif.variable}`}
      data-theme="light"
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: bootstrap }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
