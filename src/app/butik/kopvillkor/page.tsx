import type { Metadata } from "next";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import { FREE_SHIPPING_FROM, SHIPPING_FEE, SHOP_NAME } from "@/lib/shop";

export const metadata: Metadata = {
  title: "Köpvillkor",
  description: `Köpvillkor, frakt, betalning och ångerrätt för ${SHOP_NAME}.`,
};

// UTKAST: texterna inom [hakparenteser] fylls i när firman är registrerad.
// Villkoren bör granskas (t.ex. mot Konsumentverkets vägledning) före lansering.
const sections = [
  {
    title: "Varorna",
    body: [
      "Alla varor är helt nya och ligger i obruten originalförpackning. Eftersom vi köper in begränsade partier direkt från utlandet och från konstnärsateljéer finns vissa varor bara i ett fåtal exemplar.",
      "Arches-papper säljs endast i hela block, inte som lösa ark.",
    ],
  },
  {
    title: "Priser",
    body: [
      "Alla priser anges i svenska kronor inklusive moms. Inga dolda avgifter tillkommer – fraktkostnaden visas alltid innan du betalar.",
    ],
  },
  {
    title: "Frakt och leverans",
    body: [
      `Beställningar packas omsorgsfullt och skickas spårbart med PostNord inom 1–3 vardagar. Frakten kostar ${SHIPPING_FEE} kr. Handlar du för ${FREE_SHIPPING_FROM} kr eller mer bjuder vi på frakten. Vi skickar inom Sverige.`,
    ],
  },
  {
    title: "Betalning",
    body: [
      "Du betalar med kort eller Swish i kassan. Betalningen hanteras av vår betalpartner Stripe – vi får aldrig ta del av dina kortuppgifter.",
    ],
  },
  {
    title: "Ångerrätt",
    body: [
      "Du har 14 dagars ångerrätt enligt lagen om distansavtal, räknat från den dag du tar emot varan. Meddela oss via e-post inom ångerfristen – använd gärna Konsumentverkets standardformulär för ångerrätt. Skicka sedan tillbaka varan senast 14 dagar efter att du meddelat oss. Du står själv för returfrakten.",
      "Vi betalar tillbaka hela beloppet, inklusive den ursprungliga fraktkostnaden om du ångrar hela köpet, senast 14 dagar efter att vi fått ditt meddelande. Vi får vänta med återbetalningen tills vi har fått tillbaka varan.",
      "Du får undersöka varan på samma sätt som i en butik. Har den hanterats mer än så – till exempel om färgerna har använts eller papperet har målats på – får vi göra avdrag för värdeminskningen.",
    ],
  },
  {
    title: "Reklamation",
    body: [
      "Är en vara felaktig eller har den skadats under transporten har du rätt att reklamera enligt konsumentköplagen. Kontakta oss via e-post när du upptäckt felet, gärna med en bild. Reklamerar du inom två månader är det alltid i rätt tid.",
      "Vi ordnar då en ersättningsvara eller betalar tillbaka, och står för returfrakten.",
    ],
  },
  {
    title: "Personuppgifter",
    body: [
      "Vi använder dina uppgifter enbart för att hantera din beställning och för vår bokföring. Uppgifterna lämnas inte vidare till någon annan än betalpartnern och fraktbolaget.",
    ],
  },
];

const company = [
  { label: "Butik", value: SHOP_NAME },
  { label: "Företag", value: "[Firmanamn], enskild firma" },
  { label: "Org.nr", value: "[XXXXXX-XXXX] · Godkänd för F-skatt" },
  { label: "Momsreg.nr", value: "[SEXXXXXXXXXX01]" },
  { label: "Adress", value: "[Gatuadress, postnummer och ort]" },
  { label: "E-post", value: "[kontakt@exempel.se]" },
  { label: "Telefon", value: "[07X-XXX XX XX]" },
  { label: "Svarstid", value: "Inom 24 timmar på vardagar" },
];

export default function TermsPage() {
  return (
    <section className="mx-auto max-w-3xl px-6 pt-10 pb-24 sm:pt-12">
      <Reveal className="mb-10">
        <Link
          href="/butik"
          className="text-sm uppercase tracking-wide link-underline text-muted"
        >
          ← Hela sortimentet
        </Link>
      </Reveal>

      <Reveal as="header" className="mb-14">
        <h1 className="shop-title text-4xl sm:text-5xl">Köpvillkor</h1>
        <div className="mt-5 h-px w-24 bg-[linear-gradient(90deg,var(--accent),transparent)]" />
        <p className="mt-5 text-muted">Villkoren gäller för köp i {SHOP_NAME}.</p>
      </Reveal>

      <div className="space-y-12">
        {sections.map((s) => (
          <Reveal key={s.title}>
            <h2 className="font-display text-2xl text-foreground">{s.title}</h2>
            <div className="mt-3 space-y-3 leading-relaxed text-muted">
              {s.body.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </Reveal>
        ))}

        <Reveal>
          <div
            id="foretag"
            className="scroll-mt-28 border border-line bg-[var(--surface)] px-6 py-7"
          >
            <h2 className="font-display text-2xl text-foreground">
              Företagsuppgifter & kundservice
            </h2>
            <dl className="mt-5 grid gap-x-8 gap-y-2.5 text-sm sm:grid-cols-[8rem_1fr]">
              {company.map((c) => (
                <div key={c.label} className="contents">
                  <dt className="text-muted">{c.label}</dt>
                  <dd className="text-foreground">{c.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
