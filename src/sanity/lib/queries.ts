import { defineQuery } from "next-sanity";

const eventFields = /* groq */ `
  _id,
  title,
  label,
  dateStart,
  dateEnd,
  orario,
  luogo,
  posti,
  ctaLabel,
  url,
  featured,
  ordine,
  tono
`;

export const HOME_EVENTS_QUERY = defineQuery(/* groq */ `
  *[_type == "event"] | order(dateStart desc, ordine asc)[0...2]{
    _id,
    title,
    label,
    dateStart,
    tono
  }
`);

export const EVENTS_QUERY = defineQuery(/* groq */ `
  *[_type == "event" && featured == true] | order(ordine asc, dateStart desc)[0...3]{
    ${eventFields}
  }
`);

export const CALENDAR_QUERY = defineQuery(/* groq */ `
  *[_type == "event"] | order(dateStart desc)[0...20]{
    ${eventFields}
  }
`);

export const PROMOTIONS_QUERY = defineQuery(/* groq */ `
  *[_type == "promotion"] | order(inEvidenza desc, validFrom desc)[0...20]{
    _id,
    title,
    brand,
    sconto,
    validFrom,
    validTo,
    descrizione,
    url,
    inEvidenza,
    categoria,
    tono,
    ordine
  }
`);
