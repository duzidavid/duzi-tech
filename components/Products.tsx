import Image from 'next/image';
import { Container } from './Container';
import { SectionHeading } from './SectionHeading';
import { primaryButton, secondaryButton } from './buttonStyles';
import { ThemedImage } from './ThemedImage';
import aktaiContractDark from '@/public/aktai-smlouva.webp';
import aktaiContractLight from '@/public/aktai-smlouva-svetly.webp';

const aktaiFeatures = [
  'Chat nad kauzou, zákony a judikaturou',
  'Lhůty a shrnutí přímo z nahraných listin',
  'Smlouvy a podání s AI, export do Wordu',
  '817\u00a0772 soudních rozhodnutí a 14\u00a0326 předpisů',
];

const card =
  'rounded-[14px] border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900';

function CompanyGraph() {
  return (
    <svg
      viewBox="50 15 390 160"
      role="img"
      aria-label="Schéma vazeb mezi firmami a osobami"
      className="max-h-[190px] w-full text-slate-900 dark:text-slate-50"
    >
      <path
        d="M220 95 90 45M220 95 80 145M220 95 350 40M220 95 345 150M350 40 415 95M345 150 415 95"
        strokeWidth="2"
        className="stroke-slate-400 dark:stroke-slate-600"
      />
      <circle cx="220" cy="95" r="25" className="fill-brand" />
      <g fill="currentColor">
        <circle cx="90" cy="45" r="14" />
        <circle cx="350" cy="40" r="14" />
        <circle cx="345" cy="150" r="14" />
      </g>
      <g stroke="currentColor" strokeWidth="3" className="fill-white dark:fill-slate-900">
        <circle cx="80" cy="145" r="12" />
        <circle cx="415" cy="95" r="12" />
      </g>
    </svg>
  );
}

export function Products() {
  return (
    <section
      id="produkty"
      className="border-t border-slate-200 bg-slate-50 py-16 lg:py-24 dark:border-slate-800 dark:bg-night"
    >
      <Container>
        <SectionHeading
          eyebrow="Produkty"
          title="Naše produkty"
          description="Vlastní software, který vyvíjíme a provozujeme."
        />

        <article className={`${card} mt-10 grid overflow-hidden lg:grid-cols-2`}>
          <div className="p-6 sm:p-8 lg:p-10">
            <h3 className="sr-only">AktAI</h3>
            <Image
              src="/aktai-logo.svg"
              alt="AktAI"
              width={3162}
              height={1029}
              className="h-auto w-[180px]"
            />
            <p className="mt-5 text-lg text-slate-900 dark:text-slate-50">
              AI asistent pro všechny, kdo pracují s právem. Dokumenty, lhůty, zákony i judikatura na
              jednom místě.
            </p>
            <ul className="mt-5 grid gap-3 text-slate-600 dark:text-slate-300">
              {aktaiFeatures.map((feature) => (
                <li key={feature} className="flex gap-3">
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 20 20"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                    className="mt-0.5 shrink-0 text-brand-dark dark:text-brand-light"
                  >
                    <path d="M4 10.5 8 14.5 16 6" />
                  </svg>
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
            <a
              href="https://aktai.cz"
              target="_blank"
              rel="noopener noreferrer"
              className={`${primaryButton} mt-7`}
            >
              Otevřít aktai.cz
            </a>
          </div>
          <div className="relative min-h-[300px] overflow-hidden bg-[#dcece5] dark:bg-[#0b2239]">
            <ThemedImage
              light={aktaiContractLight}
              dark={aktaiContractDark}
              alt="Editor smluv v AktAI, kde AI navrhla smluvní pokutu"
              sizes="900px"
              className="absolute left-8 top-9 h-auto w-[900px] max-w-none rounded-[10px] border border-slate-300 dark:border-[#35536c]"
            />
          </div>
        </article>

        <article
          className={`${card} mt-5 grid items-center gap-x-12 gap-y-6 p-6 sm:p-8 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] lg:p-10`}
        >
          <div>
            <h3 className="text-[1.625rem] font-bold leading-tight tracking-tight text-slate-900 dark:text-slate-50">
              ARES Explorer
            </h3>
            <p className="mt-2.5 leading-relaxed text-slate-600 dark:text-slate-300">
              Zadáte IČO a přímo v Claude se vykreslí graf vazeb firmy: statutáři, společníci
              a propojené společnosti. Hodí se pro prověření obchodního partnera. Nástroj je zdarma
              a má otevřený kód.
            </p>
            <a
              href="https://github.com/duzidavid/ares-explorer-mcp"
              target="_blank"
              rel="noopener noreferrer"
              className={`${secondaryButton} mt-5`}
            >
              Zobrazit na GitHubu
            </a>
          </div>
          <CompanyGraph />
        </article>
      </Container>
    </section>
  );
}
