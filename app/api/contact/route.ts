import { NextResponse } from "next/server";
import { Resend } from "resend";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const SITE_URL = "https://cindyskraamzorg.nl";
const FROM_EMAIL = "Cindy's Kraamzorg <info@cindyskraamzorg.nl>";
const TO_EMAIL = "info@cindyskraamzorg.nl";

const bevallingOpties = [
  "Ziekenhuis (medische indicatie)",
  "Ziekenhuis (poliklinisch)",
  "Thuisbevalling",
] as const;

const gevondenOpties = [
  "Google",
  "Familie en/of vrienden",
  "Anders",
] as const;

type ContactData = {
  naam: string;
  telefoon: string;
  email: string;
  postcode_woonplaats: string;
  bevalling: string;
  baby_verwacht_op: string;
  verloskundige: string;
  zorgverzekeraar: string;
  hoe_gevonden: string;
  bericht: string;
  website: string;
};

function cleanString(value: unknown, maxLength: number): string {
  if (typeof value !== "string") return "";

  return value
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "")
    .trim()
    .slice(0, maxLength);
}

function escapeHtml(value: string): string {
  return value.replace(/[&<>"']/g, (character) => {
    const entities: Record<string, string> = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    };

    return entities[character];
  });
}

function formatDate(value: string): string {
  const [year, month, day] = value.split("-");
  return `${day}-${month}-${year}`;
}

function isValidDate(value: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;

  const [year, month, day] = value.split("-").map(Number);
  const date = new Date(Date.UTC(year, month - 1, day));

  return (
    date.getUTCFullYear() === year &&
    date.getUTCMonth() === month - 1 &&
    date.getUTCDate() === day
  );
}

