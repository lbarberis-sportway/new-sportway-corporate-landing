import type { Metadata } from "next";
import { Hero } from "@/components/Hero";
import { Button } from "@/components/ui/Button";
import { EventsPinned, type FeaturedEvent } from "@/components/motion/EventsPinned";
import { sanityFetch } from "@/sanity/lib/fetch";
import { CALENDAR_QUERY, EVENTS_QUERY } from "@/sanity/lib/queries";
import { eventoInEvidenza, rigaCalendario } from "@/sanity/lib/mappe";

export const metadata: Metadata = {
  title: "Eventi",
  description: "Tour e giornate con i marchi e con lo staff Sportway. Riserva il tuo posto.",
};

export default async function EventiPage() {
  const [eventi, calendario] = await Promise.all([
    sanityFetch({ query: EVENTS_QUERY, tags: ["eventi"] }),
    sanityFetch({ query: CALENDAR_QUERY, tags: ["eventi"] }),
  ]);

  const eventiInEvidenza: FeaturedEvent[] = eventi.map(eventoInEvidenza);
  const righe = calendario.map(rigaCalendario);

  return (
    <main>
      <Hero
        title={["In", "programma."]}
        description="Tour e giornate con i marchi e con lo staff Sportway. Riserva il tuo posto."
      />

      {/* Eventi in evidenza — pinned orizzontale con barra di avanzamento */}
      <EventsPinned events={eventiInEvidenza} />

      {/* Calendario */}
      <section className="px-5 py-20 md:px-14 md:py-[110px] md:pb-30">
        <h2 className="dp mb-10 text-[clamp(56px,14vw,160px)] md:mb-14 md:text-[clamp(80px,11vw,160px)]">Calendario</h2>
        <div className="border-t-[1.5px] border-lake">
          {righe.length === 0 && <p className="py-8 text-lg text-steel">Nessun evento in programma.</p>}
          {righe.map((e) => (
            <a key={e._id} href={e.href} target="_blank" rel="noopener noreferrer" className="group grid items-baseline justify-between gap-3 border-b-[1.5px] border-lake py-6 md:grid-cols-[120px_1fr_auto] md:gap-4">
              <span>{e.data}</span>
              <span className="dp text-[clamp(26px,6vw,56px)] transition-colors duration-200 group-hover:text-accent md:text-[clamp(30px,4vw,56px)]">{e.title}</span>
              <span className="text-steel">{e.luogo}</span>
            </a>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="grid items-end gap-8 bg-lake px-5 py-20 text-white md:grid-cols-2 md:gap-14 md:px-14 md:py-30">
        <h2 className="dp text-[clamp(44px,10vw,130px)] md:text-[clamp(70px,9vw,130px)]">Resta aggiornato.</h2>
        <div>
          <p className="mb-7 text-[18px] leading-[1.4] text-pass md:text-[21px]">
            Promozioni ed eventi, prima degli altri. Per informazioni sugli eventi
            scrivi a assistenza@sportway.net.
          </p>
          <div className="flex flex-wrap gap-3">
            <Button href="/promozioni">Iscriviti alla newsletter</Button>
            <Button href="/negozi" variant="ghost">Vedi i negozi</Button>
          </div>
        </div>
      </section>
    </main>
  );
}
