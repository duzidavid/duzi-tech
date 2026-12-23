export type AnalysisResult = {
  mainIdea: string;
  actions: string[];
  risks: string[];
};

export type DemoSample = {
  name: string;
  text: string;
  result: AnalysisResult;
};

/** Ukázky mají předem napsaný výsledek, takže jejich výběr nevolá API ani nečerpá limit. */
export const demoSamples: DemoSample[] = [
  {
    name: 'E-mail od zákazníka',
    text: 'Dobrý den, objednané regály nám dorazily jen z poloviny a dva díly jsou ohnuté. Montáž máme domluvenou na příští úterý, takže zbytek potřebujeme nejpozději v pondělí. Pokud to nestihnete, objednáme jinde a budeme chtít vrátit zálohu 18\u00a0000\u00a0Kč. Prosím o odpověď ještě dnes.',
    result: {
      mainIdea: 'Zákazník reklamuje neúplnou a poškozenou dodávku a zbytek chce do pondělí.',
      actions: [
        'Odpovědět zákazníkovi ještě dnes',
        'Ověřit, zda chybějící díly stihnou dorazit do pondělí',
        'Zařídit výměnu dvou ohnutých dílů',
      ],
      risks: ['Zákazník odejde ke konkurenci', 'Vrácení zálohy 18\u00a0000\u00a0Kč'],
    },
  },
  {
    name: 'Zápis z porady',
    text: 'Porada 11. 1.: Nový ceník má být na webu od 1. února. Jana připraví podklady do pátku, Petr zkontroluje marže. Není jasné, jestli stará cena platí i pro rozpracované nabídky. Tisk katalogu odkládáme, dokud nebude ceník schválený.',
    result: {
      mainIdea: 'Nový ceník má platit od 1. února, ale chybí pravidlo pro rozpracované nabídky.',
      actions: [
        'Jana připraví podklady do pátku',
        'Petr zkontroluje marže',
        'Rozhodnout, jaká cena platí pro rozpracované nabídky',
      ],
      risks: ['Zákazníci dostanou dvě různé ceny', 'Není určeno, kdo ceník schválí'],
    },
  },
  {
    name: 'Ustanovení smlouvy',
    text: 'Smlouva se uzavírá na dobu 24 měsíců. Neoznámí-li objednatel nejpozději 3 měsíce před jejím koncem, že na pokračování nemá zájem, prodlužuje se o dalších 24 měsíců. Při předčasném ukončení hradí objednatel 50\u00a0% zbývajících měsíčních plateb.',
    result: {
      mainIdea: 'Smlouva na 24 měsíců se sama prodlouží, pokud ji objednatel včas neodmítne.',
      actions: [
        'Zapsat si termín 3 měsíce před koncem smlouvy',
        'Zvážit vyjednání kratšího prodloužení',
      ],
      risks: [
        'Nechtěné prodloužení o dalších 24 měsíců',
        'Doplatek 50\u00a0% zbývajících plateb při předčasném konci',
      ],
    },
  },
];