function isValidEmail(value: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

function parseContactData(body: unknown): ContactData | null {
  if (!body || typeof body !== "object" || Array.isArray(body)) {
    return null;
  }

  const input = body as Record<string, unknown>;

  return {
    naam: cleanString(input.naam, 120),
    telefoon: cleanString(input.telefoon, 40),
    email: cleanString(input.email, 254).toLowerCase(),
    postcode_woonplaats: cleanString(input.postcode_woonplaats, 160),
    bevalling: cleanString(input.bevalling, 100),
    baby_verwacht_op: cleanString(input.baby_verwacht_op, 10),
    verloskundige: cleanString(input.verloskundige, 120),
    zorgverzekeraar: cleanString(input.zorgverzekeraar, 120),
    hoe_gevonden: cleanString(input.hoe_gevonden, 80),
    bericht: cleanString(input.bericht, 5000),
    website: cleanString(input.website, 200),
  };
}

function validateContactData(data: ContactData): string | null {
  if (!data.naam) return "Vul uw naam in.";

  if (!data.email || !isValidEmail(data.email)) {
    return "Vul een geldig e-mailadres in.";
  }

  if (!data.postcode_woonplaats) {
    return "Vul uw postcode en woonplaats in.";
  }

  if (
    !bevallingOpties.includes(
      data.bevalling as (typeof bevallingOpties)[number],
    )
  ) {
    return "Selecteer een geldige bevallingsoptie.";
  }

  if (!isValidDate(data.baby_verwacht_op)) {
    return "Vul een geldige uitgerekende datum in.";
  }

  if (
    data.hoe_gevonden &&
    !gevondenOpties.includes(
      data.hoe_gevonden as (typeof gevondenOpties)[number],
    )
  ) {
    return "Selecteer een geldige optie bij hoe u ons gevonden heeft.";
  }

  return null;
}

function emailRow(label: string, value: string): string {
  const safeValue = escapeHtml(value || "Niet ingevuld");

  return `
    <tr>
      <td style="padding:12px 14px;border-bottom:1px solid #E8C4B8;color:#6B4F3A;font-size:13px;font-weight:600;width:38%;vertical-align:top;">
        ${escapeHtml(label)}
      </td>
      <td style="padding:12px 14px;border-bottom:1px solid #E8C4B8;color:#2B2B2B;font-size:14px;line-height:1.6;vertical-align:top;white-space:pre-wrap;">
        ${safeValue}
      </td>
    </tr>
  `;
}

function emailShell(content: string, preheader: string): string {
  return `
    <!doctype html>
    <html lang="nl">
      <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width,initial-scale=1">
        <meta name="color-scheme" content="light">
        <meta name="supported-color-schemes" content="light">
        <title>Cindy's Kraamzorg</title>
      </head>
      <body style="margin:0;padding:0;background-color:#FAF6F0;font-family:Arial,Helvetica,sans-serif;color:#2B2B2B;">
        <div style="display:none;max-height:0;overflow:hidden;opacity:0;color:transparent;">
          ${escapeHtml(preheader)}
        </div>
        <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" style="background-color:#FAF6F0;">
          <tr>
            <td align="center" style="padding:32px 16px;">
              <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="600" style="width:100%;max-width:600px;background-color:#FFFFFF;border-radius:14px;overflow:hidden;">
                <tr>
                  <td style="background-color:#3E2B22;padding:30px 28px;text-align:center;">
                    <p style="margin:0;color:#E8C4B8;font-family:Georgia,'Times New Roman',serif;font-size:25px;line-height:1.3;">
                      Cindy's Kraamzorg
                    </p>
                    <p style="margin:8px 0 0;color:#F3EBDD;font-size:11px;letter-spacing:2px;text-transform:uppercase;">
                      Persoonlijke zorg, met aandacht
                    </p>
                  </td>
                </tr>
                <tr>
                  <td style="padding:30px 26px 34px;">
                    ${content}
                  </td>
                </tr>
                <tr>
                  <td style="padding:22px 26px;background-color:#F3EBDD;text-align:center;">
                    <p style="margin:0 0 7px;color:#3E2B22;font-family:Georgia,'Times New Roman',serif;font-size:16px;">
                      Cindy's Kraamzorg
                    </p>
                    <p style="margin:0;color:#6B4F3A;font-size:12px;line-height:1.8;">
                      Hellevoetsluis · Brielle · Oostvoorne · Spijkenisse
                    </p>
                    <p style="margin:10px 0 0;font-size:12px;line-height:1.8;">
                      <a href="${SITE_URL}/" style="color:#A9713F;text-decoration:underline;">cindyskraamzorg.nl</a>
                      &nbsp;·&nbsp;
                      <a href="mailto:info@cindyskraamzorg.nl" style="color:#A9713F;text-decoration:underline;">info@cindyskraamzorg.nl</a>
                    </p>
                  </td>
                </tr>
              </table>
              <p style="margin:18px 0 0;color:#6B4F3A;font-size:11px;text-align:center;line-height:1.6;">
                Dit bericht is automatisch verstuurd via de website van Cindy's Kraamzorg.
              </p>
            </td>
          </tr>
        </table>
      </body>
    </html>
  `;
}

function createAdminEmail(data: ContactData): {
  html: string;
  text: string;
} {
  const rows = [
    ["Naam", data.naam],
    ["E-mailadres", data.email],
    ["Telefoonnummer", data.telefoon],
    ["Postcode en woonplaats", data.postcode_woonplaats],
    ["Bevalling", data.bevalling],
    ["Baby verwacht op", formatDate(data.baby_verwacht_op)],
    ["Verloskundige", data.verloskundige],
    ["Zorgverzekeraar", data.zorgverzekeraar],
    ["Hoe gevonden", data.hoe_gevonden],
    ["Bericht", data.bericht],
  ] as const;

  const htmlRows = rows
    .map(([label, value]) => emailRow(label, value))
    .join("");

  const html = emailShell(
    `
      <p style="margin:0 0 8px;color:#A9713F;font-size:11px;font-weight:700;letter-spacing:2px;text-transform:uppercase;">
        Nieuwe websiteaanvraag
      </p>
      <h1 style="margin:0 0 12px;color:#3E2B22;font-family:Georgia,'Times New Roman',serif;font-size:27px;font-weight:400;line-height:1.3;">
        Nieuwe kraamzorgaanvraag
      </h1>
      <p style="margin:0 0 24px;color:#6B4F3A;font-size:14px;line-height:1.7;">
        Er is een nieuwe aanvraag binnengekomen via het contactformulier op de website.
      </p>
      <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" style="border-collapse:collapse;background-color:#FAF6F0;">
        ${htmlRows}
      </table>
      <p style="margin:24px 0 0;color:#6B4F3A;font-size:13px;line-height:1.7;">
        U kunt rechtstreeks reageren op deze aanvraag door deze e-mail te beantwoorden.
      </p>
    `,
    `Nieuwe kraamzorgaanvraag van ${data.naam}`,
  );

  const text = [
    "CINDY'S KRAAMZORG – NIEUWE AANVRAAG",
    "",
    "Er is een nieuwe aanvraag ontvangen via de website.",
    "",
    ...rows.map(([label, value]) => `${label}: ${value || "Niet ingevuld"}`),
    "",
    "Reageren kan rechtstreeks op het e-mailadres van de aanvrager.",
  ].join("\n");

  return { html, text };
}

function createConfirmationEmail(data: ContactData): {
  html: string;
  text: string;
} {
  const safeName = escapeHtml(data.naam);

  const html = emailShell(
    `
      <p style="margin:0 0 8px;color:#A9713F;font-size:11px;font-weight:700;letter-spacing:2px;text-transform:uppercase;">
        Bedankt voor uw bericht
      </p>
      <h1 style="margin:0 0 18px;color:#3E2B22;font-family:Georgia,'Times New Roman',serif;font-size:28px;font-weight:400;line-height:1.3;">
        Dank u wel, ${safeName}.
      </h1>
      <p style="margin:0 0 16px;color:#2B2B2B;font-size:15px;line-height:1.8;">
        Hartelijk dank voor uw aanvraag bij Cindy's Kraamzorg. Uw bericht en gegevens zijn goed ontvangen.
      </p>
      <p style="margin:0 0 22px;color:#2B2B2B;font-size:15px;line-height:1.8;">
        Cindy neemt binnen 24 uur contact met u op om uw aanvraag persoonlijk te bespreken.
      </p>
      <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" style="background-color:#FAF6F0;border-left:3px solid #C08A5B;">
        <tr>
          <td style="padding:17px 18px;">
            <p style="margin:0 0 6px;color:#3E2B22;font-family:Georgia,'Times New Roman',serif;font-size:17px;">
              Heeft u in de tussentijd een vraag?
            </p>
            <p style="margin:0;color:#6B4F3A;font-size:14px;line-height:1.7;">
              U kunt Cindy bereiken via
              <a href="tel:+31610890534" style="color:#A9713F;text-decoration:underline;">06 - 10 89 05 34</a>
              of door te antwoorden op deze e-mail.
            </p>
          </td>
        </tr>
      </table>
      <p style="margin:25px 0 0;color:#3E2B22;font-family:Georgia,'Times New Roman',serif;font-size:18px;line-height:1.6;">
        Hartelijke groet,<br>
        Cindy<br>
        <span style="color:#6B4F3A;font-family:Arial,Helvetica,sans-serif;font-size:13px;">Cindy's Kraamzorg</span>
      </p>
    `,
    "Uw aanvraag bij Cindy's Kraamzorg is goed ontvangen.",
  );

  const text = [
    `Beste ${data.naam},`,
    "",
    "Hartelijk dank voor uw aanvraag bij Cindy's Kraamzorg.",
    "Uw bericht en gegevens zijn goed ontvangen.",
    "",
    "Cindy neemt binnen 24 uur contact met u op om uw aanvraag persoonlijk te bespreken.",
    "",
    "Heeft u in de tussentijd een vraag? U kunt Cindy bereiken via 06 - 10 89 05 34 of antwoorden op deze e-mail.",
    "",
    "Hartelijke groet,",
    "Cindy",
    "Cindy's Kraamzorg",
    `${SITE_URL}/`,
  ].join("\n");

  return { html, text };
}

export async function POST(request: Request) {
  try {
    const apiKey = process.env.RESEND_API_KEY?.trim();

    if (!apiKey || !apiKey.startsWith("re_") || /\s/.test(apiKey)) {
      console.error(
        "CONTACT API: RESEND_API_KEY ontbreekt of heeft een ongeldig formaat.",
      );

      return NextResponse.json(
        {
          success: false,
          message: "De e-mailservice is tijdelijk niet beschikbaar.",
        },
        { status: 503 },
      );
    }

    let body: unknown;

    try {
      body = await request.json();
    } catch {
      return NextResponse.json(
        { success: false, message: "Ongeldige aanvraag." },
        { status: 400 },
      );
    }

    const data = parseContactData(body);

    if (!data) {
      return NextResponse.json(
        { success: false, message: "Ongeldige aanvraaggegevens." },
        { status: 400 },
      );
    }

    // Honeypot: bots receive a neutral success response without sending email.
    if (data.website) {
      return NextResponse.json({ success: true });
    }

    const validationError = validateContactData(data);

    if (validationError) {
      return NextResponse.json(
        { success: false, message: validationError },
        { status: 400 },
      );
    }

    const resend = new Resend(apiKey);
    const adminEmail = createAdminEmail(data);

    const adminResult = await resend.emails.send({
      from: FROM_EMAIL,
      to: [TO_EMAIL],
      replyTo: data.email,
      subject: `Nieuwe kraamzorgaanvraag via de website | ${data.naam}`,
      html: adminEmail.html,
      text: adminEmail.text,
    });

    if (adminResult.error) {
      console.error("CONTACT API: interne aanvraagmail mislukt.", {
        name: adminResult.error.name,
        statusCode: adminResult.error.statusCode,
      });

      return NextResponse.json(
        {
          success: false,
          message: "De aanvraag kon niet worden verzonden. Probeer het later opnieuw.",
        },
        { status: 502 },
      );
    }

    const confirmationEmail = createConfirmationEmail(data);

    try {
      const confirmationResult = await resend.emails.send({
        from: FROM_EMAIL,
        to: [data.email],
        replyTo: TO_EMAIL,
        subject: "Uw aanvraag bij Cindy's Kraamzorg is ontvangen",
        html: confirmationEmail.html,
        text: confirmationEmail.text,
      });

      if (confirmationResult.error) {
        console.error(
          "CONTACT API: bevestigingsmail kon niet worden verstuurd.",
          {
            name: confirmationResult.error.name,
            statusCode: confirmationResult.error.statusCode,
          },
        );
      }
    } catch (error) {
      console.error(
        "CONTACT API: onverwachte fout bij bevestigingsmail.",
        {
          name: error instanceof Error ? error.name : "UnknownError",
        },
      );
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("CONTACT API: onverwachte fout bij aanvraagverwerking.", {
      name: error instanceof Error ? error.name : "UnknownError",
    });

    return NextResponse.json(
      {
        success: false,
        message: "Er ging iets mis bij het verwerken van uw aanvraag.",
      },
      { status: 500 },
    );
  }
}