import type { Metadata } from 'next';
import Link from 'next/link';
import { Container } from '@/components/Container';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { company, formattedAddress } from '@/lib/company';

export const metadata: Metadata = {
  title: 'Ochrana osobních údajů',
  description:
    'Zásady ochrany osobních údajů Duzi Tech s.r.o.: jaké údaje zpracováváme a vaše práva podle GDPR.',
  alternates: { canonical: '/ochrana-osobnich-udaju' },
};

export default function PrivacyPage() {
  return (
    <>
      <Header />
      <main>
        <article className="border-b border-slate-200/70 py-24 sm:py-32 dark:border-slate-800/70">
          <Container>
            <div className="mx-auto max-w-3xl">
              <h1 className="text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl dark:text-slate-50">
                Ochrana osobních údajů
              </h1>

              <div className="mt-12 space-y-12 text-base leading-relaxed text-slate-600 dark:text-slate-300">
                <section>
                  <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">Správce údajů</h2>
                  <p className="mt-3">
                    {company.name}, IČO {company.ico}, sídlo {formattedAddress},
                    zapsaná {company.spisovaZnacka}.
                  </p>
                </section>

                <section>
                  <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
                    Jaké údaje zpracováváme
                  </h2>
                  <p className="mt-3">
                    Nepoužíváme analytické ani reklamní nástroje. Údaje zpracováváme jen v těchto
                    případech:
                  </p>
                  <ul className="mt-3 list-disc space-y-2 pl-5">
                    <li>
                      <strong className="font-semibold">Zkouška AI:</strong> text, který vložíte
                      a odešlete, a vaše IP adresa.
                    </li>
                    <li>
                      <strong className="font-semibold">Poptávka:</strong> jméno, e-mail, telefon,
                      pokud ho vyplníte, popis toho, co potřebujete, a vaše IP adresa.
                    </li>
                    <li>
                      <strong className="font-semibold">E-mail nebo telefon:</strong> údaje, které nám
                      sami sdělíte.
                    </li>
                    <li>
                      <strong className="font-semibold">Provoz webu:</strong> technické údaje
                      o požadavku, například IP adresa a typ prohlížeče, které zpracovává
                      poskytovatel hostingu.
                    </li>
                  </ul>
                  <p className="mt-3">
                    Volbu světlého nebo tmavého režimu si ukládá váš prohlížeč. Nám se neposílá.
                  </p>
                </section>

                <section>
                  <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">Jak funguje zkouška AI</h2>
                  <p className="mt-3">
                    Připravené ukázky mají hotový výsledek a nic neodesílají. Když kliknete na
                    Analyzovat, pošleme text společnosti Anthropic, jejíž model Claude připraví
                    odpověď. Text ani odpověď si neukládáme. Anthropic s textem nakládá podle svých
                    obchodních podmínek. Nevkládejte prosím osobní ani důvěrné údaje.
                  </p>
                  <p className="mt-3">
                    Odpověď AI není odborná rada a může obsahovat chyby.
                  </p>
                </section>

                <section>
                  <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">Co se stane s poptávkou</h2>
                  <p className="mt-3">
                    Poptávka nám přijde e-mailem a použijeme ji jen k tomu, abychom vám odpověděli
                    a připravili nabídku. Na webu se neukládá. E-mail si necháme, dokud poptávku
                    řešíme. Když z ní vznikne zakázka, uchováme ho po dobu, kterou vyžaduje plnění
                    smlouvy a zákon.
                  </p>
                </section>

                <section>
                  <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">Ochrana před zneužitím</h2>
                  <p className="mt-3">
                    U zkoušky AI a poptávky ověřuje návštěvníky služba Cloudflare Turnstile, aby je
                    nezneužívali roboti. Načte se, až když začnete psát nebo odesíláte, a zpracuje IP
                    adresu a technické údaje o prohlížeči. IP adresu si navíc jednu hodinu pamatujeme,
                    abychom omezili počet pokusů.
                  </p>
                </section>

                <section>
                  <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">Proč údaje zpracováváme</h2>
                  <p className="mt-3">
                    Zkoušku AI provozujeme, web chráníme před zneužitím a na dotazy odpovídáme na
                    základě oprávněného zájmu. Údaje z poptávky zpracováváme kvůli jednání o smlouvě
                    a jejímu plnění.
                  </p>
                </section>

                <section>
                  <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">Komu údaje předáváme</h2>
                  <p className="mt-3">
                    Pomáhají nám tito poskytovatelé: Vercel (hosting), Anthropic (model AI),
                    Cloudflare (ochrana před roboty), Upstash (počítání pokusů) a Resend (doručení
                    poptávky e-mailem). Jde o společnosti se
                    sídlem ve Spojených státech, údaje se proto mohou zpracovávat i mimo Evropskou
                    unii.
                  </p>
                </section>

                <section>
                  <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
                    Kontakt na správce
                  </h2>
                  <p className="mt-3">
                    <a
                      href={`mailto:${company.email}`}
                      className="text-slate-900 underline decoration-slate-300 underline-offset-4 transition hover:text-brand hover:decoration-brand dark:text-slate-100 dark:decoration-slate-600"
                    >
                      {company.email}
                    </a>
                    , <a
                      href={company.telHref}
                      className="text-slate-900 underline decoration-slate-300 underline-offset-4 transition hover:text-brand hover:decoration-brand dark:text-slate-100 dark:decoration-slate-600"
                    >
                      {company.tel}
                    </a>
                  </p>
                </section>

                <section>
                  <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">Vaše práva</h2>
                  <p className="mt-3">
                    V souladu s GDPR máte právo na přístup k údajům, jejich
                    opravu, výmaz, omezení zpracování, přenositelnost a vznesení
                    námitky. Pro uplatnění práv kontaktujte{' '}
                    <a
                      href={`mailto:${company.email}`}
                      className="text-slate-900 underline decoration-slate-300 underline-offset-4 transition hover:text-brand hover:decoration-brand dark:text-slate-100 dark:decoration-slate-600"
                    >
                      {company.email}
                    </a>
                    .
                  </p>
                </section>

                <section>
                  <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">Dozorový orgán</h2>
                  <p className="mt-3">
                    Úřad pro ochranu osobních údajů (ÚOOÚ),{' '}
                    <a
                      href="https://www.uoou.cz"
                      className="text-slate-900 underline decoration-slate-300 underline-offset-4 transition hover:text-brand hover:decoration-brand dark:text-slate-100 dark:decoration-slate-600"
                      rel="noopener noreferrer"
                    >
                      www.uoou.cz
                    </a>
                    , Pplk. Sochora 27, 170 00 Praha 7.
                  </p>
                </section>

                <section>
                  <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">Účinnost</h2>
                  <p className="mt-3">
                    Zásady jsme naposledy upravili 23. 12. 2026. Aktuální verze je vždy dostupná na{' '}
                    <Link
                      href="/ochrana-osobnich-udaju"
                      className="text-slate-900 underline decoration-slate-300 underline-offset-4 transition hover:text-brand hover:decoration-brand dark:text-slate-100 dark:decoration-slate-600"
                    >
                      duzi.tech/ochrana-osobnich-udaju
                    </Link>
                    .
                  </p>
                </section>

                <p className="pt-4">
                  <Link href="/" className="text-sm font-medium text-brand-dark hover:underline dark:text-brand-light">
                    ← Zpět na hlavní stránku
                  </Link>
                </p>
              </div>
            </div>
          </Container>
        </article>
      </main>
      <Footer />
    </>
  );
}
