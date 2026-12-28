import type { Metadata } from "next";
import CtaBand from "@/components/CtaBand";

const SITE_URL = "https://cindyskraamzorg.nl";
const BUSINESS_ID = `${SITE_URL}/#business`;
const pageUrl = `${SITE_URL}/kraamzorg-oostvoorne`;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Kraamzorg Voorne aan Zee | Persoonlijke kraamzorg van Cindy",
  description:
    "Persoonlijke kraamzorg in Voorne aan Zee. Cindy biedt betrokken begeleiding met meer dan 22 jaar ervaring als kraamverzorgende. Erkend door KCKZ.",
  alternates: {
    canonical: pageUrl,
  },
  openGraph: {
    type: "website",
    locale: "nl_NL",
    url: pageUrl,
    siteName: "Cindy's Kraamzorg",
    title: "Kraamzorg Voorne aan Zee | Persoonlijke kraamzorg van Cindy",
    description:
      "Persoonlijke kraamzorg in Voorne aan Zee, met rust, aandacht en deskundige begeleiding. Meer dan 22 jaar ervaring als kraamverzorgende.",
    images: [
      {
        url: "/images/hero-oostvoorne.jpg",
        alt: "Kraamzorg in Voorne aan Zee — Cindy's Kraamzorg",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Kraamzorg Voorne aan Zee | Persoonlijke kraamzorg van Cindy",
    description:
      "Persoonlijke kraamzorg in Voorne aan Zee. Meer dan 22 jaar ervaring als kraamverzorgende.",
    images: ["/images/hero-oostvoorne.jpg"],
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
  { name: "Oostvoorne", type: "Dorp" },
  { name: "Rockanje", type: "Dorp" },
  { name: "Tinte", type: "Dorp" },
  { name: "Vierpolders", type: "Dorp" },
  { name: "Zwartewaal", type: "Dorp" },
  { name: "Nieuwenhoorn", type: "Dorp" },
  { name: "Nieuw-Helvoet", type: "Dorp" },
  { name: "Oudenhoorn", type: "Dorp" },
];

const punten = [
  "Kraamzorg in Voorne aan Zee, afhankelijk van beschikbaarheid",
  "Mogelijkheden in Oostvoorne, Rockanje, Tinte en omliggende kernen",
  "Meer dan 22 jaar ervaring als kraamverzorgende",
  "Persoonlijke begeleiding voor moeder, baby en gezin",
];

const faqs = [
  {
    q: "In welke kernen van Voorne aan Zee werk je?",
    a: "Ik richt mij op gezinnen in Voorne aan Zee, waaronder Oostvoorne, Rockanje, Tinte, Vierpolders, Zwartewaal, Nieuwenhoorn, Nieuw-Helvoet en Oudenhoorn. Neem gerust contact op om te bespreken of ik tijdens jullie kraamperiode beschikbaar ben. De mogelijkheden hangen af van de planning en de zorgvraag.",
  },
  {
    q: "Kun je kraamzorg bieden na een bevalling in Rotterdam?",
    a: "Na een bevalling in een Rotterdams ziekenhuis kan kraamzorg thuis in Voorne aan Zee mogelijk zijn zodra jullie naar huis mogen. Neem vooraf contact op om jullie situatie, de verwachte periode en de beschikbaarheid te bespreken.",
  },
  {
    q: "Wat als ik in het ziekenhuis in Spijkenisse beval?",
    a: "Ook na een ziekenhuisbevalling in Spijkenisse kunnen we bespreken of kraamzorg thuis in Voorne aan Zee mogelijk is. De start en invulling van de zorg stemmen we af op het ontslagmoment, jullie situatie en de beschikbaarheid.",
  },
  {
    q: "Is er ook aandacht voor mijn partner en oudere kinderen?",
    a: "Zeker. De kraamperiode draait niet alleen om de baby. Ook je partner en eventuele oudere kinderen worden betrokken bij de nieuwe gezinssituatie. Ik geef uitleg, bied praktische ondersteuning en help jullie om samen een fijne start te maken.",
  },
  {
    q: "Wanneer kan ik kraamzorg aanvragen?",
    a: "Het is verstandig om kraamzorg al tijdens de zwangerschap te regelen. Zo is er voldoende tijd om kennis te maken en jullie wensen te bespreken. Na de bevalling nemen jullie zo snel mogelijk contact met mij op om de start van de kraamzorg af te stemmen.",
  },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": `${pageUrl}#webpage`,
      url: pageUrl,
      name: "Kraamzorg in Voorne aan Zee",
      description:
        "Persoonlijke kraamzorg in Voorne aan Zee van Cindy, met deskundige begeleiding en praktische ondersteuning tijdens de kraamtijd.",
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
          name: "Kraamzorg Voorne aan Zee",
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
              Kraamzorg in Voorne aan Zee
            </h1>

            <div className="my-8 flex items-center justify-center gap-4">
              <span className="h-px w-16 bg-terracotta/40" />
              <span className="text-terracotta">✦</span>
              <span className="h-px w-16 bg-terracotta/40" />
            </div>

            <p className="text-lg leading-relaxed text-ink/80 sm:text-xl">
              Persoonlijke kraamzorg in Oostvoorne, Rockanje, Tinte en de
              andere kernen van Voorne aan Zee. Met rust, aandacht en
              deskundige begeleiding tijdens de eerste bijzondere dagen met
              jullie baby.
            </p>
          </div>
        </div>
      </section>

      {/* ============ INTRO ============ */}
      <section className="py-20 sm:py-24">
        <div className="container-site">
          <div className="mx-auto max-w-3xl">
            <p className="eyebrow mb-3">Kraamzorg in Voorne aan Zee</p>

            <h2 className="h-serif text-3xl sm:text-4xl">
              Persoonlijke kraamzorg in jouw kern
            </h2>

            <div className="divider-leaf mb-6 mt-6" aria-hidden="true">
              ✦
            </div>

            <div className="space-y-4 leading-relaxed">
              <p>
                Ben je op zoek naar persoonlijke kraamzorg in de gemeente
                Voorne aan Zee? Dan wil je vooral kunnen vertrouwen op iemand
                die rustig, deskundig en betrokken is. Tijdens de kraamtijd
                ondersteun ik jullie bij de verzorging van jullie baby en help
                ik jullie om samen jullie draai te vinden als gezin.
              </p>

              <p>
                Als zelfstandig kraamverzorgende richt ik mij op gezinnen in
                de verschillende kernen van Voorne aan Zee:{" "}
                <strong>
                  Oostvoorne, Rockanje, Tinte, Vierpolders, Zwartewaal,
                  Nieuwenhoorn, Nieuw-Helvoet en Oudenhoorn
                </strong>
                . Ik neem de tijd om jullie situatie en wensen te leren kennen,
                zodat de begeleiding aansluit bij wat jullie nodig hebben.
                Neem contact op om de mogelijkheden en beschikbaarheid voor
                jullie woonplaats te bespreken.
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
                Voor de bevalling maken we graag kennis. Zo weet je wie je
                mogelijk tijdens de kraamperiode begeleidt en kunnen we
                vooraf bespreken wat jullie belangrijk vinden.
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
                Kernen van Voorne aan Zee
              </h3>
              <p className="mb-5 text-sm leading-relaxed text-ink/70">
                De gemeente Voorne aan Zee is per 1 januari 2023 ontstaan uit
                de fusie van Brielle, Hellevoetsluis en Westvoorne. Hieronder
                staan verschillende kernen in de gemeente. Informeer gerust
                naar de mogelijkheden voor jullie woonplaats.
              </p>
              <div className="flex flex-wrap gap-2">
                {kernen.map((kern) => (
                  <span
                    key={kern.name}
                    className="rounded-full bg-white px-4 py-2 text-xs font-semibold uppercase tracking-wider text-espresso shadow-card"
                  >
                    {kern.name}
                  </span>
                ))}
              </div>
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
              Veelgestelde vragen over kraamzorg in Voorne aan Zee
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
        eyebrow="Woon je in Voorne aan Zee?"
        title="Vraag persoonlijke kraamzorg aan"
        description="Neem telefonisch of via WhatsApp contact op met Cindy en bespreek jullie wensen en de mogelijkheden voor de kraamperiode."
      />
    </>
  );
}
