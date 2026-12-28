import Image from "next/image";
import Link from "next/link";

const nav = [
  { href: "/", label: "Home" },
  { href: "/kraamzorg", label: "Kraamzorg" },
  { href: "/over-mij", label: "Over mij" },
  { href: "/reviews", label: "Reviews" },
  { href: "/contact", label: "Contact" },
];

const werkgebieden = [
  { href: "/kraamzorg-hellevoetsluis", label: "Hellevoetsluis" },
  { href: "/kraamzorg-brielle", label: "Brielle" },
  { href: "/kraamzorg-oostvoorne", label: "Voorne aan Zee" },
  { href: "/kraamzorg-spijkenisse", label: "Spijkenisse" },
  { href: "/kraamzorg-rhoon-poortugaal", label: "Rhoon & Poortugaal" },
  { href: "/kraamzorg-barendrecht", label: "Barendrecht" },
  { href: "/kraamzorg-rotterdam-zuid", label: "Rotterdam-Zuid" },
  { href: "/kraamzorg-goeree-overflakkee", label: "Goeree-Overflakkee" },
];

const informatieLinks = [
  { name: "KCKZ", href: "https://www.kckz.nl/" },
  { name: "Kraammarkt", href: "https://kraammarkt.nl/" },
];

const samenwerkingen = [
  {
    name: "Verloskundigen aan de Schie",
    href: "https://verloskundigcentrumrotterdam.nl/",
  },
  {
    name: "Marley's Kraamzorg",
    href: "https://www.marleyskraamzorg.nl/",
  },
];

function FooterHeading({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="mb-5 font-serif text-xl font-medium tracking-wide text-blush">
      {children}
    </h2>
  );
}

