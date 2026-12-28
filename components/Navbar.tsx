"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

export const AANMELD_URL =
  "https://cindyskraamzorg.mijngeboortezorg.nl/Aanvragen/kraamzorg?mode=frame";

const links = [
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

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [wbOpen, setWbOpen] = useState(false);

  const pathname = usePathname();

  const desktopWerkgebiedenRef = useRef<HTMLLIElement>(null);
  const desktopWerkgebiedenLinkRef = useRef<HTMLAnchorElement>(null);

  const lightHeader = scrolled || open;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);

    onScroll();

    window.addEventListener("scroll", onScroll, { passive: true });

    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
    setWbOpen(false);
  }, [pathname]);

  const inWerkgebied =
    pathname === "/werkgebieden" ||
    werkgebieden.some((gebied) => pathname.startsWith(gebied.href));

  const linkColor = (active: boolean) =>
    `text-[11px] font-semibold uppercase tracking-[0.16em] transition-colors duration-300 ${
      active
        ? "text-terracotta"
        : lightHeader
          ? "text-espresso hover:text-terracotta"
          : "text-white/95 hover:text-blush"
    }`;

  const mobileLinkColor = (active: boolean) =>
    `block rounded-xl px-4 py-3 font-serif text-lg transition-colors duration-200 ${
      active
        ? "bg-cream text-terracotta"
        : "text-espresso hover:bg-cream"
    }`;

  const handleDesktopWerkgebiedenKeyDown = (
    event: React.KeyboardEvent<HTMLLIElement>,
  ) => {
    if (event.key === "Escape" && wbOpen) {
      event.preventDefault();
      event.stopPropagation();

      setWbOpen(false);
      desktopWerkgebiedenLinkRef.current?.focus();
    }
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b transition-all duration-500 ${
        lightHeader
          ? "border-espresso/[0.06] bg-sand/95 shadow-[0_8px_30px_rgba(62,43,34,0.08)] backdrop-blur-xl"
          : "border-transparent bg-gradient-to-b from-black/30 to-transparent"
      }`}
    >
      <nav
        className="container-site flex min-h-[76px] items-center justify-between gap-6 py-2 sm:min-h-[88px]"
        aria-label="Hoofdnavigatie"
      >
        <Link
          href="/"
          className="relative z-10 flex h-[66px] w-[100px] shrink-0 items-center justify-center sm:h-[76px] sm:w-[116px]"
          aria-label="Cindy's Kraamzorg - Home"
        >
          <Image
            src="/images/logo-badge.png"
            alt="Cindy's Kraamzorg"
            width={469}
            height={320}
            priority
            sizes="116px"
            className={`absolute inset-0 h-full w-full object-contain transition-all duration-500 ${
              lightHeader
                ? "scale-95 opacity-0"
                : "scale-100 opacity-100"
            }`}
          />

          <Image
            src="/images/logo-trans.png"
            alt=""
            aria-hidden="true"
            width={220}
            height={146}
            sizes="116px"
            className={`absolute inset-0 h-full w-full object-contain transition-all duration-500 ${
              lightHeader
                ? "scale-100 opacity-100"
                : "scale-95 opacity-0"
            }`}
          />
        </Link>

        {/* Desktop navigatie */}
        <ul className="hidden items-center gap-5 lg:flex xl:gap-7">
          {links.slice(0, 2).map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                aria-current={pathname === link.href ? "page" : undefined}
                className={linkColor(
                  link.href === "/"
                    ? pathname === "/"
                    : pathname.startsWith(link.href),
                )}
              >
                {link.label}
              </Link>
            </li>
          ))}

          {/* Desktop werkgebieden-dropdown */}
          <li
            ref={desktopWerkgebiedenRef}
            className="relative"
            onMouseEnter={() => setWbOpen(true)}
            onMouseLeave={() => {
              const focusedElement = document.activeElement;

              if (
                focusedElement instanceof Node &&
                desktopWerkgebiedenRef.current?.contains(focusedElement)
              ) {
                return;
              }

              setWbOpen(false);
            }}
            onFocusCapture={() => setWbOpen(true)}
            onBlurCapture={(event) => {
              const nextTarget = event.relatedTarget;

              if (
                nextTarget instanceof Node &&
                event.currentTarget.contains(nextTarget)
              ) {
                return;
              }

              if (!event.currentTarget.matches(":hover")) {
                setWbOpen(false);
              }
            }}
            onKeyDown={handleDesktopWerkgebiedenKeyDown}
          >
            <Link
              ref={desktopWerkgebiedenLinkRef}
              href="/werkgebieden"
              aria-expanded={wbOpen}
              aria-controls="desktop-work-areas"
              aria-current={inWerkgebied ? "page" : undefined}
              className={`${linkColor(inWerkgebied)} flex items-center gap-2`}
            >
              Werkgebieden

              <svg
                width="12"
                height="12"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className={`transition-transform duration-300 ${
                  wbOpen ? "rotate-180" : ""
                }`}
                aria-hidden="true"
              >
                <path d="m6 9 6 6 6-6" />
              </svg>
            </Link>

            {wbOpen && (
              <div
                id="desktop-work-areas"
                className="absolute left-1/2 top-full w-72 -translate-x-1/2 pt-5"
              >
                <ul className="overflow-hidden rounded-2xl border border-espresso/5 bg-white p-2 shadow-[0_18px_50px_rgba(62,43,34,0.16)]">
                  {werkgebieden.map((gebied) => (
                    <li key={gebied.href}>
                      <Link
                        href={gebied.href}
                        aria-current={
                          pathname === gebied.href ? "page" : undefined
                        }
                        className={`block rounded-xl px-4 py-3 text-sm transition-colors ${
                          pathname === gebied.href
                            ? "bg-cream font-semibold text-terracotta"
                            : "text-espresso hover:bg-cream hover:text-terracotta"
                        }`}
                      >
                        Kraamzorg {gebied.label}
                      </Link>
                    </li>
                  ))}

                  <li className="mt-1 border-t border-espresso/10 pt-2">
                    <Link
                      href="/werkgebieden"
                      aria-current={
                        pathname === "/werkgebieden" ? "page" : undefined
                      }
                      className="block rounded-xl px-4 py-3 text-sm font-semibold text-terracotta transition-colors hover:bg-cream"
                    >
                      Bekijk alle werkgebieden →
                    </Link>
                  </li>
                </ul>
              </div>
            )}
          </li>

          {links.slice(2).map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                aria-current={pathname === link.href ? "page" : undefined}
                className={linkColor(pathname.startsWith(link.href))}
              >
                {link.label}
              </Link>
            </li>
          ))}

          <li className="pl-1">
            <a
              href={AANMELD_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary !rounded-full !px-6 !py-3 text-[11px] font-semibold uppercase tracking-[0.12em] shadow-[0_5px_18px_rgba(192,138,91,0.2)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg"
            >
              Meld je aan
            </a>
          </li>
        </ul>

        {/* Mobiele menuknop */}
        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          aria-expanded={open}
          aria-controls="mobile-navigation"
          aria-label={open ? "Menu sluiten" : "Menu openen"}
          className={`relative z-10 flex h-11 w-11 items-center justify-center rounded-full transition-colors duration-300 hover:bg-terracotta/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-terracotta lg:hidden ${
            lightHeader ? "text-espresso" : "text-white"
          }`}
        >
          <svg
            width="25"
            height="25"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            aria-hidden="true"
          >
            {open ? (
              <path d="M6 6l12 12M18 6L6 18" />
            ) : (
              <path d="M4 7h16M4 12h16M4 17h16" />
            )}
          </svg>
        </button>
      </nav>

      {/* Mobiele navigatie */}
      <div
        id="mobile-navigation"
        className={`overflow-hidden border-t border-espresso/[0.06] bg-sand/98 backdrop-blur-xl transition-all duration-300 lg:hidden ${
          open
            ? "max-h-[85vh] opacity-100"
            : "pointer-events-none max-h-0 opacity-0"
        }`}
        aria-hidden={!open}
      >
        <div className="container-site max-h-[85vh] overflow-y-auto py-5">
          <ul className="flex flex-col gap-1">
            {links.slice(0, 2).map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  tabIndex={open ? 0 : -1}
                  aria-current={pathname === link.href ? "page" : undefined}
                  className={mobileLinkColor(pathname === link.href)}
                >
                  {link.label}
                </Link>
              </li>
            ))}

            <li>
              <button
                type="button"
                onClick={() => setWbOpen((value) => !value)}
                aria-expanded={wbOpen}
                aria-controls="mobile-work-areas"
                tabIndex={open ? 0 : -1}
                className="flex w-full items-center justify-between rounded-xl px-4 py-3 text-left font-serif text-lg text-espresso transition-colors hover:bg-cream focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-terracotta"
              >
                Werkgebieden

                <svg
                  width="15"
                  height="15"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className={`transition-transform duration-300 ${
                    wbOpen ? "rotate-180" : ""
                  }`}
                  aria-hidden="true"
                >
                  <path d="m6 9 6 6 6-6" />
                </svg>
              </button>

              <div
                id="mobile-work-areas"
                className={`grid transition-all duration-300 ${
                  wbOpen
                    ? "grid-rows-[1fr] opacity-100"
                    : "grid-rows-[0fr] opacity-0"
                }`}
                aria-hidden={!wbOpen}
              >
                <ul className="ml-4 min-h-0 overflow-hidden border-l border-terracotta/20 py-1 pl-3">
                  {werkgebieden.map((gebied) => (
                    <li key={gebied.href}>
                      <Link
                        href={gebied.href}
                        tabIndex={open && wbOpen ? 0 : -1}
                        aria-current={
                          pathname === gebied.href ? "page" : undefined
                        }
                        className={`block rounded-lg px-3 py-2.5 text-sm transition-colors ${
                          pathname === gebied.href
                            ? "font-semibold text-terracotta"
                            : "text-espresso/80 hover:bg-cream hover:text-terracotta"
                        }`}
                      >
                        Kraamzorg {gebied.label}
                      </Link>
                    </li>
                  ))}

                  <li className="mt-1 border-t border-espresso/10 pt-1">
                    <Link
                      href="/werkgebieden"
                      tabIndex={open && wbOpen ? 0 : -1}
                      aria-current={
                        pathname === "/werkgebieden" ? "page" : undefined
                      }
                      className="block rounded-lg px-3 py-2.5 text-sm font-semibold text-terracotta hover:bg-cream"
                    >
                      Bekijk alle werkgebieden →
                    </Link>
                  </li>
                </ul>
              </div>
            </li>

            {links.slice(2).map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  tabIndex={open ? 0 : -1}
                  aria-current={pathname === link.href ? "page" : undefined}
                  className={mobileLinkColor(
                    pathname.startsWith(link.href),
                  )}
                >
                  {link.label}
                </Link>
              </li>
            ))}

            <li className="pt-4">
              <a
                href={AANMELD_URL}
                target="_blank"
                rel="noopener noreferrer"
                tabIndex={open ? 0 : -1}
                className="btn-primary flex w-full items-center justify-center !rounded-full !py-4 text-xs font-semibold uppercase tracking-[0.14em]"
              >
                Kraamzorg aanvragen
              </a>
            </li>
          </ul>
        </div>
      </div>
    </header>
  );
}
