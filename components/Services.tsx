import Link from 'next/link';
import { Container } from './Container';
import { SectionHeading } from './SectionHeading';
import { ServiceCard } from './ServiceCard';
import { primaryButton } from './buttonStyles';

const services = [
  {
    title: 'Vývoj AI na míru',
    description:
      'AI, která čte vaše dokumenty, vytáhne z nich údaje nebo odpovídá z firemních znalostí.',
    note: 'Od návrhu až po předání',
    icon: <path d="m8 7-5 5 5 5M16 7l5 5-5 5" />,
  },
  {
    title: 'Propojení systémů',
    description:
      'AI napojíme na e-mail, tabulky nebo program, který už používáte. Lidé nemusí měnit zaběhnutý postup.',
    note: 'Bez přechodu na nový program',
    icon: <path d="M9 7H7a5 5 0 0 0 0 10h2M15 7h2a5 5 0 0 1 0 10h-2M8.5 12h7" />,
  },
  {
    title: 'Konzultace',
    description: 'Pomůžeme vybrat, kde má AI smysl, jaký model použít a jak splnit GDPR a AI Act.',
    note: 'Výsledkem je konkrétní doporučení',
    icon: <path d="M4 5h16v11H9l-5 4z" />,
  },
  {
    title: 'Školení',
    description:
      'Praktický kurz práce s AI pro váš tým. Cvičíme na úkolech, které vaši lidé opravdu řeší.',
    note: 'Pro odborné týmy',
    icon: <path d="m2 9 10-5 10 5-10 5zM6 11.5V17c3 2.6 9 2.6 12 0v-5.5M22 9v6" />,
  },
];

export function Services() {
  return (
    <section
      id="sluzby"
      className="border-t border-slate-200 py-16 lg:py-24 dark:border-slate-800"
    >
      <Container>
        <SectionHeading
          eyebrow="Služby"
          title="Co děláme"
          description="Vyvíjíme, propojujeme, radíme a vzděláváme."
        />
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service) => (
            <ServiceCard key={service.title} {...service} />
          ))}
        </div>
        <div className="mt-5 flex flex-wrap items-center justify-between gap-x-10 gap-y-5 rounded-[14px] border border-brand/40 bg-brand/10 p-7">
          <div className="max-w-[40em]">
            <h3 className="text-[1.375rem] font-semibold leading-tight tracking-tight text-slate-900 dark:text-slate-50">
              Potřebujete AI ve své firmě?
            </h3>
            <p className="mt-2 leading-relaxed text-slate-600 dark:text-slate-300">
              Podívejte se, co umíme převzít a jak zakázka probíhá. Poptávku pošlete rovnou z webu.
            </p>
          </div>
          <Link href="/poptavka" className={primaryButton}>
            Nabídka pro firmy
          </Link>
        </div>
      </Container>
    </section>
  );
}
