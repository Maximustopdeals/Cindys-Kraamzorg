import type { Metadata } from "next";
import CtaBand from "@/components/CtaBand";

const SITE_URL = "https://cindyskraamzorg.nl";
const BUSINESS_ID = `${SITE_URL}/#business`;
const PAGE_URL = `${SITE_URL}/kraamzorg-hellevoetsluis`;

export const metadata: Metadata = {
  title: "Kraamzorg Hellevoetsluis | Persoonlijke zorg aan huis door Cindy",
  description:
    "Persoonlijke kraamzorg in Hellevoetsluis door Cindy. Met meer dan 22 jaar ervaring als kraamverzorgende en erkend door KCKZ. Ondersteuning voor moeder en baby, borstvoedingsadvies en praktische hulp.",
  openGraph: {
    type: "website",
    url: "https://cindyskraamzorg.nl/kraamzorg-hellevoetsluis",
    siteName: "Cindy's Kraamzorg",
    locale: "nl_NL",
    images: [
      {
        url: "https://cindyskraamzorg.nl/images/hero-hellevoetsluis.jpg",
        alt: "Persoonlijke kraamzorg in Hellevoetsluis",
      },
    ],
  },
  alternates: {
    canonical: PAGE_URL,
  },
};

const punten = [
  "Persoonlijke kraamzorg aan huis in Hellevoetsluis",
  "Korte lijnen met verloskundigen uit de regio",
  "Ondersteuning bij thuisbevallingen en na een poliklinische bevalling",
  "Erkend door KCKZ",
];

const faqs = [
  {
    q: "Hoe snel kun je bij mij zijn in Hellevoetsluis?",
    a: "De aankomsttijd hangt af van de situatie, het moment en de gemaakte afspraken. Neem bij een naderende bevalling tijdig contact op, zodat we samen met je verloskundige kunnen afstemmen wanneer de kraamzorg nodig is.",
  },
  {
    q: "Begeleid je ook thuisbevallingen in Hellevoetsluis?",
    a: "Ja, ook bij een thuisbevalling kan ik de kraamzorg verzorgen. We stemmen de ondersteuning af met jou en je verloskundige, zodat de zorg aansluit op het verloop van de bevalling.",
  },
  {
    q: "Kan ik ook kraamzorg krijgen na een poliklinische bevalling?",
    a: "Ja, ook na een poliklinische bevalling kan ik je thuis ondersteunen. We stemmen vooraf af wanneer je naar huis gaat en wanneer de kraamzorg begint.",
  },
  {
    q: "Hoe vraag ik kraamzorg aan in Hellevoetsluis?",
    a: "Je kunt kraamzorg aanvragen via het aanmeldformulier op deze website, telefonisch via 06 - 10 89 05 34 of per e-mail. Meld je bij voorkeur aan zodra je weet dat je zwanger bent. Na je aanmelding stemmen we de mogelijkheden en beschikbaarheid met je af.",
  },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": `${PAGE_URL}#webpage`,
      url: PAGE_URL,
      name: "Kraamzorg in Hellevoetsluis",
      description:
        "Persoonlijke kraamzorg aan huis in Hellevoetsluis door Cindy's Kraamzorg.",
      inLanguage: "nl-NL",
      about: {
        "@id": BUSINESS_ID,
      },
      breadcrumb: {
        "@id": `${PAGE_URL}#breadcrumb`,
      },
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${PAGE_URL}#breadcrumb`,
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
          name: "Kraamzorg Hellevoetsluis",
          item: PAGE_URL,
        },
      ],
    },
  ],
};

const jsonLdString = JSON.stringify(jsonLd).replace(/</g, "\\u003c");

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdString }}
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
              Kraamzorg in Hellevoetsluis
            </h1>

            <div className="my-8 flex items-center justify-center gap-4">
              <span className="h-px w-16 bg-terracotta/40" />
              <span className="text-terracotta">✦</span>
              <span className="h-px w-16 bg-terracotta/40" />
            </div>

            <p className="text-lg leading-relaxed text-ink/80 sm:text-xl">
              Persoonlijke kraamzorg aan huis in Hellevoetsluis. Met aandacht
              voor jou, je baby en een fijne start van jullie gezin.
            </p>
          </div>
        </div>
      </section>

      {/* ============ INTRO ============ */}
      <section className="py-20 sm:py-24">
        <div className="container-site">
          <div className="mx-auto max-w-3xl">
            <p className="eyebrow mb-3">Kraamzorg in Hellevoetsluis</p>

            <h2 className="h-serif text-3xl sm:text-4xl">
              Persoonlijke kraamzorg dichtbij
            </h2>

            <div className="divider-leaf mt-6 mb-6">✦</div>

            <div className="space-y-4 leading-relaxed">
              <p>
                Verwacht je een kindje en woon je in Hellevoetsluis? Cindy&apos;s
                Kraamzorg biedt persoonlijke kraamzorg aan huis. Tijdens de
                kraamweek is er aandacht voor jouw herstel, de verzorging van
                je baby en het vertrouwen om samen aan jullie nieuwe
                gezinssituatie te wennen.
              </p>

              <p>
                Met meer dan 22 jaar ervaring als kraamverzorgende weet Cindy
                hoe belangrijk rust, persoonlijke aandacht en duidelijke
                communicatie zijn. Ook de samenwerking met verloskundigen uit
                de regio is daarbij waardevol.
              </p>

              <p>
                Of je nu thuis bevalt of na een poliklinische bevalling naar
                huis gaat: de kraamzorg wordt afgestemd op jouw situatie en de
                behoeften van jou en je baby.
              </p>
            </div>

            <ul className="mt-8 space-y-4">
              {punten.map((p) => (
                <li key={p} className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-terracotta/15 text-sm text-terracotta">
                    ✦
                  </span>
                  <span className="text-ink/80">{p}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ============ FAQ ============ */}
      <section className="bg-cream py-20 sm:py-24">
        <div className="container-site max-w-3xl">
          <div className="text-center">
            <p className="eyebrow mb-3">Goed om te weten</p>

            <h2 className="h-serif text-3xl sm:text-4xl">
              Veelgestelde vragen over kraamzorg in Hellevoetsluis
            </h2>
          </div>

          <div className="mt-10 space-y-4">
            {faqs.map((f) => (
              <details
                key={f.q}
                className="group rounded-2xl bg-white p-6 shadow-card open:shadow-soft"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-serif text-lg text-espresso [&::-webkit-details-marker]:hidden">
                  {f.q}
                  <span className="text-terracotta transition-transform duration-300 group-open:rotate-45">
                    +
                  </span>
                </summary>

                <p className="mt-4 leading-relaxed text-ink/70">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        eyebrow="Woon je in Hellevoetsluis?"
        title="Meld je aan voor persoonlijke kraamzorg in je eigen plaats"
        description="Neem tijdig contact op, zodat we samen de mogelijkheden en beschikbaarheid voor jouw kraamweek kunnen bespreken."
      />
    </>
  );
}
