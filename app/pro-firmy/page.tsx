import type { Metadata } from 'next';
import { Container } from '@/components/Container';
import { Footer } from '@/components/Footer';
import { Header } from '@/components/Header';
import { SectionHeading } from '@/components/SectionHeading';
import { primaryButton, secondaryButton } from '@/components/buttonStyles';
import { company } from '@/lib/company';

export const metadata: Metadata = {
  title: 'AI pro firmy',
  description:
    'Přepisování, hledání a opakované e-maily převezme AI, vaši lidé je už jen zkontrolují. Napište nám jednu větu o tom, co vás zdržuje.',
  alternates: { canonical: '/pro-firmy' },
};

const mailHref = `mailto:${company.email}?subject=${encodeURIComponent('Co nás ve firmě zdržuje')}`;

const orderRows = [
  { label: 'Zboží', value: '40 krabic K12, 15 rolí pásky' },
  { label: 'Dodání', value: 'čtvrtek 14. ledna' },
  { label: 'Místo', value: 'sklad v Bílovci' },
];

const examples = [
  {
    title: 'Objednávky z\u00a0e\u2011mailů',
    before: 'Někdo je čte a přepisuje do tabulky.',
    after: 'Údaje se zapíšou samy a odpověď čeká na schválení.',
  },
  {
    title: 'Chybějící podklady',
    before: 'Zjišťujete, kdo co nedodal, a připomínáte se.',
    after: 'Hned vidíte, co chybí. Prosba o doplnění je napsaná.',
  },
  {
    title: 'Hledání v\u00a0dokumentech',
    before: 'Odpověď je někde ve směrnicích nebo smlouvách.',
    after: 'Zeptáte se běžnou větou a dostanete odpověď i se zdrojem.',
  },
  {
    title: 'Pořád stejné e\u2011maily',
    before: 'Píšete je pokaždé znovu.',
    after: 'Návrh vznikne z vašich dat. Vy ho přečtete a odešlete.',
  },
];

const answers = [
  {
    question: 'Co když AI udělá chybu?',
    answer:
      'Počítáme s tím. AI připraví návrh a ukáže, z čeho vychází. Ven se nic nedostane, dokud to neschválí váš člověk.',
  },
  {
    question: 'Kam půjdou naše data?',
    answer:
      'To víte dřív, než začneme. Domluvíme, která data AI uvidí, kde se zpracují a co k ní nesmí. AktAI stavíme pro důvěrné spisy advokátů, takže ochranu dat řešíme každý den.',
  },
  {
    question: 'Budeme muset měnit programy?',
    answer:
      'Ne. Napojíme se na e\u2011mail, tabulky nebo systém, které už máte. Lidé budou pracovat tam, kde jsou zvyklí.',
  },
  {
    question: 'A když se to nevyplatí?',
    answer:
      'Řekneme vám to hned na začátku a nic vás to nestojí. Zadání, cenu a termín dostanete písemně a teprve potom se rozhodnete.',
  },
];

function OrderExample() {
  const label = 'text-sm font-semibold text-brand-dark dark:text-brand-light';
  return (
    <figure className="rounded-[14px] border border-slate-200 bg-white p-6 sm:p-7 dark:border-slate-800 dark:bg-slate-900">
      <p className="text-sm font-semibold text-slate-500 dark:text-slate-400">Přijde e‑mail</p>
      <blockquote className="mt-2 text-[1.0625rem] leading-relaxed text-slate-600 dark:text-slate-300">
        Dobrý den, objednáváme{' '}
        <mark className="rounded bg-brand/15 px-1 text-slate-900 dark:bg-brand/25 dark:text-slate-50">
          40 krabic K12 a 15 rolí pásky
        </mark>
        . Přivezte je prosím ve{' '}
        <mark className="rounded bg-brand/15 px-1 text-slate-900 dark:bg-brand/25 dark:text-slate-50">
          čtvrtek 14. ledna
        </mark>{' '}
        na{' '}
        <mark className="rounded bg-brand/15 px-1 text-slate-900 dark:bg-brand/25 dark:text-slate-50">
          sklad v Bílovci
        </mark>
        . Děkuji, Petra
      </blockquote>

      <div className="mt-5 border-t border-slate-200 pt-5 dark:border-slate-800">
        <p className={label}>AI z něj zapíše objednávku</p>
        <dl className="mt-2">
          {orderRows.map((row) => (
            <div key={row.label} className="flex gap-4 py-1">
              <dt className="w-[4.5rem] shrink-0 text-slate-500 dark:text-slate-400">{row.label}</dt>
              <dd className="font-medium text-slate-900 dark:text-slate-50">{row.value}</dd>
            </div>
          ))}
        </dl>
      </div>

      <div className="mt-5 border-t border-slate-200 pt-5 dark:border-slate-800">
        <p className={label}>A připraví odpověď</p>
        <p className="mt-2 leading-relaxed text-slate-900 dark:text-slate-50">
          Dobrý den, děkujeme za objednávku. Zboží přivezeme ve čtvrtek 14. ledna na váš sklad
          v Bílovci.
        </p>
      </div>

      <figcaption className="mt-5 border-t border-slate-200 pt-4 text-[0.9375rem] font-medium text-slate-900 dark:border-slate-800 dark:text-slate-50">
        Vašemu člověku zbývá přečíst a odeslat.
        <span className="ml-2 font-normal text-slate-500 dark:text-slate-400">Smyšlený příklad</span>
      </figcaption>
    </figure>
  );
}

