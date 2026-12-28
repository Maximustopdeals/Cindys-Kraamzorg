import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import CtaBand from "@/components/CtaBand";
import { AANMELD_URL } from "@/components/Navbar";

const SITE_URL = "https://cindyskraamzorg.nl";
const BUSINESS_ID = `${SITE_URL}/#business`;
const WEBSITE_ID = `${SITE_URL}/#website`;
const PAGE_URL = SITE_URL;

export const metadata: Metadata = {
  title:
    "Cindy's Kraamzorg | Persoonlijke kraamzorg in Hellevoetsluis & omgeving",
  description:
    "Persoonlijke kraamzorg in Hellevoetsluis en omgeving. Met meer dan 22 jaar ervaring als kraamverzorgende, erkend door KCKZ. Ontdek de mogelijkheden en meld je aan.",
  alternates: {
    canonical: PAGE_URL,
  },
};

const homeJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": WEBSITE_ID,
      name: "Cindy's Kraamzorg",
      url: SITE_URL,
      inLanguage: "nl-NL",
      publisher: {
        "@id": BUSINESS_ID,
      },
    },
    {
      "@type": "WebPage",
      "@id": `${PAGE_URL}/#webpage`,
      url: PAGE_URL,
      name: "Cindy's Kraamzorg | Persoonlijke kraamzorg in Hellevoetsluis en omgeving",
      description:
        "Persoonlijke kraamzorg aan huis in Hellevoetsluis en omgeving, met meer dan 22 jaar ervaring als kraamverzorgende.",
      isPartOf: {
        "@id": WEBSITE_ID,
      },
      about: {
        "@id": BUSINESS_ID,
      },
      mainEntity: {
        "@id": BUSINESS_ID,
      },
      inLanguage: "nl-NL",
    },
  ],
};

const homeJsonLdString = JSON.stringify(homeJsonLd).replace(/</g, "\\u003c");

const regios = [
  {
    name: "Hellevoetsluis",
    href: "/kraamzorg-hellevoetsluis",
    text: "Persoonlijke kraamzorg in Hellevoetsluis, afgestemd op jouw gezin en de beschikbare mogelijkheden.",
  },
  {
    name: "Brielle",
    href: "/kraamzorg-brielle",
    text: "Betrokken kraamzorg in Brielle, met aandacht voor moeder, baby en gezin.",
  },
  {
    name: "Voorne aan Zee",
    href: "/kraamzorg-oostvoorne",
    text: "Liefdevolle begeleiding in Oostvoorne, Rockanje, Tinte en omgeving.",
  },
  {
    name: "Spijkenisse",
    href: "/kraamzorg-spijkenisse",
    text: "Persoonlijke kraamzorg in Spijkenisse, met aandacht voor een fijne start als gezin.",
  },
];

const diensten = [
  {
    title: "Kraamzorg op maat",
    text: "Persoonlijke kraamzorg en begeleiding, afgestemd op jouw wensen, gezin en situatie.",
    cta: { href: "/kraamzorg", label: "Lees meer" },
  },
  {
    title: "Deskundig advies",
    text: "Vragen over zwangerschap, bevalling of borstvoeding? Je kunt bij Cindy terecht voor persoonlijke en deskundige uitleg.",
    cta: { href: "/contact", label: "Contact opnemen" },
  },
  {
    title: "Maak kennis met Cindy",
    text: "Erkend door KCKZ en met meer dan 22 jaar ervaring als kraamverzorgende. Ontdek wie Cindy is en wat zij belangrijk vindt.",
    cta: { href: "/over-mij", label: "Over mij" },
  },
];

