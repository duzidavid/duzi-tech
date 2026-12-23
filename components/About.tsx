import { Container } from './Container';
import { SectionHeading } from './SectionHeading';

const values = [
  {
    title: 'Řešíme konkrétní problém',
    description: 'Začínáme prací, která lidi zdržuje. AI přidáme tam, kde ji opravdu zkrátí.',
  },
  {
    title: 'Data chráníme od začátku',
    description: 'S ochranou údajů počítáme už v návrhu, ne až před spuštěním.',
  },
  {
    title: 'Výsledek jde ověřit',
    description: 'AI ukáže, z čeho vychází. Poslední slovo má odborník.',
  },
  {
    title: 'Víte, co dostanete',
    description: 'Zadání, cenu i termín znáte předem. Každý projekt má jasný konec.',
  },
];

export function About() {
  return (
    <section
      id="o-firme"
      className="border-t border-slate-200 bg-slate-50 py-16 lg:py-24 dark:border-slate-800 dark:bg-night"
    >
      <Container>
        <SectionHeading
          eyebrow="Profil"
          title="O firmě"
          description="Duzi Tech s.r.o. je česká softwarová společnost. Stavíme produkty, které lidem v náročných profesích šetří čas. AI má odborníkům sloužit, ne je nahrazovat."
        />
        <ol className="mt-11 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {values.map((value, index) => (
            <li key={value.title} className="border-t border-slate-200 pt-5 dark:border-slate-800">
              <div
                aria-hidden="true"
                className="flex h-[34px] w-[34px] items-center justify-center rounded-full border border-slate-400 text-sm font-semibold text-brand-dark dark:border-slate-600 dark:text-brand-light"
              >
                {index + 1}
              </div>
              <h3 className="mt-4 text-xl font-semibold tracking-tight text-slate-900 dark:text-slate-50">
                {value.title}
              </h3>
              <p className="mt-2 leading-relaxed text-slate-600 dark:text-slate-300">
                {value.description}
              </p>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
