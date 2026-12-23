import { Hero } from "@/components/Hero";
import { Button } from "@/components/ui/Button";
import { Bands } from "@/components/motion/Bands";
import { Entry } from "@/components/motion/Entry";
import { sanityFetch } from "@/sanity/lib/fetch";
import { PROMOTIONS_QUERY } from "@/sanity/lib/queries";
import { promoCard } from "@/sanity/lib/mappe";

export const metadata = {
  title: "Promozioni",
  description: "Sconti sui marchi che vendiamo, in negozio e online. Finché dura la promozione.",
};

const chips = ["Tutte", "Montagna", "Ciclismo", "Tennis", "Running", "Urban"];

export default async function PromozioniPage() {
  const promos = (await sanityFetch({ query: PROMOTIONS_QUERY, tags: ["promozioni"] })).map(promoCard);

  return (
    <main>
      <Hero
        title={["Promozioni."]}
        description="Sconti sui marchi che vendiamo, in negozio e online. Finché dura la promozione."
      />

      {/* Bande scorrevoli guidate dallo scroll */}
      <Bands
        text1="Sconti Occasioni Novità Sconti Occasioni"
        text2="Novità Occasioni Sconti Novità Occasioni"
      />

      {/* In corso */}
      <section className="px-5 py-20 md:px-14 md:py-[110px] md:pb-30">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-6 md:mb-16">
          <h2 className="dp text-[clamp(56px,14vw,160px)] md:text-[clamp(80px,11vw,160px)]">In corso</h2>
          <div className="flex flex-wrap gap-2.5">
            {chips.map((c, i) => (
              <a key={c} href="#" className={`rounded-full px-5 py-2 text-[15px] font-medium ${i === 0 ? "bg-lake text-white" : "bg-white text-lake shadow-[inset_0_0_0_1.5px_#1E2735]"}`}>
                {c}
              </a>
            ))}
          </div>
        </div>
        <div className="grid gap-8 md:grid-cols-3">
          {promos.length === 0 && <p className="text-lg text-steel">Nessuna promozione in corso.</p>}
          {promos.map((p) => (
            <Entry
              key={p._id}
              style={{ backgroundColor: p.bg, color: p.fg }}
              className={p.big ? "md:col-span-2 md:row-span-2 flex min-h-[360px] flex-col justify-between p-7 md:min-h-[420px] md:p-10" : "flex min-h-[240px] flex-col justify-between p-7 md:p-10"}
            >
              <span className="text-base md:text-lg">{p.brand}</span>
              <div>
                <div className="dp text-[clamp(48px,10vw,110px)] md:text-[clamp(60px,7vw,110px)]">{p.pct}</div>
                <h3 className="mt-4 mb-2 text-xl font-semibold leading-[1.15] md:mt-5 md:text-2xl">{p.title}</h3>
                <p className="text-base">{p.validita}</p>
                <a href={p.href} target="_blank" rel="noopener noreferrer" className="mt-4 inline-block font-semibold underline underline-offset-4">Scopri l’offerta</a>
              </div>
            </Entry>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="grid items-end gap-8 bg-lake px-5 py-20 text-white md:grid-cols-2 md:gap-14 md:px-14 md:py-30">
        <h2 className="dp text-[clamp(44px,10vw,130px)] md:text-[clamp(70px,9vw,130px)]">Non perdere le offerte.</h2>
        <div>
          <p className="mb-7 text-[18px] leading-[1.4] text-pass md:text-[21px]">
            Iscriviti alla newsletter e ricevi promozioni ed eventi prima degli altri.
          </p>
          <div className="flex flex-wrap gap-3">
            <Button href="/">Iscriviti alla newsletter</Button>
            <Button href="/negozi" variant="ghost">Vedi i negozi</Button>
          </div>
        </div>
      </section>
    </main>
  );
}
