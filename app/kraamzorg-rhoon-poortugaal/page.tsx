import type { Metadata } from "next";
import CtaBand from "@/components/CtaBand";

const SITE_URL = "https://cindyskraamzorg.nl";
const BUSINESS_ID = `${SITE_URL}/#business`;
const pageUrl = `${SITE_URL}/kraamzorg-rhoon-poortugaal`;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Kraamzorg Rhoon & Poortugaal | Persoonlijke kraamzorg van Cindy",
  description:
    "Persoonlijke kraamzorg in Rhoon en Poortugaal. Cindy biedt betrokken begeleiding met meer dan 22 jaar ervaring als kraamverzorgende. Erkend door KCKZ.",
  alternates: {
    canonical: pageUrl,
  },
  openGraph: {
    type: "website",
    locale: "nl_NL",
    url: pageUrl,
    siteName: "Cindy's Kraamzorg",
    title: "Kraamzorg Rhoon & Poortugaal | Persoonlijke kraamzorg van Cindy",
    description:
      "Persoonlijke kraamzorg in Rhoon en Poortugaal, met rust, aandacht en deskundige begeleiding. Meer dan 22 jaar ervaring als kraamverzorgende.",
    images: [
      {
        url: "/images/cindy-hero.webp",
        alt: "Cindy's Kraamzorg — persoonlijke kraamzorg",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Kraamzorg Rhoon & Poortugaal | Persoonlijke kraamzorg van Cindy",
    description:
      "Persoonlijke kraamzorg in Rhoon en Poortugaal. Meer dan 22 jaar ervaring als kraamverzorgende.",
    images: ["/images/cindy-hero.webp"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

const punten = [
  "Persoonlijke kraamzorg in Rhoon, Poortugaal en omgeving, afhankelijk van beschikbaarheid",
  "Meer dan 22 jaar ervaring als kraamverzorgende",
  "Afstemming van de kraamzorg op jullie wensen en de situatie",
  "Erkend door KCKZ",
];

const faqs = [
  {
    q: "In welke wijken van Rhoon en Poortugaal werk je?",
    a: "Ik richt mij op gezinnen in Rhoon, Poortugaal en de omgeving van Albrandswaard. Of je nu in het centrum van Rhoon woont, in een nieuwbouwwijk of in Poortugaal-Noord: neem gerust contact op om te bespreken of ik in jullie kraamperiode beschikbaar ben. De mogelijkheden hangen af van de planning en de zorgvraag.",
  },
  {
    q: "Hoe snel ben je bij mij in Rhoon of Poortugaal?",
    a: "De reistijd vanuit mijn vertrekpunt is afhankelijk van de exacte locatie, de verkeerssituatie en het moment waarop de kraamzorg nodig is. Daarom doe ik geen vaste toezegging over een aankomsttijd. We bespreken vooraf de praktische afspraken en stemmen de zorg af op jullie situatie.",
  },
  {
    q: "Begeleid je ook thuisbevallingen in Rhoon en Poortugaal?",
    a: "Bij een thuisbevalling wordt de medische begeleiding verzorgd door de verloskundige. De inzet van de kraamzorg stemmen we vooraf met elkaar af, zodat duidelijk is welke ondersteuning tijdens en na de bevalling geregeld is. Na een ziekenhuisbevalling kunnen we bespreken of kraamzorg thuis mogelijk is zodra jullie naar huis mogen.",
  },
  {
    q: "Werk je samen met verloskundigen uit de regio?",
    a: "Goede afstemming met jullie verloskundige is belangrijk voor een prettige kraamperiode. Waar nodig stem ik de praktische zorg en eventuele aandachtspunten af met de betrokken zorgverlener, met jullie als ouders als centraal aanspreekpunt.",
  },
  {
    q: "Hoe vraag ik kraamzorg aan in Rhoon of Poortugaal?",
    a: "Je kunt contact opnemen via het aanmeldformulier op deze website, telefonisch via 06 - 10 89 05 34 of per WhatsApp. Het is verstandig om je tijdig aan te melden. Dan kunnen we jullie wensen, de verwachte periode en de beschikbaarheid bespreken. Een aanmelding is geen automatische garantie op een beschikbare plek.",
  },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": `${pageUrl}#webpage`,
      url: pageUrl,
      name: "Kraamzorg in Rhoon & Poortugaal",
      description:
        "Persoonlijke kraamzorg in Rhoon en Poortugaal van Cindy, met deskundige begeleiding en praktische ondersteuning tijdens de kraamtijd.",
      inLanguage: "nl-NL",
      about: {
        "@id": BUSINESS_ID,
      },
      breadcrumb: {
        "@id": `${pageUrl}#breadcrumb`,
      },
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${pageUrl}#breadcrumb`,
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: `${SITE_URL}/`,
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Kraamzorg Rhoon & Poortugaal",
          item: pageUrl,
        },
      ],
    },
    {
      "@type": "FAQPage",
      "@id": `${pageUrl}#faq`,
      mainEntity: faqs.map((faq) => ({
        "@type": "Question",
        name: faq.q,
        acceptedAnswer: {
          "@type": "Answer",
          text: faq.a,
        },
      })),
    },
  ],
};

