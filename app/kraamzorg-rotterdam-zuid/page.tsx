import type { Metadata } from "next";
import CtaBand from "@/components/CtaBand";

const SITE_URL = "https://cindyskraamzorg.nl";
const BUSINESS_ID = `${SITE_URL}/#business`;
const pageUrl = `${SITE_URL}/kraamzorg-rotterdam-zuid`;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Kraamzorg Rotterdam-Zuid | Persoonlijke kraamzorg van Cindy",
  description:
    "Persoonlijke kraamzorg in Rotterdam-Zuid van Cindy. Meer dan 22 jaar ervaring als kraamverzorgende, erkend door KCKZ en aandacht voor moeder, baby en gezin.",
  alternates: {
    canonical: pageUrl,
  },
  openGraph: {
    type: "website",
    locale: "nl_NL",
    url: pageUrl,
    siteName: "Cindy's Kraamzorg",
    title: "Kraamzorg Rotterdam-Zuid | Persoonlijke kraamzorg van Cindy",
    description:
      "Persoonlijke kraamzorg in Rotterdam-Zuid van Cindy. Meer dan 22 jaar ervaring als kraamverzorgende, erkend door KCKZ en aandacht voor moeder, baby en gezin.",
    images: [
      {
        url: "/images/cindy-hero.webp",
        width: 1200,
        height: 630,
        alt: "Cindy's Kraamzorg — persoonlijke kraamzorg",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Kraamzorg Rotterdam-Zuid | Persoonlijke kraamzorg van Cindy",
    description:
      "Persoonlijke kraamzorg in Rotterdam-Zuid. Meer dan 22 jaar ervaring als kraamverzorgende.",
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

const wijken = [
  "Feijenoord",
  "IJsselmonde",
  "Charlois",
  "Hoogvliet",
  "Pernis",
  "Hillesluis",
  "Katendrecht",
  "Bloemhof",
  "Vreewijk",
  "Lombardijen",
  "Beverwaard",
  "Oud-Charlois",
  "Zuidwijk",
  "Carnisselande (Barendrecht)",
];

const punten = [
  "Persoonlijke kraamzorg in Rotterdam-Zuid en omgeving",
  "Aandacht voor gezinnen in verschillende wijken en buurten",
  "Afstemming met jullie verloskundige waar dat nodig is",
  "Ook kraamzorg na een ziekenhuisbevalling",
];

const faqs = [
  {
    q: "In welke wijken van Rotterdam-Zuid werk je?",
    a: "Ik richt mij op gezinnen in verschillende wijken van Rotterdam-Zuid, waaronder Charlois, Feijenoord, IJsselmonde, Hoogvliet, Pernis, Katendrecht, Vreewijk, Lombardijen, Beverwaard en Hillesluis. Ook in omliggende plaatsen zoals Barendrecht en Rhoon/Poortugaal kun je informeren naar de mogelijkheden. Neem gerust contact op om te bespreken of ik in jullie woonplaats beschikbaar ben.",
  },
  {
    q: "Hoe snel kun je bij mij in Rotterdam-Zuid zijn?",
    a: "Dat hangt af van jullie exacte woonplaats, het moment en mijn planning. Daarom bespreken we vooraf de praktische afspraken rondom de kraamzorg. Neem bij een bevalling zo snel mogelijk telefonisch contact met mij op, zodat we kunnen afstemmen wanneer de zorg thuis kan starten.",
  },
  {
    q: "Begeleid je ook thuisbevallingen in Rotterdam-Zuid?",
    a: "Ook bij een geplande thuisbevalling kunnen we vooraf bespreken hoe de kraamzorg wordt afgestemd met jullie verloskundige. De verloskundige begeleidt de bevalling; de kraamzorg sluit aan volgens de gemaakte afspraken en de situatie op dat moment.",
  },
  {
    q: "Is kraamzorg na een ziekenhuisbevalling ook mogelijk?",
    a: "Ja, ook na een ziekenhuisbevalling kan de kraamzorg thuis worden voortgezet. Dat geldt bijvoorbeeld wanneer jullie na een bevalling in het Maasstad Ziekenhuis, het Ikazia Ziekenhuis of het Erasmus MC naar huis mogen. Neem vooraf contact op om jullie wensen en de mogelijkheden te bespreken.",
  },
  {
    q: "Hoe vraag ik kraamzorg aan in Rotterdam-Zuid?",
    a: "Je kunt contact opnemen via het aanmeldformulier op deze website, telefonisch via 06 - 10 89 05 34 of per WhatsApp. Het is verstandig om je tijdens de zwangerschap tijdig aan te melden. Dan kunnen we jullie wensen bespreken en kijken naar de mogelijkheden en beschikbaarheid.",
  },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": `${pageUrl}#webpage`,
      url: pageUrl,
      name: "Kraamzorg in Rotterdam-Zuid",
      description:
        "Persoonlijke kraamzorg in Rotterdam-Zuid van Cindy, met deskundige begeleiding en praktische ondersteuning tijdens de kraamtijd.",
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
          name: "Kraamzorg Rotterdam-Zuid",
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
              Kraamzorg in Rotterdam-Zuid
            </h1>

            <div className="my-8 flex items-center justify-center gap-4">
              <span className="h-px w-16 bg-terracotta/40" />
              <span className="text-terracotta">✦</span>
              <span className="h-px w-16 bg-terracotta/40" />
            </div>

            <p className="text-lg leading-relaxed text-ink/80 sm:text-xl">
              Persoonlijke kraamzorg in Rotterdam-Zuid, met rust, aandacht en
              deskundige begeleiding voor een fijne start van jullie gezin.
            </p>
          </div>
        </div>
      </section>

      {/* ============ INTRO ============ */}
      <section className="py-20 sm:py-24">
        <div className="container-site">
          <div className="mx-auto max-w-3xl">
            <p className="eyebrow mb-3">Kraamzorg in Rotterdam-Zuid</p>

            <h2 className="h-serif text-3xl sm:text-4xl">
              Persoonlijke kraamzorg voor gezinnen in Rotterdam-Zuid
            </h2>

            <div className="divider-leaf mb-6 mt-6" aria-hidden="true">
              ✦
            </div>

            <div className="space-y-4 leading-relaxed">
              <p>
                Ben je op zoek naar persoonlijke kraamzorg in Rotterdam-Zuid?
                Dan wil je vooral kunnen vertrouwen op iemand die rustig,
                deskundig en betrokken is. Tijdens de kraamtijd ondersteun ik
                jullie bij de verzorging van jullie baby en help ik jullie om
                samen jullie draai te vinden als gezin.
              </p>

              <p>
                Rotterdam-Zuid is een groot gebied met veel verschillende
                wijken en buurten. Of je nu woont in{" "}
                <strong>
                  Charlois, Feijenoord, IJsselmonde, Hoogvliet, Pernis,
                  Katendrecht, Vreewijk, Lombardijen of Beverwaard
                </strong>{" "}
                of een andere wijk aan de zuidkant van de Maas: neem gerust
                contact op om de mogelijkheden voor kraamzorg bij jullie thuis
                te bespreken. Ik neem de tijd om jullie wensen te leren kennen
                en stem mijn begeleiding af op wat jullie als gezin nodig
                hebben.
              </p>

              <p>
                Of je nu thuis bevalt of na een ziekenhuisbevalling naar huis
                gaat, de kraamperiode thuis vraagt om persoonlijke aandacht en
                goede begeleiding. Ook na een bevalling in een Rotterdams
                ziekenhuis, zoals het{" "}
                <strong>Maasstad Ziekenhuis</strong>,{" "}
                <strong>Ikazia Ziekenhuis</strong> of het{" "}
                <strong>Erasmus MC</strong>, kan de kraamzorg thuis worden
                voortgezet wanneer jullie naar huis mogen. De praktische
                afspraken stemmen we vooraf met elkaar af.
              </p>

              <p>
                Voor de bevalling maken we graag kennis. Zo weet je wie er
                straks bij jullie thuis komt en kunnen we vooraf bespreken wat
                jullie belangrijk vinden tijdens de kraamperiode.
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

            {/* Wijken-overzicht */}
            <div className="mt-12 rounded-2xl bg-cream p-6 sm:p-8">
              <h3 className="h-serif mb-4 text-xl">
                Wijken in Rotterdam-Zuid waar ik kom
              </h3>

              <p className="mb-5 text-sm leading-relaxed text-ink/70">
                In verschillende wijken aan de zuidkant van Rotterdam kun je
                informeren naar de mogelijkheden voor persoonlijke kraamzorg:
              </p>

              <div className="flex flex-wrap gap-2">
                {wijken.map((wijk) => (
                  <span
                    key={wijk}
                    className="rounded-full bg-white px-4 py-2 text-xs font-semibold uppercase tracking-wider text-espresso shadow-card"
                  >
                    {wijk}
                  </span>
                ))}
              </div>

              <p className="mt-5 text-sm leading-relaxed text-ink/70">
                Woon je in een wijk die er niet bij staat, maar wel in
                Rotterdam-Zuid of omgeving? Neem gerust contact op om te
                bespreken of kraamzorg op jullie adres mogelijk is.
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
              Veelgestelde vragen over kraamzorg in Rotterdam-Zuid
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
        eyebrow="Woon je in Rotterdam-Zuid?"
        title="Vraag persoonlijke kraamzorg aan"
        description="Neem telefonisch of via WhatsApp contact op met Cindy en bespreek jullie wensen voor de kraamperiode."
      />
    </>
  );
}
