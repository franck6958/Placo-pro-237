import type { Metadata } from "next";
import { SEO, SITE } from "./site";
import { SERVICES } from "./data";

/** Métadonnées complètes d'une page : titre, description, URL canonique, aperçu de partage. */
export function pageMeta({
  title,
  description,
  path,
  image,
  absoluteTitle = false,
}: {
  title: string;
  description: string;
  /** chemin de la page, ex. "/faq" ("" pour l'accueil) */
  path: string;
  image?: string;
  /** true : le titre n'est pas suivi de « | PLACO PRO 237 » */
  absoluteTitle?: boolean;
}): Metadata {
  const url = `${SITE.url}${path}`;
  const img = image ?? SEO.ogImage;
  const fullTitle = absoluteTitle ? title : `${title} | ${SITE.name}`;
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      locale: "fr_FR",
      siteName: SITE.name,
      url,
      title: fullTitle,
      description,
      images: [image ? { url: img, alt: fullTitle } : { url: img, width: 1200, height: 630, alt: fullTitle }],
    },
    twitter: { card: "summary_large_image", title: fullTitle, description, images: [img] },
  };
}

/** Entreprise locale (fiche Google : nom, téléphone, zones, horaires, services). */
export function businessJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "HomeAndConstructionBusiness",
    "@id": `${SITE.url}/#entreprise`,
    name: SITE.name,
    alternateName: ["Placo Pro 237", "Placo Pro Cameroun"],
    description: SITE.description,
    url: SITE.url,
    logo: `${SITE.url}/logo-placo-pro-237.png`,
    image: `${SITE.url}${SEO.ogImage}`,
    email: SITE.email,
    telephone: SITE.phones.map((p) => p.href.replace("tel:", "")),
    address: { "@type": "PostalAddress", addressCountry: "CM" },
    areaServed: SITE.cities.map((c) => ({ "@type": "City", name: c, containedInPlace: { "@type": "Country", name: "Cameroun" } })),
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
        opens: "08:00",
        closes: "18:00",
      },
    ],
    knowsLanguage: "fr",
    ...(SEO.sameAs.length ? { sameAs: SEO.sameAs } : {}),
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Travaux de plâtrerie et décoration intérieure",
      itemListElement: SERVICES.map((s) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: s.title, url: `${SITE.url}/services/${s.slug}` },
      })),
    },
  };
}

/** Site web (nom affiché dans les résultats Google). */
export function websiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE.url}/#site`,
    name: SITE.name,
    alternateName: "Placo Pro 237",
    url: SITE.url,
    inLanguage: "fr",
    publisher: { "@id": `${SITE.url}/#entreprise` },
  };
}

/** Fil d'Ariane (affiché sous le titre dans Google). */
export function breadcrumbJsonLd(crumbs: { label: string; href?: string }[], currentPath?: string) {
  const items = [{ label: "Accueil", href: "/" }, ...crumbs];
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((c, i) => {
      const href = c.href ?? (i === items.length - 1 ? currentPath : undefined);
      return {
        "@type": "ListItem",
        position: i + 1,
        name: c.label,
        ...(href ? { item: `${SITE.url}${href === "/" ? "" : href}` } : {}),
      };
    }),
  };
}

/** Prestation (pages services). */
export function serviceJsonLd(s: { title: string; short: string; slug: string; image?: string }) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: s.title,
    serviceType: s.title,
    description: s.short,
    url: `${SITE.url}/services/${s.slug}`,
    ...(s.image ? { image: `${SITE.url}${s.image}` } : {}),
    provider: { "@id": `${SITE.url}/#entreprise` },
    areaServed: SITE.cities.map((c) => ({ "@type": "City", name: c })),
  };
}

/** Balise <script> JSON-LD. */
export function JsonLd({ data }: { data: object | object[] }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}
