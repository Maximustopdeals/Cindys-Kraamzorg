import type { Metadata } from "next";
import CtaBand from "@/components/CtaBand";

const SITE_URL = "https://cindyskraamzorg.nl";
const BUSINESS_ID = `${SITE_URL}/#business`;
const pageUrl = `${SITE_URL}/kraamzorg-barendrecht`;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Kraamzorg Barendrecht | Persoonlijke kraamzorg van Cindy",
  description:
    "Persoonlijke kraamzorg in Barendrecht van Cindy. Meer dan 22 jaar ervaring als kraamverzorgende, erkend door KCKZ en aandacht voor moeder, baby en gezin.",
  alternates: {
    canonical: pageUrl,
  },
  openGraph: {
    type: "website",
    locale: "nl_NL",
    url: pageUrl,
    siteName: "Cindy's Kraamzorg",
    title: "Kraamzorg Barendrecht | Persoonlijke kraamzorg van Cindy",
    description:
      "Persoonlijke kraamzorg in Barendrecht van Cindy. Meer dan 22 jaar ervaring als kraamverzorgende, erkend door KCKZ en aandacht voor moeder, baby en gezin.",
    images: [
      {
        url: "/images/cindy-hero.webp",
        alt: "Cindy's Kraamzorg — persoonlijke kraamzorg",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Kraamzorg Barendrecht | Persoonlijke kraamzorg van Cindy",
    description:
      "Persoonlijke kraamzorg in Barendrecht. Meer dan 22 jaar ervaring als kraamverzorgende.",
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
  "Kraamzorg in Barendrecht en omgeving, afhankelijk van beschikbaarheid",
  "Persoonlijke afstemming van de zorg op jullie gezin",
  "Ook mogelijkheden na een ziekenhuisbevalling",
  "Erkend door KCKZ",
];

const faqs = [
  {
    q: "In welke wijken van Barendrecht werk je?",
    a: "Ik richt mij op Barendrecht en de verschillende wijken, waaronder de oude dorpskern en Carnisselande. Of kraamzorg op jullie adres mogelijk is, hangt af van de planning en beschikbaarheid. Neem gerust contact op om jullie situatie en wensen te bespreken.",
  },
  {
    q: "Hoe snel kun je bij mij in Barendrecht zijn?",
    a: "De reistijd is afhankelijk van de locatie, het verkeer en de omstandigheden. Daarom doe ik geen vaste toezegging over een aankomsttijd. Tijdens het contact bespreken we de planning en maken we afspraken over de bereikbaarheid en de start van de kraamzorg.",
  },
  {
    q: "Begeleid je ook thuisbevallingen in Barendrecht?",
    a: "Bij een thuisbevalling is de verloskundige verantwoordelijk voor de medische begeleiding. De inzet van de kraamverzorgende stemmen we vooraf af met jullie en de betrokken zorgverleners. Zo is duidelijk welke ondersteuning tijdens en na de bevalling mogelijk is.",
  },
  {
    q: "Werk je samen met verloskundigen uit de regio?",
    a: "Goede afstemming met de betrokken verloskundige is belangrijk. Tijdens de kraamperiode kunnen bijzonderheden over het herstel van moeder of de gezondheid van de baby, wanneer dat nodig is, met de verloskundige worden afgestemd.",
  },
  {
    q: "Hoe vraag ik kraamzorg aan in Barendrecht?",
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
      name: "Kraamzorg in Barendrecht",
      description:
        "Persoonlijke kraamzorg in Barendrecht van Cindy, met deskundige begeleiding en praktische ondersteuning tijdens de kraamtijd.",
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
          name: "Kraamzorg Barendrecht",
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
              Kraamzorg in Barendrecht
            </h1>

            <div className="my-8 flex items-center justify-center gap-4">
              <span className="h-px w-16 bg-terracotta/40" />
              <span className="text-terracotta">✦</span>
              <span className="h-px w-16 bg-terracotta/40" />
            </div>

            <p className="text-lg leading-relaxed text-ink/80 sm:text-xl">
              Persoonlijke kraamzorg in Barendrecht, met rust, aandacht en
              deskundige begeleiding voor een fijne start van jullie gezin.
            </p>
          </div>
        </div>
      </section>

      {/* ============ INTRO ============ */}
      <section className="py-20 sm:py-24">
        <div className="container-site">
          <div className="mx-auto max-w-3xl">
            <p className="eyebrow mb-3">Kraamzorg in Barendrecht</p>

            <h2 className="h-serif text-3xl sm:text-4xl">
              Persoonlijke kraamzorg voor gezinnen in Barendrecht
            </h2>

            <div className="divider-leaf mb-6 mt-6" aria-hidden="true">
              ✦
            </div>

            <div className="space-y-4 leading-relaxed">
              <p>
                Ben je op zoek naar persoonlijke kraamzorg in Barendrecht? Dan
                wil je vooral kunnen vertrouwen op iemand die rustig,
                deskundig en betrokken is. Tijdens de kraamtijd ondersteun ik
                jullie bij de verzorging van jullie baby en help ik jullie om
                samen jullie draai te vinden als gezin.
              </p>

              <p>
                Barendrecht is een fijne plek om een gezin te starten: groen,
                ruim opgezet en toch dichtbij Rotterdam. Of je nu woont in de
                oude dorpskern, in de nieuwbouwwijken van
                <strong> Carnisselande</strong>, of aan de rand richting
                Ridderkerk: neem gerust contact op om de mogelijkheden voor
                kraamzorg op jullie adres te bespreken. Ik neem de tijd om
                jullie wensen te leren kennen en stem mijn begeleiding af op
                wat jullie als gezin nodig hebben.
              </p>

              <p>
                Of je nu thuis bevalt of na een ziekenhuisbevalling naar huis
                gaat, goede afstemming rondom de kraamperiode is belangrijk.
                Wanneer jullie na een ziekenhuisbevalling naar huis mogen,
                kan kraamzorg thuis mogelijk worden voortgezet. De
                mogelijkheden bespreken we vooraf, zodat duidelijk is welke
                ondersteuning bij jullie situatie past.
              </p>

              <p>
                Met meer dan 22 jaar ervaring als kraamverzorgende bied ik
                persoonlijke begeleiding en praktische ondersteuning tijdens
                deze bijzondere periode. Voor de bevalling maken we graag
                kennis. Zo weet je wie er straks bij jullie betrokken is en
                kunnen we vooraf bespreken wat jullie belangrijk vinden
                tijdens de kraamperiode.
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
                Ook in de buurt van Barendrecht
              </h3>

              <p className="mb-5 text-sm leading-relaxed text-ink/70">
                Naast Barendrecht kun je ook contact opnemen als je in de
                omgeving woont. Denk bijvoorbeeld aan:
              </p>

              <div className="flex flex-wrap gap-2">
                {[
                  "Rhoon",
                  "Poortugaal",
                  "Rotterdam-Zuid",
                  "Ridderkerk",
                  "Zwijndrecht",
                  "Spijkenisse",
                  "Hellevoetsluis",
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
                De mogelijkheden zijn afhankelijk van de locatie en
                beschikbaarheid. Neem gerust contact op om te bespreken of
                kraamzorg bij jullie thuis mogelijk is.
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
              Veelgestelde vragen over kraamzorg in Barendrecht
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
        eyebrow="Woon je in Barendrecht?"
        title="Vraag persoonlijke kraamzorg aan"
        description="Neem telefonisch of via WhatsApp contact op met Cindy en bespreek jullie wensen en de mogelijkheden voor kraamzorg tijdens de kraamperiode."
      />
    </>
  );
}
