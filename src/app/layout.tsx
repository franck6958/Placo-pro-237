import type { Metadata, Viewport } from "next";
import { Montserrat } from "next/font/google";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { WhatsAppFloat } from "@/components/whatsapp-float";
import { ScrollProgress, SmoothScroll } from "@/components/motion-fx";
import { SEO, SITE } from "@/lib/site";
import { JsonLd, businessJsonLd, websiteJsonLd } from "@/lib/seo";
import "./globals.css";

// Montserrat — police de la charte : ExtraBold 800 (titres, interlettrage serré), SemiBold 600 (signatures, capitales espacées).
const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-montserrat",
  display: "swap",
  weight: ["400", "500", "600", "700", "800"],
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: "Faux plafond & plâtrerie à Douala et Yaoundé | PLACO PRO 237",
    template: "%s | PLACO PRO 237",
  },
  description: SITE.description,
  applicationName: SITE.name,
  keywords: [...SEO.keywords],
  authors: [{ name: SITE.name, url: SITE.url }],
  creator: SITE.name,
  publisher: SITE.name,
  category: "Travaux de plâtrerie et décoration intérieure",
  formatDetection: { telephone: true, email: true, address: false },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
  },
  openGraph: {
    type: "website",
    locale: "fr_FR",
    siteName: SITE.name,
    url: SITE.url,
    title: "Faux plafond & plâtrerie à Douala et Yaoundé | PLACO PRO 237",
    description: SITE.description,
    images: [{ url: SEO.ogImage, width: 1200, height: 630, alt: "PLACO PRO 237 — faux plafonds et décoration intérieure" }],
  },
  twitter: { card: "summary_large_image", images: [SEO.ogImage] },
  verification: {
    ...(SEO.googleVerification ? { google: SEO.googleVerification } : {}),
    ...(SEO.bingVerification ? { other: { "msvalidate.01": SEO.bingVerification } } : {}),
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#F7F6F4" },
    { media: "(prefers-color-scheme: dark)", color: "#14284B" },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" className={montserrat.variable} suppressHydrationWarning>
      {/* Les extensions du navigateur (LanguageTool, etc.) ajoutent des attributs sur <html>/<body> */}
      <body suppressHydrationWarning>
        <a
          href="#contenu"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:rounded-full focus:bg-ink focus:px-5 focus:py-3 focus:font-semibold focus:text-gold-light"
        >
          Aller au contenu
        </a>
        <SmoothScroll />
        <ScrollProgress />
        <Header />
        <main id="contenu">{children}</main>
        <Footer />
        <WhatsAppFloat />
        <JsonLd data={[businessJsonLd(), websiteJsonLd()]} />
      </body>
    </html>
  );
}
