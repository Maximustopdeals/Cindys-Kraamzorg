"use client";

import { useState } from "react";

type Status = "idle" | "sending" | "success" | "error";

const bevallingOpties = [
  "Ziekenhuis (medische indicatie)",
  "Ziekenhuis (poliklinisch)",
  "Thuisbevalling",
];

const gevondenOpties = ["Google", "Familie en/of vrienden", "Anders"];

export default function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [errorMessage, setErrorMessage] = useState(
    "Er ging iets mis bij het verzenden. Probeer het opnieuw of bel/app Cindy direct.",
  );

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (status === "sending") return;

    setStatus("sending");
    setErrorMessage(
      "Er ging iets mis bij het verzenden. Probeer het opnieuw of bel/app Cindy direct.",
    );

    const form = e.currentTarget;
    const formData = new FormData(form);

    const payload = {
      naam: String(formData.get("naam") ?? ""),
      telefoon: String(formData.get("telefoon") ?? ""),
      email: String(formData.get("email") ?? ""),
      postcode_woonplaats: String(
        formData.get("postcode_woonplaats") ?? "",
      ),
      bevalling: String(formData.get("bevalling") ?? ""),
      baby_verwacht_op: String(formData.get("baby_verwacht_op") ?? ""),
      verloskundige: String(formData.get("verloskundige") ?? ""),
      zorgverzekeraar: String(formData.get("zorgverzekeraar") ?? ""),
      hoe_gevonden: String(formData.get("hoe_gevonden") ?? ""),
      bericht: String(formData.get("bericht") ?? ""),
      website: String(formData.get("website") ?? ""),
    };

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(payload),
      });

      const result: { success?: boolean; message?: string } =
        await response.json().catch(() => ({}));

      if (!response.ok || !result.success) {
        setErrorMessage(
          result.message ||
            "Er ging iets mis bij het verzenden. Probeer het opnieuw of bel/app Cindy direct.",
        );
        setStatus("error");
        return;
      }

      form.reset();
      setStatus("success");
    } catch {
      setErrorMessage(
        "Er kon geen verbinding worden gemaakt. Controleer uw internetverbinding en probeer het opnieuw.",
      );
      setStatus("error");
    }
  }

  const inputCls =
    "w-full rounded-xl border border-espresso/15 bg-white px-4 py-3 text-ink placeholder:text-ink/40 focus:border-terracotta focus:outline-none focus:ring-2 focus:ring-terracotta/30 transition";

  const labelCls = "mb-1.5 block text-sm font-semibold text-espresso";

  if (status === "success") {
    return (
      <div
        className="card-soft text-center"
        role="status"
        aria-live="polite"
      >
        <p className="h-serif mb-2 text-2xl text-terracotta">
          Bedankt!
        </p>
        <p className="text-ink/70">
          Uw aanvraag is verzonden. Cindy neemt binnen 24 uur contact met u
          op. U ontvangt ook een bevestiging per e-mail.
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-5"
      aria-busy={status === "sending"}
    >
      {/* Verborgen spamveld. Normale bezoekers laten dit leeg. */}
      <div
        className="absolute -left-[10000px] top-auto h-px w-px overflow-hidden"
        aria-hidden="true"
      >
        <label htmlFor="website">Website</label>
        <input
          id="website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
        />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="naam" className={labelCls}>
            Je naam *
          </label>
          <input
            id="naam"
            name="naam"
            type="text"
            required
            maxLength={120}
            autoComplete="name"
            placeholder="Voor- en achternaam"
            className={inputCls}
          />
        </div>

        <div>
          <label htmlFor="telefoon" className={labelCls}>
            Telefoonnummer
          </label>
          <input
            id="telefoon"
            name="telefoon"
            type="tel"
            maxLength={40}
            autoComplete="tel"
            placeholder="06 - 12 34 56 78"
            className={inputCls}
          />
        </div>
      </div>

      <div>
        <label htmlFor="email" className={labelCls}>
          E-mailadres *
        </label>
        <input
          id="email"
          name="email"
          type="email"
          required
          maxLength={254}
          autoComplete="email"
          placeholder="jouw@email.nl"
          className={inputCls}
        />
      </div>

      <div>
        <label htmlFor="postcode-woonplaats" className={labelCls}>
          Postcode en woonplaats *
        </label>
        <input
          id="postcode-woonplaats"
          name="postcode_woonplaats"
          type="text"
          required
          maxLength={160}
          autoComplete="postal-code"
          placeholder="Vul hier uw postcode en woonplaats in"
          className={inputCls}
        />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="bevalling" className={labelCls}>
            Bevalling *
          </label>
          <select
            id="bevalling"
            name="bevalling"
            required
            defaultValue=""
            className={inputCls}
          >
            <option value="" disabled>
              --- Selecteer keuze ---
            </option>
            {bevallingOpties.map((optie) => (
              <option key={optie} value={optie}>
                {optie}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="baby-verwacht" className={labelCls}>
            Baby verwacht op: *
          </label>
          <input
            id="baby-verwacht"
            name="baby_verwacht_op"
            type="date"
            required
            className={inputCls}
          />
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="verloskundige" className={labelCls}>
            Verloskundige (naam):
          </label>
          <input
            id="verloskundige"
            name="verloskundige"
            type="text"
            maxLength={120}
            placeholder="Naam van je verloskundige"
            className={inputCls}
          />
        </div>

        <div>
          <label htmlFor="zorgverzekeraar" className={labelCls}>
            Zorgverzekeraar
          </label>
          <input
            id="zorgverzekeraar"
            name="zorgverzekeraar"
            type="text"
            maxLength={120}
            placeholder="Naam zorgverzekeraar invullen"
            className={inputCls}
          />
        </div>
      </div>

      <fieldset>
        <legend className={labelCls}>
          Hoe heb je mij gevonden?
        </legend>

        <div className="space-y-2">
          {gevondenOpties.map((optie) => (
            <label
              key={optie}
              className="flex cursor-pointer items-center gap-3 rounded-xl border border-espresso/10 bg-white px-4 py-2.5 transition hover:border-terracotta/50"
            >
              <input
                type="radio"
                name="hoe_gevonden"
                value={optie}
                className="h-4 w-4 accent-terracotta"
              />
              <span className="text-sm text-ink/80">
                {optie}
              </span>
            </label>
          ))}
        </div>
      </fieldset>

      <div>
        <label htmlFor="bericht" className={labelCls}>
          Je bericht
        </label>
        <textarea
          id="bericht"
          name="bericht"
          rows={4}
          maxLength={5000}
          placeholder="Vertel kort over je situatie en waar je vragen over hebtâ€¦"
          className={inputCls}
        />
      </div>

      <button
        type="submit"
        disabled={status === "sending"}
        className="btn-primary w-full disabled:cursor-not-allowed disabled:opacity-60"
      >
        {status === "sending" ? "Verzendenâ€¦" : "Verstuur aanvraag"}
      </button>

      {status === "error" && (
        <p
          className="text-sm text-red-700"
          role="alert"
          aria-live="assertive"
        >
          {errorMessage}{" "}
          <a
            href="tel:+31610890534"
            className="font-semibold underline underline-offset-2"
          >
            Bel Cindy
          </a>{" "}
          of neem contact op via WhatsApp.
        </p>
      )}
    </form>
  );
}
