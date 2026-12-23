import type { Metadata } from 'next';
import { Container } from '@/components/Container';
import { Footer } from '@/components/Footer';
import { Header } from '@/components/Header';
import { InquiryForm } from '@/components/InquiryForm';
import { SectionHeading } from '@/components/SectionHeading';
import { company } from '@/lib/company';

export const metadata: Metadata = {
  title: 'Nabídka pro firmy',
  description:
    'Navrhneme a nasadíme AI, která převezme opakovanou práci ve vaší firmě. Zadání, cenu i termín znáte předem. Pošlete nám poptávku.',
  alternates: { canonical: '/poptavka' },
};

const examples = [
  {
    title: 'Objednávky z e-mailu',
    before: 'Někdo je čte a přepisuje do tabulky nebo systému.',
    after: 'AI údaje vytáhne, zapíše a připraví odpověď ke schválení.',
  },
  {
    title: 'Chybějící podklady',
    before: 'Hlídáte, kdo co nedodal, a obvoláváte to.',
    after: 'AI porovná, co přišlo, ukáže, co chybí, a sepíše prosbu o doplnění.',
  },
  {
    title: 'Hledání v dokumentech',
    before: 'Odpověď je někde ve směrnicích, smlouvách nebo návodech.',
    after: 'Zeptáte se běžnou větou a dostanete odpověď i s odkazem na zdroj.',
  },
  {
    title: 'Opakované zprávy',
    before: 'Píšete pořád dokola podobné e-maily a přehledy.',
    after: 'AI připraví návrh z vašich dat. Vy ho zkontrolujete a odešlete.',
  },
];

const steps = [
  {
    title: 'Zavoláme si',
    description: 'Ukážete nám, co dnes děláte ručně. Řekneme, jestli má smysl to svěřit AI.',
  },
  {
    title: 'Dostanete nabídku',
    description: 'Na jedné stránce uvidíte, co postavíme, za kolik, do kdy a jak se to vyzkouší.',
  },
  {
    title: 'Postavíme to',
    description: 'Napojíme nástroje, které už používáte, a výsledek ověříme na domluvených zkouškách.',
  },
  {
    title: 'Předáme a zaškolíme',
    description: 'Vaši lidé se s řešením naučí pracovat. Předáním je zakázka hotová.',
  },
];

const rowLabel = 'text-sm font-semibold';

export default function InquiryPage() {
  return (
    <>
      <Header />
      <main>
        <section className="hero-grid">
          <Container className="grid items-start gap-12 py-12 sm:py-16 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:gap-16 lg:py-20">
            <div className="lg:pt-6">
              <h1 className="text-balance text-[2.5rem] font-bold leading-[1.06] tracking-[-0.03em] text-slate-900 sm:text-5xl lg:text-[3.5rem] dark:text-slate-50">
                Opakovanou práci ve firmě převezme AI
              </h1>
              <p className="mt-5 max-w-[32em] text-pretty text-[1.1875rem] leading-relaxed text-slate-600 dark:text-slate-300">
                Vyberete jednu věc, která vaše lidi zdržuje. Navrhneme řešení, napojíme ho na to, co
                už používáte, a předáme ho hotové. O výsledku vždy rozhoduje člověk.
              </p>
              <p className="mt-8 text-slate-600 dark:text-slate-300">
                Raději zavoláte nebo napíšete?
                <a
                  href={company.telHref}
                  className="mt-1 block w-fit text-xl font-semibold text-slate-900 transition-colors hover:text-brand-dark dark:text-slate-50 dark:hover:text-brand-light"
                >
                  {company.tel}
                </a>
                <a
                  href={`mailto:${company.email}`}
                  className="mt-1 block w-fit text-xl font-semibold text-slate-900 transition-colors hover:text-brand-dark dark:text-slate-50 dark:hover:text-brand-light"
                >
                  {company.email}
                </a>
              </p>
            </div>
            <InquiryForm />
          </Container>
        </section>

        <section className="border-t border-slate-200 bg-slate-50 py-16 lg:py-24 dark:border-slate-800 dark:bg-night">
          <Container>
            <SectionHeading
              eyebrow="Příklady"
              title="Co nám můžete předat"
              description="Hodí se všechno, co se opakuje a kde se údaje přenášejí odněkud někam."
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
                  <dl className="mt-4 grid gap-4 leading-relaxed">
                    <div>
                      <dt className={`${rowLabel} text-slate-500 dark:text-slate-400`}>Dnes</dt>
                      <dd className="text-slate-600 dark:text-slate-300">{example.before}</dd>
                    </div>
                    <div>
                      <dt className={`${rowLabel} text-brand-dark dark:text-brand-light`}>S AI</dt>
                      <dd className="text-slate-900 dark:text-slate-50">{example.after}</dd>
                    </div>
                  </dl>
                </article>
              ))}
            </div>
          </Container>
        </section>

        <section className="border-t border-slate-200 py-16 lg:py-24 dark:border-slate-800">
          <Container>
            <SectionHeading
              eyebrow="Postup"
              title="Jak zakázka probíhá"
              description="Zadání, cenu i termín znáte dřív, než začneme."
            />
            <ol className="mt-11 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {steps.map((step, index) => (
                <li key={step.title} className="border-t border-slate-200 pt-5 dark:border-slate-800">
                  <div
                    aria-hidden="true"
                    className="flex h-[34px] w-[34px] items-center justify-center rounded-full border border-slate-400 text-sm font-semibold text-brand-dark dark:border-slate-600 dark:text-brand-light"
                  >
                    {index + 1}
                  </div>
                  <h3 className="mt-4 text-xl font-semibold tracking-tight text-slate-900 dark:text-slate-50">
                    {step.title}
                  </h3>
                  <p className="mt-2 leading-relaxed text-slate-600 dark:text-slate-300">
                    {step.description}
                  </p>
                </li>
              ))}
            </ol>
          </Container>
        </section>
      </main>
      <Footer />
    </>
  );
}
