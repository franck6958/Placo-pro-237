import Link from "next/link";
import { ArrowRight, Check, MapPin, PhoneCall, UI } from "@/components/icons";
import { PageHero } from "@/components/page-hero";
import { Reveal } from "@/components/reveal";
import { ServiceIcon } from "@/components/service-icon";
import { ProjectCard } from "@/components/project-card";
import { FaqAccordion } from "@/components/faq-accordion";
import { CtaBanner } from "@/components/cta-banner";
import { WhatsAppIcon } from "@/components/whatsapp-float";
import { ButtonLink, SectionHead } from "@/components/ui";
import { PROJECTS, SERVICES, STRENGTHS } from "@/lib/data";
import { SITE, waLink } from "@/lib/site";
import { JsonLd } from "@/lib/seo";
import type { City } from "@/lib/cities";

/** Page locale « Faux plafond à Douala / Yaoundé ». */
export function CityLanding({ city }: { city: City }) {
  const projects = PROJECTS.filter((p) => p.city === city.name).slice(0, 3);
  const other = city.name === "Douala" ? { name: "Yaoundé", href: "/faux-plafond-yaounde" } : { name: "Douala", href: "/faux-plafond-douala" };
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: city.faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
  const localJsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: `Faux plafond et plâtrerie à ${city.name}`,
    serviceType: "Pose de faux plafond",
    url: `${SITE.url}/${city.slug}`,
    provider: { "@id": `${SITE.url}/#entreprise` },
    areaServed: { "@type": "City", name: city.name, containedInPlace: { "@type": "Country", name: "Cameroun" } },
  };

  return (
    <>
      <PageHero
        eyebrow={`Plâtrier à ${city.name}`}
        title={
          <>
            Faux plafond & plâtrerie <em className="italic">à {city.name}</em>
          </>
        }
        text={city.intro}
        crumbs={[{ label: `Faux plafond ${city.name}` }]}
      >
        <div className="mt-9 flex flex-wrap gap-3">
          <ButtonLink href={`/contact?ville=${encodeURIComponent(city.name)}#devis`} arrow size="lg">
            Devis gratuit à {city.name}
          </ButtonLink>
          <ButtonLink href={waLink(`Bonjour PLACO PRO 237, je souhaite un devis pour un faux plafond à ${city.name}.`)} target="_blank" rel="noopener noreferrer" variant="ghost" size="lg">
            <WhatsAppIcon /> WhatsApp
          </ButtonLink>
          <ButtonLink href={SITE.phoneHref} variant="ghost" size="lg">
            <PhoneCall weight="duotone" aria-hidden className="size-5" /> {SITE.phoneDisplay}
          </ButtonLink>
        </div>
      </PageHero>

      {/* Prestations */}
      <section className="pb-20 md:pb-28">
        <div className="container-x">
          <SectionHead
            eyebrow={`Nos prestations à ${city.name}`}
            title={<>Du faux plafond à la décoration, tout est fait sur place</>}
            text={city.climate}
          />
          <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((s) => (
              <li key={s.slug}>
                <Link
                  href={`/services/${s.slug}`}
                  className="group flex h-full flex-col rounded-[24px] border border-line bg-white p-6 transition-colors duration-300 hover:border-ink/25"
                >
                  <span className="grid size-12 place-items-center rounded-2xl bg-plaster text-accent ring-1 ring-line [&_svg]:size-6">
                    <ServiceIcon slug={s.slug} />
                  </span>
                  <h2 className="mt-5 text-xl text-ink">
                    {s.title} à {city.name}
                  </h2>
                  <p className="mt-2 flex-1 text-[0.95rem] text-ink-soft">{s.short}</p>
                  <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-accent">
                    En savoir plus <ArrowRight {...UI} className="size-4 transition-transform group-hover:translate-x-0.5" />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Réalisations locales */}
      {projects.length > 0 && (
        <section className="bg-plaster-2 py-20 md:py-28">
          <div className="container-x">
            <SectionHead
              eyebrow="Réalisations"
              title={<>Nos chantiers à {city.name}</>}
              text={`Quelques plafonds et aménagements réalisés par notre équipe à ${city.name}.`}
            />
            <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {projects.map((p, i) => (
                <ProjectCard key={p.slug} project={p} index={i + 1} />
              ))}
            </div>
            <div className="mt-10">
              <ButtonLink href="/realisations" variant="navy" arrow>
                Voir toutes nos réalisations
              </ButtonLink>
            </div>
          </div>
        </section>
      )}

      {/* Quartiers + engagements */}
      <section className="py-20 md:py-28">
        <div className="container-x grid gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <h2 className="text-[clamp(1.75rem,3.2vw,2.5rem)] text-ink">Nous intervenons partout à {city.name}</h2>
            <p className="mt-4 text-ink-soft">
              Visite, prise de mesures et devis gratuits à domicile ou sur votre lieu de travail, dans tous les quartiers, notamment :
            </p>
            <ul className="mt-6 flex flex-wrap gap-2">
              {city.districts.map((d) => (
                <li key={d} className="inline-flex items-center gap-1.5 rounded-full border border-line bg-white px-3.5 py-1.5 text-sm text-ink">
                  <MapPin weight="duotone" aria-hidden className="size-4 text-accent" /> {d}
                </li>
              ))}
            </ul>
            <p className="mt-6 text-sm text-ink-soft">
              Également présents à{" "}
              <Link href={other.href} className="font-semibold text-accent underline-offset-4 hover:underline">
                {other.name}
              </Link>
              .
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="text-[clamp(1.75rem,3.2vw,2.5rem)] text-ink">Nos engagements</h2>
            <ul className="mt-6 space-y-3">
              {STRENGTHS.map((s) => (
                <li key={s} className="flex items-center gap-3 text-ink">
                  <span className="grid size-7 place-items-center rounded-full bg-ink text-gold-light">
                    <Check weight="bold" aria-hidden className="size-4" />
                  </span>
                  {s}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* FAQ locale */}
      <section className="pb-8">
        <div className="container-x max-w-4xl">
          <h2 className="text-[clamp(1.75rem,3.2vw,2.5rem)] text-ink">Faux plafond à {city.name} : vos questions</h2>
          <div className="mt-8">
            <FaqAccordion items={city.faqs} />
          </div>
        </div>
      </section>

      <CtaBanner title={`Votre faux plafond à ${city.name} commence ici.`} />
      <JsonLd data={[faqJsonLd, localJsonLd]} />
    </>
  );
}
