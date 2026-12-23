import Image from 'next/image';
import { Container } from './Container';
import { primaryButton, secondaryButton } from './buttonStyles';
import { company } from '@/lib/company';
import aktaiCase from '@/public/aktai-kauza.webp';
import aktaiPhone from '@/public/aktai-mobil.webp';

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
            <a href="#kontakt" className={secondaryButton}>
              Probrat projekt
            </a>
          </div>
          <p className="mt-8 text-[0.9375rem] text-slate-500 dark:text-slate-400">
            Česká firma ze Studénky, IČO {company.ico}
          </p>
        </div>

        <div className="relative h-[420px] lg:h-[540px]">
          <Image
            src={aktaiCase}
            alt="AktAI na počítači: detail kauzy s lhůtou pro odvolání"
            priority
            sizes="740px"
            className="absolute left-[16%] top-0 h-auto w-[740px] max-w-none rounded-xl border border-[#2a4660]"
          />
          <Image
            src={aktaiPhone}
            alt="AktAI v telefonu: lhůta označená jako návrh AI"
            priority
            sizes="224px"
            className="absolute bottom-0 left-0 h-auto w-[170px] rounded-[26px] border-[6px] border-[#01060f] shadow-[0_22px_44px_rgba(0,5,15,0.55)] lg:w-[224px]"
          />
        </div>
      </Container>
    </section>
  );
}