export default function BusinessPage() {
  return (
    <>
      <Header />
      <main>
        <section className="hero-grid">
          <Container className="grid items-center gap-12 py-12 sm:py-16 lg:grid-cols-2 lg:gap-16 lg:py-20">
            <div>
              <h1 className="text-balance text-[2.5rem] font-bold leading-[1.06] tracking-[-0.03em] text-slate-900 sm:text-5xl lg:text-[3.5rem] dark:text-slate-50">
                Vaši lidé mají na víc než přepisování
              </h1>
              <p className="mt-5 max-w-[32em] text-pretty text-[1.1875rem] leading-relaxed text-slate-600 dark:text-slate-300">
                Půl hodiny ruční práce denně je za rok přes 120 hodin, tedy tři pracovní týdny
                jednoho člověka. Tuhle práci může převzít AI a vaši lidé ji už jen zkontrolují.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a href={mailHref} className={primaryButton}>
                  Napsat nám e‑mail
                </a>
                <a href={company.telHref} className={secondaryButton}>
                  Zavolat {company.tel.replace(/ /g, '\u00a0')}
                </a>
              </div>
              <p className="mt-5 text-slate-600 dark:text-slate-300">
                Stačí jedna věta o tom, co vás zdržuje.
              </p>
            </div>
            <OrderExample />
          </Container>
        </section>

        <section className="border-t border-slate-200 bg-slate-50 py-16 lg:py-24 dark:border-slate-800 dark:bg-night">
          <Container>
            <SectionHeading
              eyebrow="Příklady"
              title="Poznáváte se v něčem?"
              description="Začneme jednou věcí, která vás stojí nejvíc času. Na ní uvidíte, co AI ve vaší firmě dokáže."
            />
            <div className="mt-10 grid gap-5 sm:grid-cols-2">
              {examples.map((example) => (
                <article
                  key={example.title}
                  className="rounded-[14px] border border-slate-200 bg-white p-7 dark:border-slate-800 dark:bg-slate-900"
                >
                  <h3 className="text-[1.375rem] font-semibold leading-tight tracking-tight text-slate-900 dark:text-slate-50">
                    {example.title}
                  </h3>
                  <p className="mt-3 leading-relaxed text-slate-500 dark:text-slate-400">
                    {example.before}
                  </p>
                  <p className="mt-3 border-t border-slate-200 pt-3 font-medium leading-relaxed text-slate-900 dark:border-slate-800 dark:text-slate-50">
                    {example.after}
                  </p>
                </article>
              ))}
            </div>
          </Container>
        </section>

        <section className="border-t border-slate-200 py-16 lg:py-24 dark:border-slate-800">
          <Container>
            <SectionHeading
              eyebrow="Proč my"
              title="AI sami vyvíjíme i provozujeme"
              description="AktAI, náš software pro advokáty, prohledává 817&nbsp;772 soudních rozhodnutí a pracuje s listinami, ve kterých chyba stojí peníze. Stejně pečlivě postavíme i řešení pro vás."
            />
            <div className="mt-11 grid gap-x-12 gap-y-9 sm:grid-cols-2">
              {answers.map((item) => (
                <div key={item.question} className="border-t border-slate-200 pt-5 dark:border-slate-800">
                  <h3 className="text-xl font-semibold tracking-tight text-slate-900 dark:text-slate-50">
                    {item.question}
                  </h3>
                  <p className="mt-2 max-w-[34em] leading-relaxed text-slate-600 dark:text-slate-300">
                    {item.answer}
                  </p>
                </div>
              ))}
            </div>
          </Container>
        </section>

        <section className="border-t border-slate-200 bg-slate-50 py-16 lg:py-24 dark:border-slate-800 dark:bg-night">
          <Container>
            <h2 className="max-w-[18em] text-balance text-[2rem] font-bold leading-[1.1] tracking-tight text-slate-900 sm:text-4xl lg:text-5xl dark:text-slate-50">
              Co byste zítra nejradši nedělali ručně?
            </h2>
            <p className="mt-4 max-w-[36em] text-pretty text-lg text-slate-600 dark:text-slate-300">
              Napište nám to jednou větou. Odpovíme, jestli s tím AI pomůže a jak bychom začali.
              Pokud ne, řekneme vám to rovnou.
            </p>
            <div className="mt-8 text-[1.75rem] font-semibold leading-snug tracking-tight text-slate-900 sm:text-4xl lg:text-5xl dark:text-slate-50">
              <a
                href={mailHref}
                className="block w-fit py-1 underline decoration-brand decoration-2 underline-offset-8 transition-colors hover:text-brand-dark dark:hover:text-brand-light"
              >
                {company.email}
              </a>
              <a
                href={company.telHref}
                className="mt-3 block w-fit py-1 transition-colors hover:text-brand-dark dark:hover:text-brand-light"
              >
                {company.tel}
              </a>
            </div>
          </Container>
        </section>
      </main>
      <Footer />
    </>
  );
}