const jsonLdString = JSON.stringify(jsonLd).replace(/</g, "\\u003c");

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLdString,
        }}
      />

      {/* ============ HERO — high-end ============ */}
      <section className="relative overflow-hidden bg-cream pt-32 pb-20 sm:pt-40 sm:pb-24">
        <div
          className="pointer-events-none absolute -right-32 top-1/2 h-[500px] w-[500px] -translate-y-1/2 rounded-full bg-blush/30 blur-3xl"
          aria-hidden="true"
        />

        <div className="container-site relative">
          <div className="mx-auto max-w-3xl text-center">
            <p className="eyebrow mb-6">Werkgebied</p>

            <h1 className="h-serif text-4xl leading-[1.1] sm:text-5xl lg:text-6xl">
              Kraamzorg in Rhoon &amp; Poortugaal
            </h1>

            <div className="my-8 flex items-center justify-center gap-4">
              <span className="h-px w-16 bg-terracotta/40" />
              <span className="text-terracotta">✦</span>
              <span className="h-px w-16 bg-terracotta/40" />
            </div>

            <p className="text-lg leading-relaxed text-ink/80 sm:text-xl">
              Persoonlijke kraamzorg in Rhoon en Poortugaal, met rust, aandacht
              en deskundige begeleiding voor een fijne start van jullie gezin.
            </p>
          </div>
        </div>
      </section>

      {/* ============ INTRO ============ */}
      <section className="py-20 sm:py-24">
        <div className="container-site">
          <div className="mx-auto max-w-3xl">
            <p className="eyebrow mb-3">Kraamzorg in Rhoon &amp; Poortugaal</p>

            <h2 className="h-serif text-3xl sm:text-4xl">
              Persoonlijke kraamzorg in de gemeente Albrandswaard
            </h2>

            <div className="divider-leaf mb-6 mt-6" aria-hidden="true">
              ✦
            </div>

            <div className="space-y-4 leading-relaxed">
              <p>
                Ben je op zoek naar persoonlijke kraamzorg in Rhoon of
                Poortugaal? Dan wil je vooral kunnen vertrouwen op iemand die
                rustig, deskundig en betrokken is. Tijdens de kraamtijd
                ondersteun ik jullie bij de verzorging van jullie baby en help
                ik jullie om samen jullie draai te vinden als gezin.
              </p>

              <p>
                Rhoon en Poortugaal vormen samen de gemeente
                <strong> Albrandswaard</strong>, net onder Rotterdam. Een fijne
                plek om een gezin te starten: rustig wonen, groen in de buurt,
                en toch dichtbij de voorzieningen en ziekenhuizen van de stad.
                Ik richt mij op gezinnen in beide kernen. Of je nu in het oude
                dorp van Rhoon woont, in een nieuwbouwwijk of in
                Poortugaal-Noord: neem gerust contact op om de mogelijkheden
                voor jullie kraamperiode te bespreken.
              </p>

              <p>
                Met meer dan 22 jaar ervaring als kraamverzorgende bied ik
                persoonlijke ondersteuning en praktische begeleiding. Of je
                nu thuis bevalt of na een ziekenhuisbevalling naar huis gaat,
                we bespreken vooraf hoe de kraamzorg op jullie situatie kan
                aansluiten. Zo werken we samen aan een fijne en vertrouwde
                start voor ouders en kind.
              </p>

              <p>
                Voor de bevalling maken we graag kennis. Zo weet je wie er
                mogelijk bij jullie thuis komt en kunnen we vooraf bespreken
                wat jullie belangrijk vinden tijdens de kraamperiode.
              </p>
            </div>

            <ul className="mt-8 space-y-4">
              {punten.map((punt) => (
                <li key={punt} className="flex items-start gap-3">
                  <span
                    className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-terracotta/15 text-sm text-terracotta"
                    aria-hidden="true"
                  >
                    ✦
                  </span>

                  <span className="text-ink/80">{punt}</span>
                </li>
              ))}
            </ul>

            {/* Buurgemeenten-overzicht */}
            <div className="mt-12 rounded-2xl bg-cream p-6 sm:p-8">
              <h3 className="h-serif mb-4 text-xl">
                Ook in de buurt van Rhoon en Poortugaal
              </h3>
              <p className="mb-5 text-sm leading-relaxed text-ink/70">
                Naast Rhoon en Poortugaal kun je ook informeren naar
                kraamzorg in de bredere regio rond Rotterdam-Zuid. Denk aan:
              </p>
              <div className="flex flex-wrap gap-2">
                {[
                  "Barendrecht",
                  "Rotterdam-Zuid",
                  "Hoogvliet",
                  "Spijkenisse",
                  "Hellevoetsluis",
                  "Brielle",
                ].map((plaats) => (
                  <span
                    key={plaats}
                    className="rounded-full bg-white px-4 py-2 text-xs font-semibold uppercase tracking-wider text-espresso shadow-card"
                  >
                    {plaats}
                  </span>
                ))}
              </div>
              <p className="mt-5 text-sm leading-relaxed text-ink/70">
                Woon je in een van deze plaatsen of ergens anders in de regio?
                Neem gerust contact op om te bespreken of kraamzorg op jullie
                locatie mogelijk is. De mogelijkheden zijn afhankelijk van
                de beschikbaarheid.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ============ FAQ ============ */}
      <section className="bg-cream py-20 sm:py-24">
        <div className="container-site max-w-3xl">
          <div className="text-center">
            <p className="eyebrow mb-3">Goed om te weten</p>

            <h2 className="h-serif text-3xl sm:text-4xl">
              Veelgestelde vragen over kraamzorg in Rhoon &amp; Poortugaal
            </h2>
          </div>

          <div className="mt-10 space-y-4">
            {faqs.map((faq) => (
              <details
                key={faq.q}
                className="group rounded-2xl bg-white p-6 shadow-card open:shadow-soft"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 [&::-webkit-details-marker]:hidden">
                  <h3 className="font-serif text-lg text-espresso">
                    {faq.q}
                  </h3>

                  <span
                    className="text-terracotta transition-transform duration-300 group-open:rotate-45"
                    aria-hidden="true"
                  >
                    +
                  </span>
                </summary>

                <p className="mt-4 leading-relaxed text-ink/70">{faq.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        eyebrow="Woon je in Rhoon of Poortugaal?"
        title="Vraag persoonlijke kraamzorg aan"
        description="Neem telefonisch of via WhatsApp contact op met Cindy en bespreek jullie wensen en de mogelijkheden voor de kraamperiode."
      />
    </>
  );
}
