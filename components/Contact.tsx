import Link from 'next/link';
import { Container } from './Container';
import { SectionHeading } from './SectionHeading';
import { primaryButton } from './buttonStyles';
import { company, formattedAddress } from '@/lib/company';

const details = [
  { label: 'Adresa', value: formattedAddress },
  { label: 'IČO a DIČ', value: `${company.ico}, ${company.dic}` },
  { label: 'Spisová značka', value: company.spisovaZnacka },
];

const contactLink =
  'block w-fit py-1 transition-colors hover:text-brand-dark dark:hover:text-brand-light';

export function Contact() {
  return (
    <section
      id="kontakt"
      className="border-t border-slate-200 py-16 lg:py-24 dark:border-slate-800"
    >
      <Container className="grid items-center gap-11 lg:grid-cols-[minmax(0,1fr)_380px] lg:gap-[72px]">
        <div>
          <SectionHeading
            eyebrow="Spojte se"
            title="Kontakt"
            description="Napište nebo zavolejte. Rádi s vámi projdeme, co by AI mohla dělat u vás."
          />
          <div className="mt-7 text-[1.5625rem] font-semibold leading-snug tracking-tight text-slate-900 lg:text-[2.125rem] dark:text-slate-50">
            <a href={`mailto:${company.email}`} className={contactLink}>
              {company.email}
            </a>
            <a href={company.telHref} className={contactLink}>
              {company.tel}
            </a>
          </div>
          <Link href="/poptavka" className={`${primaryButton} mt-6`}>
            Poslat poptávku
          </Link>
        </div>
        <dl className="grid gap-4 rounded-[14px] border border-slate-200 bg-white p-7 dark:border-slate-800 dark:bg-slate-900">
          {details.map((detail) => (
            <div key={detail.label}>
              <dt className="text-sm text-slate-500 dark:text-slate-400">{detail.label}</dt>
              <dd className="mt-0.5 font-medium text-slate-900 dark:text-slate-50">
                {detail.value}
              </dd>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  );
}
