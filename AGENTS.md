# AGENTS.md – Cindy's Kraamzorg

## Projectstandaard
- Gebruik Next.js 16 App Router en TypeScript strict.
- Behoud bestaande functionaliteit en projectstructuur.
- Gebruik Server Components waar mogelijk.
- Gebruik Client Components uitsluitend wanneer interactie nodig is.
- Lever bij wijzigingen altijd complete vervangende bestanden.

## Design identity
- Brand: Cindy's Kraamzorg.
- Primary: #3E2B22 (espresso).
- Secondary: #6B4F3A (cocoa).
- Accent: #C08A5B (terracotta).
- Accent dark: #A9713F.
- Background: #FAF6F0 (sand).
- Secondary background: #F3EBDD (cream).
- Blush: #E8C4B8.
- Text: #2B2B2B.
- Headings: Playfair Display.
- Body: Inter.
- Geen generieke e-mailtemplates of afwijkende merkkleuren.

## Transactional email
- Gebruik Resend voor transactionele e-mail.
- Gebruik info@cindyskraamzorg.nl als geverifieerde afzender.
- Houd API-keys uitsluitend server-side.
- Gebruik RESEND_API_KEY als omgevingsvariabele.
- Maak professionele HTML- en tekstversies.
- Gebruik Cindy's eigen huisstijl in alle e-mails.
- Valideer en normaliseer formuliergegevens server-side.
- Gebruik veilige HTML-escaping.
- Maak foutafhandeling en logging zonder geheime gegevens.
- Claim nooit dat een e-mail is afgeleverd zonder bevestiging.

## Environment variables – verplichte controle
Voordat uitgebreid wordt gezocht naar een probleem met een externe API:
1. Controleer de exacte naam van de omgevingsvariabele.
2. Controleer dat de waarde uitsluitend de API-key bevat.
3. Controleer dat de volledige sleutel is ingevoerd.
4. Controleer de juiste Vercel-omgeving: Production, Preview of Development.
5. Controleer dat na wijzigingen een nieuwe deployment is uitgevoerd.

Correct in Vercel:
- Name: RESEND_API_KEY
- Value: re_... (uitsluitend de volledige API-key)

Correct in .env.local:
RESEND_API_KEY=re_...

Nooit:
RESEND_API_KEY : re_...
RESEND_API_KEY=RESEND_API_KEY=re_...

Toon of log nooit volledige API-keys.

## Quality assurance
Controleer waar mogelijk:
- ESLint
- TypeScript
- Production build
- Contactformulier
- Beide e-mailstromen
- Mobiele weergave
- Toegankelijkheid
- SEO en metadata

Gebruik geen geforceerde dependency-updates zonder voorafgaande beoordeling.
