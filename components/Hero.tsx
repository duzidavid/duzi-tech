import Link from 'next/link';
import { Container } from './Container';
import { ThemedImage } from './ThemedImage';
import { primaryButton, secondaryButton } from './buttonStyles';
import { company } from '@/lib/company';
import aktaiCaseDark from '@/public/aktai-kauza.webp';
import aktaiCaseLight from '@/public/aktai-kauza-svetly.webp';
import aktaiPhoneDark from '@/public/aktai-mobil.webp';
import aktaiPhoneLight from '@/public/aktai-mobil-svetly.webp';

export function Hero() {
  return (
    <section className="hero-grid overflow-hidden">
      <Container className="grid items-center gap-12 py-12 sm:py-16 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.12fr)] lg:gap-14 lg:py-20">
        <div>
          <h1 className="text-balance text-[2.5rem] font-bold leading-[1.06] tracking-[-0.03em] text-slate-900 sm:text-5xl lg:text-[3.5rem] xl:text-[4rem] dark:text-slate-50">
            Stavíme AI software pro profesionály
          </h1>
          <p className="mt-5 max-w-[32em] text-pretty text-[1.1875rem] leading-relaxed text-slate-600 dark:text-slate-300">
            Vyvíjíme AktAI pro české advokáty. Dalším firmám stavíme AI na míru, radíme s jejím
            nasazením a školíme týmy.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#ai-v-praxi" className={primaryButton}>
              Vyzkoušet AI
            </a>
            <Link href="/pro-firmy" className={secondaryButton}>
              Nabídka pro firmy
            </Link>
          </div>
          <p className="mt-8 text-[0.9375rem] text-slate-500 dark:text-slate-400">
            Česká firma ze Studénky, IČO {company.ico}
          </p>
        </div>

        <div className="relative h-[420px] lg:h-[540px]">
          <ThemedImage
            light={aktaiCaseLight}
            dark={aktaiCaseDark}
            alt="AktAI na počítači: detail kauzy s lhůtou pro odvolání"
            sizes="740px"
            className="absolute left-[16%] top-0 h-auto w-[740px] max-w-none rounded-xl border border-slate-300 dark:border-[#2a4660]"
          />
          <ThemedImage
            light={aktaiPhoneLight}
            dark={aktaiPhoneDark}
            alt="AktAI v telefonu: lhůta označená jako návrh AI"
            sizes="224px"
            className="absolute bottom-0 left-0 h-auto w-[170px] rounded-[26px] border-[6px] border-slate-900 shadow-[0_18px_36px_rgba(15,23,42,0.28)] lg:w-[224px] dark:border-[#01060f] dark:shadow-[0_22px_44px_rgba(0,5,15,0.55)]"
          />
        </div>
      </Container>
    </section>
  );
}
