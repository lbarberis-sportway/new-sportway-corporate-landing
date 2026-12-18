import type { FeaturedEvent } from "@/components/motion/EventsPinned";
import type { CALENDAR_QUERY_RESULT, PROMOTIONS_QUERY_RESULT } from "@/sanity.types";

type EventDoc = CALENDAR_QUERY_RESULT[number];
type PromoDoc = PROMOTIONS_QUERY_RESULT[number];

const toni = {
  scuro: { bg: "#1E2735", fg: "#ffffff" },
  accento: { bg: "#ED1C24", fg: "#ffffff" },
  chiaro: { bg: "#D5DBE4", fg: "#1E2735" },
  bianco: { bg: "#ffffff", fg: "#1E2735" },
} as const;

export function coloriTono(tono?: string | null) {
  return toni[(tono ?? "scuro") as keyof typeof toni] ?? toni.scuro;
}

const fmt = (data?: string | null) => {
  if (!data) return "Da definire";
  const [anno, mese, giorno] = data.split("-");
  return `${giorno}/${mese}/${anno}`;
};

const fmtIntervallo = (inizio?: string | null, fine?: string | null) => {
  if (!inizio) return "Da definire";
  if (!fine || fine === inizio) return fmt(inizio);
  const [anno1, mese1, giorno1] = inizio.split("-");
  const [anno2, mese2, giorno2] = fine.split("-");
  return anno1 === anno2
    ? `${giorno1}/${mese1} – ${giorno2}/${mese2}/${anno2}`
    : `${fmt(inizio)} – ${fmt(fine)}`;
};

export function eventoInEvidenza(e: EventDoc): FeaturedEvent {
  const { bg, fg } = coloriTono(e.tono);
  return {
    label: e.label || "Evento",
    title: [e.title ?? ""],
    cta: e.ctaLabel || "Scopri di più",
    data: `${fmtIntervallo(e.dateStart, e.dateEnd)}${e.orario ? ` · ${e.orario}` : ""}`,
    luogo: e.luogo || "Da definire",
    posti: e.posti || "Informazioni in negozio",
    bg,
    fg,
  };
}

export function rigaCalendario(e: EventDoc) {
  return {
    _id: e._id,
    data: fmtIntervallo(e.dateStart, e.dateEnd),
    title: e.title ?? "Senza titolo",
    luogo: e.luogo || "",
    href: e.url || "/eventi",
  };
}

const validita = (da?: string | null, a?: string | null) => {
  if (da && a) return `Dal ${fmt(da)} al ${fmt(a)}`;
  if (a) return `Fino al ${fmt(a)}`;
  if (da) return `Dal ${fmt(da)}`;
  return "In corso";
};

export function promoCard(p: PromoDoc) {
  const { bg, fg } = coloriTono(p.tono);
  return {
    _id: p._id,
    brand: p.brand,
    pct: p.sconto || "-",
    title: p.title,
    validita: validita(p.validFrom, p.validTo),
    href: p.url || "/promozioni",
    bg,
    fg,
    big: Boolean(p.inEvidenza),
  };
}
