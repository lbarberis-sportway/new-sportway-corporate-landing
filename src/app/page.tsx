import { Hero } from "@/components/Hero";
import { Button } from "@/components/ui/Button";
import { StagePinned, type StageSlide } from "@/components/motion/StagePinned";
import { WordReveal } from "@/components/motion/WordReveal";
import { StickyCards, type StickyCard } from "@/components/motion/StickyCards";
import { SlideIn } from "@/components/motion/SlideIn";
import { negozi } from "@/content/negozi";
import { sanityFetch } from "@/sanity/lib/fetch";
import { HOME_EVENTS_QUERY } from "@/sanity/lib/queries";
import { coloriTono } from "@/sanity/lib/mappe";

const reparti: StageSlide[] = [
  { title: "Montagna", text: "Sci, alpinismo e freeride. Attrezzatura tecnica e sicurezza, con Ortovox.", bg: "#2F3A4B", fg: "#ffffff" },
  { title: "Ciclismo", text: "Abbigliamento tecnico e accessori per strada, gravel e ogni uscita.", bg: "#ED1C24", fg: "#ffffff" },
  { title: "Tennis", text: "Racchette, corde e abbigliamento, con il circuito Head.", bg: "#D5DBE4", fg: "#1E2735" },
  { title: "Running", text: "Scarpe scelte sul tuo passo, non sul catalogo.", bg: "#4B5A72", fg: "#ffffff" },
  { title: "Urban", text: "Sportwear dei migliori marchi, per la città.", bg: "#F3F4F6", fg: "#1E2735" },
];

const sottotitolo = (id: string) => {
  const n = negozi.find((x) => x.id === id);
  if (!n) return "";
  return `${n.indirizzo[0].replace(/,$/, "")} · ${n.orari[n.orari.length - 1]}`;
};

const stores: StickyCard[] = [
  {
    tag: "Megastore", title: "Gravellona Toce", sub: sottotitolo("gravellona"), href: "/negozi#gravellona",
    bg: "#1E2735", fg: "#ffffff", tagColor: "#D5DBE4", subColor: "#D5DBE4",
  },
  {
    tag: "Megastore", title: "Novara Pernate", sub: sottotitolo("novara"), href: "/negozi#novara",
    bg: "#ED1C24", fg: "#ffffff", tagColor: "#ffffff", subColor: "#ffffff",
  },
  {
    tag: "Megastore", title: "Doccio", sub: sottotitolo("doccio"), href: "/negozi#doccio",
    bg: "#D5DBE4", fg: "#1E2735", tagColor: "#1E2735", subColor: "#1E2735",
  },
];

export default async function HomePage() {
  // Ultimi 2 eventi per data: il tag "eventi" viene invalidato dal webhook Sanity.
  const eventiHome = await sanityFetch({ query: HOME_EVENTS_QUERY, tags: ["eventi"] });

  return (
    <main>
      <Hero
        title={["Vivi", "lo Sport."]}
        description="Oltre 8.000 metri quadrati tra Piemonte e Novarese, dalla prima uscita alla gara."
        actions={
          <>
            <Button href="/negozi" color="#4b5a72">
              Trova il tuo negozio
            </Button>
            <Button href="#reparti" variant="ghost">
              Scegli lo sport
            </Button>
          </>
        }
      />

      {/* Reparti — sezione pinned con crossfade guidato dallo scroll */}
      <StagePinned slides={reparti} label="I reparti Sportway" id="reparti" />

      {/* Staff — reveal parola per parola */}
      <section className="px-5 pt-28 pb-24 md:px-14 md:pt-44 md:pb-36">
        <WordReveal
          text="Lo staff pratica gli sport che vende. Per questo sa consigliarti l’attrezzatura giusta, dalla prima uscita alla centesima."
          className="max-w-[1120px] text-[clamp(32px,6.5vw,76px)] font-semibold leading-[1.08] [letter-spacing:-0.025em] md:text-[clamp(40px,5.4vw,76px)]"
        />
        <div className="mt-20 grid gap-10 border-t-[1.5px] border-lake pt-9 md:mt-28 md:grid-cols-3">
          <div><b className="dp block text-[clamp(88px,20vw,150px)] leading-[0.85] md:text-[150px]">3</b></div>
          <div><b className="dp block text-[clamp(88px,20vw,150px)] leading-[0.85] md:text-[150px]">8.000</b><span className="text-base text-steel md:text-lg">Metri quadrati di articoli sportivi</span></div>
          <div><b className="dp block text-[clamp(88px,20vw,150px)] leading-[0.85] md:text-[150px]">6</b><span className="text-base text-steel md:text-lg">Punti vendita, dal kids all’urban e al 210 Lounge</span></div>
        </div>
      </section>

      {/* Negozi — sticky deck */}
      <section className="px-5 pt-8 pb-20 md:px-14 md:pb-24">
        <h2 className="dp mb-12 text-[clamp(56px,14vw,190px)] md:mb-16 md:text-[clamp(90px,13vw,190px)]">
          Vieni a<br />trovarci
        </h2>
        <StickyCards cards={stores} />
      </section>

      {/* Eventi — ultimi 2 per data, entrata laterale ±12vw */}
      {eventiHome.length > 0 && (
        <section className="grid md:grid-cols-2">
          {eventiHome.map((e, i) => {
            const { bg, fg } = coloriTono(e.tono);
            return (
              <SlideIn
                key={e._id}
                direction={i % 2 === 0 ? "left" : "right"}
                style={{ backgroundColor: bg, color: fg }}
              >
                <a href="/eventi" className="flex h-full flex-col justify-between p-7 md:h-[560px] md:p-14">
                  <span className="text-[17px] md:text-[19px]">{e.label || "Evento"}</span>
                  <div>
                    <h3 className="dp text-[clamp(40px,9vw,112px)] md:text-[clamp(60px,8vw,112px)]">{e.title ?? "Evento"}</h3>
                    <p className="mt-5 text-[17px] md:mt-6 md:text-[19px]">Scopri date e regolamento.</p>
                  </div>
                </a>
              </SlideIn>
            );
          })}
        </section>
      )}

      {/* Newsletter */}
      <section className="grid items-end gap-10 px-5 py-20 md:grid-cols-2 md:gap-16 md:px-14 md:py-32">
        <h2 className="dp text-[clamp(44px,10vw,128px)] md:text-[clamp(70px,9vw,128px)]">Promozioni ed eventi, prima degli altri.</h2>
        <div>
          <label htmlFor="em" className="mb-2.5 block font-semibold">Indirizzo email</label>
          <div className="flex flex-wrap gap-3">
            <input
              id="em"
              type="email"
              placeholder="nome@email.it"
              className="min-h-13 min-w-0 flex-1 rounded-xl border-[1.5px] border-lake bg-white px-4.5 text-base text-lake"
            />
            <Button>Iscriviti</Button>
          </div>
        </div>
      </section>
    </main>
  );
}
