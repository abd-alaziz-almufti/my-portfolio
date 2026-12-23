"use client";

import { useSyncExternalStore } from "react";

const ZONE = "Asia/Gaza";

function subscribe(onChange: () => void) {
  const id = setInterval(onChange, 15_000);
  return () => clearInterval(id);
}

function read(locale: string) {
  const now = new Date();
  const time = new Intl.DateTimeFormat(locale, { hour: "numeric", minute: "2-digit", timeZone: ZONE }).format(now);
  const offset = new Intl.DateTimeFormat("en-US", { timeZone: ZONE, timeZoneName: "shortOffset" })
    .formatToParts(now)
    .find((part) => part.type === "timeZoneName")?.value;
  return `${time}|${offset ?? ""}`;
}

/** The time where I work, so a remote client knows when to expect an answer. */
export default function LocalTime({ label, lang }: { label: string; lang: "en" | "ar" }) {
  // Latin digits in Arabic too, to match the rest of the page.
  const locale = lang === "ar" ? "ar-u-nu-latn" : "en-US";
  // Empty on the server: the time only exists in the visitor's browser.
  const value = useSyncExternalStore(
    subscribe,
    () => read(locale),
    () => "",
  );
  const [time, offset] = value.split("|");

  return (
    <p className="flex min-h-6 items-center gap-2.5 text-sm text-white/65">
      {time && (
        <>
          <span className="live-dot" aria-hidden="true" />
          <span>
            {label}: <span className="font-semibold text-white">{time}</span> <span dir="ltr">({offset})</span>
          </span>
        </>
      )}
    </p>
  );
}
