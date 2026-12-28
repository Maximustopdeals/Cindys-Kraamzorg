import type { Metadata } from "next";
import CtaBand from "@/components/CtaBand";

const SITE_URL = "https://cindyskraamzorg.nl";
const BUSINESS_ID = `${SITE_URL}/#business`;
const pageUrl = `${SITE_URL}/kraamzorg-goeree-overflakkee`;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Kraamzorg Goeree-Overflakkee | Persoonlijke kraamzorg van Cindy",
  description:
    "Persoonlijke kraamzorg op Goeree-Overflakkee van Cindy. Meer dan 22 jaar ervaring als kraamverzorgende, erkend door KCKZ en aandacht voor moeder, baby en gezin.",
  alternates: {
    canonical: pageUrl,
  },
  openGraph: {
    type: "website",
    locale: "nl_NL",
    url: pageUrl,
    siteName: "Cindy's Kraamzorg",
    title: "Kraamzorg Goeree-Overflakkee | Persoonlijke kraamzorg van Cindy",
    description:
      "Persoonlijke kraamzorg op Goeree-Overflakkee van Cindy. Meer dan 22 jaar ervaring als kraamverzorgende, erkend door KCKZ en aandacht voor moeder, baby en gezin.",
    images: [
      {
        url: "/images/cindy-hero.webp",
        alt: "Cindy's Kraamzorg — persoonlijke kraamzorg",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Kraamzorg Goeree-Overflakkee | Persoonlijke kraamzorg van Cindy",
    description:
      "Persoonlijke kraamzorg op Goeree-Overflakkee. Meer dan 22 jaar ervaring als kraamverzorgende.",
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

const kernen = [
  "Middelharnis",
  "Sommelsdijk",
  "Dirksland",
  "Ouddorp",
  "Goedereede",
  "Oude-Tonge",
  "Nieuwe-Tonge",
  "Stellendam",
  "Melissant",
  "Herkingen",
  "Achthuizen",
  "Den Bommel",
  "Stad aan 't Haringvliet",
];

const punten = [
  "Kraamzorg in de regio Goeree-Overflakkee",
  "Aandacht voor gezinnen in de verschillende dorpskernen",
  "Afstemming met de betrokken verloskundige en andere zorgverleners",
  "Erkend door KCKZ",
];

const faqs = [
  {
    q: "In welke kernen van Goeree-Overflakkee werk je?",
    a: "Ik richt mij op gezinnen in de verschillende kernen van Goeree-Overflakkee, waaronder Middelharnis, Sommelsdijk, Dirksland, Ouddorp, Goedereede, Oude-Tonge, Nieuwe-Tonge, Stellendam, Melissant, Herkingen, Achthuizen, Den Bommel en Stad aan 't Haringvliet. Of kraamzorg op jullie adres mogelijk is, hangt af van de planning en beschikbaarheid. Neem gerust contact op om jullie situatie te bespreken.",
  },
  {
    q: "Hoe snel kun je bij mij op Goeree-Overflakkee zijn?",
    a: "De reistijd is afhankelijk van de plaats waar jullie wonen, de verkeerssituatie en de route. Daarom doe ik geen vaste toezegging over een aankomsttijd. Tijdens het contact bespreken we de planning, bereikbaarheid en de mogelijkheden voor de start van de kraamzorg.",
  },
  {
    q: "Begeleid je ook thuisbevallingen op Goeree-Overflakkee?",
    a: "Bij een thuisbevalling is de verloskundige verantwoordelijk voor de medische begeleiding. De inzet van de kraamverzorgende stemmen we vooraf af met jullie en de betrokken zorgverleners. Ook na een bevalling in het Van Weel-Bethesda Ziekenhuis in Dirksland of een ziekenhuis in Rotterdam kunnen we bespreken of kraamzorg thuis mogelijk is.",
  },
  {
    q: "Werk je samen met verloskundigen op het eiland?",
    a: "Goede afstemming met de betrokken verloskundige is belangrijk tijdens de kraamperiode. Bij bijzonderheden over het herstel van moeder of de gezondheid van de baby kan, wanneer dat nodig is, contact worden afgestemd met de verloskundige.",
  },
  {
    q: "Hoe vraag ik kraamzorg aan op Goeree-Overflakkee?",
    a: "Neem telefonisch, via WhatsApp of via het contactformulier op deze website contact op. Het is verstandig om je tijdens de zwangerschap aan te melden, zodat we tijdig jullie wensen, de planning en de mogelijkheden kunnen bespreken.",
  },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": `${pageUrl}#webpage`,
      url: pageUrl,
      name: "Kraamzorg op Goeree-Overflakkee",
      description:
        "Persoonlijke kraamzorg op Goeree-Overflakkee van Cindy, met deskundige begeleiding en praktische ondersteuning tijdens de kraamtijd.",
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
          item: SITE_URL,
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Kraamzorg Goeree-Overflakkee",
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
      {/* Structured data */}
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
              Kraamzorg op Goeree-Overflakkee
            </h1>

            <div className="my-8 flex items-center justify-center gap-4">
              <span className="h-px w-16 bg-terracotta/40" />
              <span className="text-terracotta">✦</span>
              <span className="h-px w-16 bg-terracotta/40" />
            </div>

            <p className="text-lg leading-relaxed text-ink/80 sm:text-xl">
              Persoonlijke kraamzorg op Goeree-Overflakkee, met rust, aandacht
              en deskundige begeleiding voor een fijne start van jullie gezin.
            </p>
          </div>
        </div>
      </section>

      {/* ============ INTRO ============ */}
      <section className="py-20 sm:py-24">
        <div className="container-site">
          <div className="mx-auto max-w-3xl">
            <p className="eyebrow mb-3">Kraamzorg op Goeree-Overflakkee</p>

            <h2 className="h-serif text-3xl sm:text-4xl">
              Persoonlijke kraamzorg voor gezinnen op het eiland
            </h2>

            <div className="divider-leaf mb-6 mt-6" aria-hidden="true">
              ✦
            </div>

            <div className="space-y-4 leading-relaxed">
              <p>
                Ben je op zoek naar persoonlijke kraamzorg op
                Goeree-Overflakkee? Dan wil je vooral kunnen vertrouwen op
                iemand die rustig, deskundig en betrokken is. Tijdens de
                kraamtijd ondersteun ik jullie bij de verzorging van jullie
                baby en help ik jullie om samen jullie draai te vinden als
                gezin.
              </p>

              <p>
                Goeree-Overflakkee is een prachtig eiland met veel
                verschillende dorpen en stadjes. Of je nu woont in{" "}
                <strong>
                  Middelharnis, Sommelsdijk, Dirksland, Ouddorp, Goedereede,
                  Oude-Tonge, Nieuwe-Tonge, Stellendam, Melissant, Herkingen,
                  Achthuizen, Den Bommel
                </strong>{" "}
                of <strong>Stad aan 't Haringvliet</strong>: neem gerust
                contact op om de mogelijkheden voor kraamzorg op jullie adres
                te bespreken. Ik neem de tijd om jullie wensen te leren kennen
                en stem mijn begeleiding af op wat jullie als gezin nodig
                hebben.
              </p>

              <p>
                Of je nu thuis bevalt of na een ziekenhuisbevalling naar huis
                gaat, goede afstemming rondom de kraamperiode is belangrijk.
                Wanneer jullie na een ziekenhuisbevalling naar huis mogen,
                kan kraamzorg thuis mogelijk worden voortgezet. Ook wanneer
                jullie bevallen in het{" "}
                <strong>Van Weel-Bethesda Ziekenhuis</strong> in Dirksland of
                een ziekenhuis in Rotterdam, kunnen we de mogelijkheden voor
                kraamzorg thuis bespreken.
              </p>

              <p>
                Met meer dan 22 jaar ervaring als kraamverzorgende bied ik
                persoonlijke begeleiding en praktische ondersteuning tijdens
                deze bijzondere periode. Voor de bevalling maken we graag
                kennis. Zo weet je wie er bij jullie betrokken is en kunnen
                we vooraf bespreken wat jullie belangrijk vinden tijdens de
                kraamperiode.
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

            {/* Kernen-overzicht */}
            <div className="mt-12 rounded-2xl bg-cream p-6 sm:p-8">
              <h3 className="h-serif mb-4 text-xl">
                Kernen van Goeree-Overflakkee
              </h3>

              <p className="mb-5 text-sm leading-relaxed text-ink/70">
                In de volgende dorpen en kernen kun je contact opnemen om de
                mogelijkheden voor kraamzorg te bespreken:
              </p>

              <div className="flex flex-wrap gap-2">
                {kernen.map((kern) => (
                  <span
                    key={kern}
                    className="rounded-full bg-white px-4 py-2 text-xs font-semibold uppercase tracking-wider text-espresso shadow-card"
                  >
                    {kern}
                  </span>
                ))}
              </div>

              <p className="mt-5 text-sm leading-relaxed text-ink/70">
                Woon je in een kern die er niet bij staat? Neem gerust
                contact op. Samen bespreken we of kraamzorg op jullie adres
                mogelijk is.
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
              Veelgestelde vragen over kraamzorg op Goeree-Overflakkee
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
        eyebrow="Woon je op Goeree-Overflakkee?"
        title="Vraag persoonlijke kraamzorg aan"
        description="Neem telefonisch of via WhatsApp contact op met Cindy en bespreek jullie wensen en de mogelijkheden voor kraamzorg tijdens de kraamperiode."
      />
    </>
  );
}