function FooterLink({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      className="group inline-flex items-center gap-2 text-sm text-sand/70 transition-colors duration-200 hover:text-blush focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-terracotta"
    >
      <span className="h-px w-0 bg-terracotta transition-all duration-300 group-hover:w-3" />
      {children}
    </Link>
  );
}

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-espresso text-sand">
      {/* Subtiele decoratieve achtergrondaccenten */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 -top-48 h-[440px] w-[440px] rounded-full border border-sand/[0.045]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-32 h-[300px] w-[300px] rounded-full border border-sand/[0.045]"
      />

      <div className="container-site relative py-16 sm:py-20 lg:py-24">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-[1.25fr_0.8fr_1.15fr_1fr] lg:gap-10">
          {/* Merk en introductie */}
          <div className="flex flex-col items-start">
            <Link
              href="/"
              aria-label="Cindy's Kraamzorg - Home"
              className="mb-7 inline-flex rounded-2xl transition-transform duration-300 hover:-translate-y-1 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-terracotta"
            >
              <Image
                src="/images/logo-badge.png"
                alt="Cindy's Kraamzorg"
                width={469}
                height={320}
                sizes="170px"
                className="h-auto w-[150px] object-contain sm:w-[165px]"
              />
            </Link>

            <p className="max-w-xs text-sm leading-7 text-sand/70">
              Persoonlijke, liefdevolle kraamzorg aan huis in Hellevoetsluis en
              omgeving. Met meer dan 22 jaar ervaring als kraamverzorgende.
            </p>

            <div className="mt-7 flex items-center gap-3">
              <span className="h-px w-8 bg-terracotta" />
              <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-blush/90">
                Met aandacht voor jullie gezin
              </span>
            </div>
          </div>

          {/* Navigatie */}
          <div>
            <FooterHeading>Snel naar</FooterHeading>

            <ul className="space-y-3">
              {nav.map((item) => (
                <li key={item.href}>
                  <FooterLink href={item.href}>{item.label}</FooterLink>
                </li>
              ))}
            </ul>

            <div className="mt-8 border-t border-sand/10 pt-6">
              <p className="mb-4 text-[10px] font-semibold uppercase tracking-[0.18em] text-sand/45">
                Informatie
              </p>

              <ul className="space-y-3">
                {informatieLinks.map((item) => (
                  <li key={item.name}>
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm text-sand/65 transition-colors hover:text-blush"
                    >
                      {item.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Werkgebieden */}
          <div>
            <FooterHeading>Werkgebieden</FooterHeading>

            <p className="mb-5 max-w-xs text-sm leading-6 text-sand/55">
              Persoonlijke kraamzorg in Hellevoetsluis en omliggende plaatsen.
            </p>

            <ul className="grid grid-cols-1 gap-3">
              {werkgebieden.map((gebied) => (
                <li key={gebied.href}>
                  <FooterLink href={gebied.href}>
                    {gebied.label}
                  </FooterLink>
                </li>
              ))}
            </ul>

            <Link
              href="/werkgebieden"
              className="mt-6 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-blush transition-colors hover:text-white"
            >
              Alle werkgebieden
              <span aria-hidden="true">→</span>
            </Link>
          </div>

          {/* Contact */}
          <div>
            <FooterHeading>Persoonlijk contact</FooterHeading>

            <p className="mb-6 max-w-xs text-sm leading-7 text-sand/70">
              Heb je vragen over kraamzorg of wil je kennismaken? Neem gerust
              contact op.
            </p>

            <div className="space-y-5">
              <a
                href="tel:+31610890534"
                className="group flex items-start gap-3 text-sm text-sand/80 transition-colors hover:text-blush"
              >
                <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-sand/15 text-blush transition-colors group-hover:border-terracotta group-hover:bg-terracotta/10">
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2A19.79 19.79 0 0 1 11.19 18a19.5 19.5 0 0 1-6-6A19.79 19.79 0 0 1 2.09 3.18 2 2 0 0 1 4.08 1h3a2 2 0 0 1 2 1.72c.12.96.36 1.9.7 2.8a2 2 0 0 1-.45 2.11L8.06 8.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.9.34 1.84.58 2.8.7A2 2 0 0 1 22 16.92Z" />
                  </svg>
                </span>

                <span>
                  <span className="mb-1 block text-[10px] font-semibold uppercase tracking-[0.16em] text-sand/45">
                    Telefoon
                  </span>
                  06 - 10 89 05 34
                </span>
              </a>

              <a
                href="mailto:info@cindyskraamzorg.nl"
                className="group flex items-start gap-3 text-sm text-sand/80 transition-colors hover:text-blush"
              >
                <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-sand/15 text-blush transition-colors group-hover:border-terracotta group-hover:bg-terracotta/10">
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <rect x="2" y="4" width="20" height="16" rx="2" />
                    <path d="m22 7-10 6L2 7" />
                  </svg>
                </span>

                <span className="min-w-0">
                  <span className="mb-1 block text-[10px] font-semibold uppercase tracking-[0.16em] text-sand/45">
                    E-mail
                  </span>
                  <span className="break-all">
                    info@cindyskraamzorg.nl
                  </span>
                </span>
              </a>
            </div>

            <Link
              href="/contact"
              className="mt-8 inline-flex items-center justify-center rounded-full border border-terracotta/70 px-6 py-3 text-[10px] font-semibold uppercase tracking-[0.16em] text-blush transition-all duration-300 hover:border-terracotta hover:bg-terracotta hover:text-white"
            >
              Neem contact op
            </Link>
          </div>
        </div>

        {/* Samenwerkingen en netwerk */}
        <div className="mt-16 flex flex-col gap-5 border-t border-sand/10 pt-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-sand/40">
            Samenwerkingen
          </p>

          <div className="flex flex-wrap gap-x-7 gap-y-3">
            {samenwerkingen.map((item) => (
              <a
                key={item.name}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs text-sand/60 transition-colors hover:text-blush"
              >
                {item.name}
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Onderste footerbalk */}
      <div className="border-t border-sand/10 bg-black/10">
        <div className="container-site flex flex-col items-center justify-between gap-4 py-6 text-center sm:flex-row sm:text-left">
          <p className="text-xs text-sand/50">
            © <Year /> Cindy&apos;s Kraamzorg. Alle rechten voorbehouden.
          </p>

          <p className="text-xs text-sand/45">
            KvK 93392230
            <span className="mx-2 text-terracotta/70">·</span>
            KCKZ-nr. 210125
          </p>

          <p className="text-xs text-sand/50">
            Webdesign door{" "}
            <a
              href="https://www.webboostpartner.nl/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-sand/70 underline decoration-terracotta/60 underline-offset-4 transition-colors hover:text-blush"
            >
              Webboostpartner
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}

function Year() {
  return <span suppressHydrationWarning>{new Date().getFullYear()}</span>;
}