const stats = [
  { value: "100+", label: "Gezinnen verzorgd" },
  {
    value: "7 dagen",
    label: "Per week bereikbaar",
    description: "Telefonisch bereikbaar van 08:00 tot 22:00 uur.",
  },
  { value: "22+", label: "Jaar ervaring" },
];

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: homeJsonLdString }}
      />

      {/* ============ HERO ============ */}
      <section className="relative flex min-h-[92vh] items-center overflow-hidden">
        <Image
          src="/images/cindy-hero.webp"
          alt="Cindy van Cindy's Kraamzorg met een pasgeboren baby en haar zusje"
          fill
          priority
          fetchPriority="high"
          sizes="100vw"
          className="object-cover object-[75%_center] lg:object-right"
        />

        <div className="absolute inset-0 bg-gradient-to-r from-espresso/85 via-espresso/55 to-espresso/10" />
        <div className="absolute inset-0 bg-gradient-to-t from-sand/90 via-transparent to-transparent" />

        <div className="container-site relative z-10 py-28 lg:py-36">
          <div className="max-w-xl text-center sm:text-left">
            <p className="eyebrow animate-fade-in mb-6 !text-blush">
              Persoonlijk &amp; professioneel
            </p>

            <h1 className="h-serif animate-fade-up text-4xl leading-[1.1] text-white sm:text-5xl lg:text-6xl">
              Persoonlijke kraamzorg in Hellevoetsluis en omgeving
            </h1>

            <div className="my-8 mx-auto h-px w-24 bg-blush/60 sm:mx-0" />

            <p className="animate-fade-up text-lg leading-relaxed text-white/90 [animation-delay:150ms]">
              Bij Cindy&apos;s Kraamzorg draait alles om vertrouwen, rust en
              persoonlijke aandacht. Vanuit Hellevoetsluis begeleid ik gezinnen
              in de omgeving tijdens de eerste bijzondere dagen na de geboorte.
              Met meer dan 22 jaar ervaring als kraamverzorgende bied ik warme,
              deskundige kraamzorg die aansluit bij jullie wensen.
            </p>

            <div className="animate-fade-up mt-10 flex flex-wrap items-center justify-center gap-4 sm:justify-start [animation-delay:300ms]">
              <a
                href={AANMELD_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
              >
                Kraamzorg aanvragen
              </a>
              <Link href="/over-mij" className="btn-secondary">
                Maak kennis met Cindy
              </Link>
            </div>

            <p className="animate-fade-in mt-10 text-xs font-semibold uppercase tracking-[0.2em] text-white/70 [animation-delay:450ms]">
              Erkend door KCKZ · Hellevoetsluis &amp; omgeving
            </p>
          </div>
        </div>
      </section>

      {/* ============ FELICITATIE ============ */}
      <section className="relative overflow-hidden py-24 sm:py-32">
        <div
          className="pointer-events-none absolute -right-32 top-1/2 h-[500px] w-[500px] -translate-y-1/2 rounded-full bg-blush/30 blur-3xl"
          aria-hidden="true"
        />

        <div className="container-site relative">
          <div className="mx-auto max-w-3xl text-center">
            <p className="eyebrow mb-4">Een bijzondere tijd</p>

            <div className="mx-auto mb-8 flex items-center justify-center gap-4">
              <span className="h-px w-16 bg-terracotta/40" />
              <span className="text-terracotta">✦</span>
              <span className="h-px w-16 bg-terracotta/40" />
            </div>

            <h2 className="h-serif text-4xl leading-tight sm:text-5xl">
              Proficiat met je zwangerschap!
            </h2>

            <div className="divider-leaf mx-auto my-8">✦</div>

            <p className="mx-auto max-w-2xl text-lg leading-relaxed text-ink/80 sm:text-xl">
              Een warme felicitatie met het kleine wonder dat groeit in jouw
              buik. Het is een bijzondere periode vol vreugde, maar soms ook
              met vragen en spanning.
            </p>

            <p className="mx-auto mt-6 max-w-2xl leading-relaxed text-ink/70">
              Bij Cindy&apos;s Kraamzorg in{" "}
              <strong>Hellevoetsluis en omgeving</strong> vind ik het belangrijk
              dat je je op je gemak voelt. Ik sta klaar om je met{" "}
              <strong>vakmanschap en warmte</strong> te begeleiden tijdens de
              eerste dagen met jullie baby.
            </p>

            <div className="mt-12">
              <a
                href={AANMELD_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
              >
                Meld je aan voor kraamzorg
              </a>
            </div>

            <p className="mt-8 text-xs font-semibold uppercase tracking-[0.2em] text-ink/40">
              Persoonlijk · Betrokken · Ervaren
            </p>
          </div>
        </div>
      </section>

      {/* ============ REGIO ============ */}
      <section className="bg-cream py-20 sm:py-28">
        <div className="container-site">
          <div className="mx-auto max-w-2xl text-center">
            <p className="eyebrow mb-3">Jouw regio</p>
            <h2 className="h-serif text-3xl sm:text-4xl">
              Persoonlijke kraamzorg in jouw buurt
            </h2>
            <p className="mt-4">
              Woon je in Hellevoetsluis, Brielle, Voorne aan Zee of
              Spijkenisse? Cindy biedt persoonlijke kraamzorg aan huis. Neem
              gerust contact op om de mogelijkheden en beschikbaarheid voor
              jouw woonplaats te bespreken.
            </p>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {regios.map((r) => (
              <Link key={r.name} href={r.href} className="card-soft group block">
                <h3 className="h-serif mb-2 text-xl group-hover:text-terracotta">
                  {r.name}
                </h3>
                <p className="mb-4 text-sm leading-relaxed text-ink/70">
                  {r.text}
                </p>
                <span className="text-sm font-semibold text-terracotta">
                  Bekijk kraamzorg in {r.name} →
                </span>
              </Link>
            ))}
          </div>

          <p className="mx-auto mt-10 max-w-2xl text-center text-sm text-ink/60">
            Ook aanvragen uit Rhoon, Poortugaal, Barendrecht, Rotterdam-Zuid
            en Goeree-Overflakkee zijn welkom. Neem contact op om te bespreken
            of kraamzorg op jouw locatie mogelijk is.
          </p>

          <div className="mt-6 text-center">
            <Link
              href="/werkgebieden"
              className="text-sm font-semibold text-terracotta transition-colors hover:text-terracottaDark"
            >
              Bekijk alle werkgebieden →
            </Link>
          </div>
        </div>
      </section>

      {/* ============ DIENSTEN ============ */}
      <section className="py-20 sm:py-28">
        <div className="container-site">
          <div className="mx-auto max-w-2xl text-center">
            <p className="eyebrow mb-3">Hoe ik je help</p>
            <h2 className="h-serif text-3xl sm:text-4xl">
              Alles voor een fijne start van jullie gezin
            </h2>
          </div>

          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {diensten.map((d) => (
              <article key={d.title} className="card-soft flex flex-col">
                <h3 className="h-serif mb-3 text-2xl">{d.title}</h3>
                <p className="mb-6 flex-1 text-ink/70">{d.text}</p>
                <Link
                  href={d.cta.href}
                  className="font-semibold text-terracotta hover:text-terracottaDark"
                >
                  {d.cta.label} →
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ============ PERSOONLIJKE AANDACHT ============ */}
      <section className="bg-cream py-20 sm:py-28">
        <div className="container-site grid items-center gap-12 lg:grid-cols-2">
          <div className="order-2 lg:order-1">
            <Image
              src="/images/cindy-kraamzorg.webp"
              alt="Cindy verzorgt een pasgeboren baby tijdens de kraamzorg"
              width={900}
              height={1200}
              className="rounded-[2rem] object-cover shadow-soft"
            />
          </div>

          <div className="order-1 lg:order-2">
            <p className="eyebrow mb-3">Jouw comfort voorop</p>
            <h2 className="h-serif text-3xl sm:text-4xl">
              Persoonlijke aandacht staat centraal
            </h2>
            <div className="divider-leaf mt-6 mb-6">✦</div>

            <ul className="space-y-5">
              <li className="flex gap-4">
                <span className="mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-terracotta/15 text-terracotta">
                  ✦
                </span>
                <p>
                  Ik neem de tijd om jullie te leren kennen. Samen bespreken we
                  een <strong>persoonlijk kraamzorgplan</strong>, afgestemd op
                  jullie situatie en wensen.
                </p>
              </li>

              <li className="flex gap-4">
                <span className="mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-terracotta/15 text-terracotta">
                  ✦
                </span>
                <p>
                  Naast zorg voor moeder en baby bied ik, passend bij de
                  gemaakte zorgafspraken, <strong>praktische ondersteuning</strong>{" "}
                  in het huishouden.
                </p>
              </li>

              <li className="flex gap-4">
                <span className="mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-terracotta/15 text-terracotta">
                  ✦
                </span>
                <p>
                  Mijn doel is om jullie een fijne start te geven met{" "}
                  <strong>deskundige en betrokken ondersteuning</strong> in
                  Hellevoetsluis en omgeving.
                </p>
              </li>
            </ul>

            <div className="mt-8 flex flex-wrap gap-3">
              <span className="rounded-full bg-white px-4 py-2 text-xs font-semibold uppercase tracking-wider text-espresso shadow-card">
                Flexibele planning
              </span>
              <span className="rounded-full bg-white px-4 py-2 text-xs font-semibold uppercase tracking-wider text-espresso shadow-card">
                Persoonlijk zorgplan
              </span>
              <span className="rounded-full bg-white px-4 py-2 text-xs font-semibold uppercase tracking-wider text-espresso shadow-card">
                Zorg bij jou thuis
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* ============ STATS ============ */}
      <section className="py-16">
        <div className="container-site grid gap-8 text-center sm:grid-cols-3">
          {stats.map((s) => (
            <div key={s.label}>
              <p className="h-serif text-5xl text-terracotta">{s.value}</p>
              <p className="mt-2 text-sm font-semibold uppercase tracking-widest text-ink/60">
                {s.label}
              </p>
              {s.description && (
                <p className="mt-2 text-sm leading-relaxed text-ink/60">
                  {s.description}
                </p>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* ============ KCKZ ============ */}
      <section className="relative overflow-hidden bg-cream py-24 sm:py-32">
        <div
          className="pointer-events-none absolute -left-32 top-1/2 h-[400px] w-[400px] -translate-y-1/2 rounded-full bg-terracotta/10 blur-3xl"
          aria-hidden="true"
        />

        <div className="container-site relative">
          <div className="mx-auto max-w-3xl text-center">
            <p className="eyebrow mb-4">Erkend door KCKZ</p>

            <div className="mx-auto mb-8 flex items-center justify-center gap-4">
              <span className="h-px w-16 bg-terracotta/40" />
              <span className="text-terracotta">✦</span>
              <span className="h-px w-16 bg-terracotta/40" />
            </div>

            <h2 className="h-serif text-4xl leading-tight sm:text-5xl">
              Kwaliteit en vertrouwen
            </h2>

            <div className="divider-leaf mx-auto my-8">✦</div>

            <p className="mx-auto max-w-2xl text-lg leading-relaxed text-ink/80 sm:text-xl">
              Cindy&apos;s Kraamzorg is erkend door <strong>KCKZ</strong>.
            </p>

            <p className="mx-auto mt-6 max-w-2xl leading-relaxed text-ink/70">
              Deskundigheid en persoonlijke aandacht horen bij elkaar. Goede
              kraamzorg sluit aan op de begeleiding van de verloskundige en
              andere betrokken zorgverleners. Waar nodig vindt afstemming
              plaats met de betrokken professionals.
            </p>

            <div className="mt-12 flex flex-wrap items-center justify-center gap-3">
              <span className="rounded-full bg-white px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.15em] text-espresso shadow-card">
                KCKZ Erkend
              </span>
              <span className="rounded-full bg-white px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.15em] text-espresso shadow-card">
                EHBO Gecertificeerd
              </span>
            </div>

            <p className="mt-10 text-xs font-semibold uppercase tracking-[0.2em] text-ink/40">
              Kwaliteit · Vertrouwen · Professionaliteit
            </p>
          </div>
        </div>
      </section>

      <CtaBand
        eyebrow="Persoonlijk contact"
        title="Een fijne start voor jullie gezin begint met goede kraamzorg"
        description="Neem tijdig contact op om jullie wensen en de mogelijkheden voor kraamzorg te bespreken."
      />
    </>
  );
}
