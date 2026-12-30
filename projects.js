/**
 * Konfigurace portfolia produktů a projektů.
 * Stačí upravit tento jediný soubor — přidej, uprav nebo smaž libovolný projekt.
 */
window.PORTFOLIO_CONFIG = {
  // Výchozí jazyk: 'cs' nebo 'en'
  defaultLang: 'cs',

  // Identita (neosobní — název projektu, studia nebo katalogu)
  brand: {
    name: 'ORBITAL',
    code: 'CAT // 2026',
    tagline: {
      cs: 'Vybrané digitální produkty, aplikace a otevřené projekty.',
      en: 'Selected digital products, applications, and open-source work.',
    },
    // Volitelné globální odkazy v patičce (např. GitHub organizace, kontakt)
    links: [
      { label: 'GitHub', url: 'https://github.com' },
      { label: 'X / Updates', url: 'https://x.com' },
    ],
  },

  // Kategorie pro filtrování
  categories: [
    { id: 'all', label: { cs: 'Vše', en: 'All' } },
    { id: 'web', label: { cs: 'Web', en: 'Web' } },
    { id: 'app', label: { cs: 'Aplikace', en: 'App' } },
    { id: 'github', label: { cs: 'GitHub', en: 'GitHub' } },
  ],

  /**
   * Jednotlivé projekty (každý má vlastní jemnou planetu na oběžné dráze).
   *
   * planet:
   *  - radius: velikost planety v px (doporučeno 6–15, aby zůstaly decentní)
   *  - orbit: relativní poloměr dráhy (0.24 – 0.88)
   *  - speed: rychlost oběhu (malá čísla = klidný, nerušivý pohyb)
   *  - angle: počáteční úhel v radiánech
   *  - color: tlumená základní barva planety
   *  - glow: velmi jemná záře při výběru
   *  - ring: true/false (decentní prstenec)
   *  - moon: true/false (drobný obíhající měsíc)
   */
  projects: [
    {
      id: 'solis-notes',
      index: '01',
      name: 'Solis Notes',
      category: 'app',
      year: '2026',
      status: { cs: 'Aktivní produkt', en: 'Live Product' },
      summary: {
        cs: 'Offline-first poznámková aplikace pro rychlé zachycení myšlenek bez šumu.',
        en: 'Offline-first note workspace built for calm, distraction-free thinking.',
      },
      description: {
        cs: 'Minimalistická desktopová i webová aplikace postavená na lokálním úložišti a okamžitém fulltextovém vyhledávání. Žádné složité složky — jen čistý prostor pro práci.',
        en: 'A minimal desktop and web application powered by local-first storage and instant search. No nested folder fatigue—just a quiet space to think and ship.',
      },
      tags: ['Desktop App', 'Local-first', 'TypeScript'],
      links: [
        { label: { cs: 'Otevřít aplikaci', en: 'Launch App' }, url: 'https://example.com/solis', primary: true },
        { label: { cs: 'GitHub', en: 'GitHub' }, url: 'https://github.com/example/solis-notes' },
      ],
      planet: {
        radius: 10,
        orbit: 0.25,
        speed: 0.00014,
        angle: 0.55,
        color: '#8ea3b8',
        glow: 'rgba(142, 163, 184, 0.28)',
        ring: false,
        moon: false,
      },
    },
    {
      id: 'kinetix-web',
      index: '02',
      name: 'Kinetix Studio',
      category: 'web',
      year: '2026',
      status: { cs: 'Webová platforma', en: 'Web Platform' },
      summary: {
        cs: 'Interaktivní webový generátor vektorových mřížek a micro-animací.',
        en: 'Interactive browser tool for procedural vector grids and micro-motion.',
      },
      description: {
        cs: 'Webový nástroj běžící přímo v prohlížeči. Umožňuje vytvářet generativní pozadí, exportovat čisté SVG a okamžitě kopírovat CSS kód do vlastních projektů.',
        en: 'Runs directly in the browser to craft generative geometric backdrops, export crisp SVG assets, and copy lightweight CSS snippets into production.',
      },
      tags: ['Web Tool', 'Canvas', 'SVG Export'],
      links: [
        { label: { cs: 'Navštívit web', en: 'Visit Website' }, url: 'https://example.com/kinetix', primary: true },
        { label: { cs: 'Dokumentace', en: 'Docs' }, url: 'https://example.com/kinetix/docs' },
      ],
      planet: {
        radius: 13,
        orbit: 0.37,
        speed: 0.000105,
        angle: 2.35,
        color: '#b8a99a',
        glow: 'rgba(184, 169, 154, 0.26)',
        ring: true,
        moon: false,
      },
    },
    {
      id: 'pulse-cli',
      index: '03',
      name: 'Pulse CLI',
      category: 'github',
      year: '2025',
      status: { cs: 'Open Source', en: 'Open Source' },
      summary: {
        cs: 'Lehký terminálový monitor API endpointů a lokálních služeb.',
        en: 'Lightweight terminal monitor for API endpoints and local services.',
      },
      description: {
        cs: 'Jediný binární soubor bez závislostí pro sledování latence, HTTP stavů a dostupnosti služeb v přehledném TUI rozhraní. Určeno pro každodenní vývoj i nasazení.',
        en: 'A single zero-dependency binary for watching latency, HTTP status, and service uptime inside a clean terminal interface.',
      },
      tags: ['CLI', 'Open Source', 'Monitoring'],
      links: [
        { label: { cs: 'GitHub repozitář', en: 'GitHub Repo' }, url: 'https://github.com/example/pulse-cli', primary: true },
        { label: { cs: 'Vydání / Releases', en: 'Releases' }, url: 'https://github.com/example/pulse-cli/releases' },
      ],
      planet: {
        radius: 8,
        orbit: 0.49,
        speed: 0.000082,
        angle: 4.15,
        color: '#7d9b98',
        glow: 'rgba(125, 155, 152, 0.26)',
        ring: false,
        moon: true,
      },
    },
    {
      id: 'meridian-map',
      index: '04',
      name: 'Meridian Atlas',
      category: 'web',
      year: '2025',
      status: { cs: 'Veřejný web', en: 'Live Site' },
      summary: {
        cs: 'Vizuální mapa časových pásem a synchronizace distribuovaných týmů.',
        en: 'Visual timezone atlas for effortless distributed team scheduling.',
      },
      description: {
        cs: 'Jednoduchý jednoúčelový web, který nahrazuje zmatek v časových pásmech čistou vizuální časovou osou dne a noci s možností sdílet odkaz na společný slot.',
        en: 'A focused single-purpose web utility replacing timezone guesswork with a calm day-and-night timeline and shareable meeting links.',
      },
      tags: ['Web App', 'Utility', 'UI Design'],
      links: [
        { label: { cs: 'Otevřít web', en: 'Open Website' }, url: 'https://example.com/meridian', primary: true },
      ],
      planet: {
        radius: 11,
        orbit: 0.62,
        speed: 0.000064,
        angle: 5.55,
        color: '#9c92ad',
        glow: 'rgba(156, 146, 173, 0.26)',
        ring: false,
        moon: false,
      },
    },
    {
      id: 'frame-drop',
      index: '05',
      name: 'FrameDrop',
      category: 'app',
      year: '2025',
      status: { cs: 'Beta verze', en: 'Public Beta' },
      summary: {
        cs: 'Rychlý převodník a komprese videa a obrázků přetažením do okna.',
        en: 'Instant drag-and-drop media compression and format conversion.',
      },
      description: {
        cs: 'Nástroj zaměřený na rychlost: přetáhni soubor, zvol cílový formát (WebP, AVIF, MP4) a během vteřiny máš optimalizovaný výstup připravený pro web.',
        en: 'Built for pure speed: drop any file, choose WebP, AVIF, or MP4, and get a web-ready asset locally without uploading anything to a server.',
      },
      tags: ['App', 'Media', 'WebAssembly'],
      links: [
        { label: { cs: 'Vyzkoušet aplikaci', en: 'Try App' }, url: 'https://example.com/framedrop', primary: true },
        { label: { cs: 'GitHub', en: 'GitHub' }, url: 'https://github.com/example/framedrop' },
      ],
      planet: {
        radius: 14,
        orbit: 0.75,
        speed: 0.000048,
        angle: 1.4,
        color: '#a89689',
        glow: 'rgba(168, 150, 137, 0.24)',
        ring: true,
        moon: true,
      },
    },
    {
      id: 'mono-kit',
      index: '06',
      name: 'Mono UI Kit',
      category: 'github',
      year: '2024',
      status: { cs: 'GitHub šablona', en: 'GitHub Template' },
      summary: {
        cs: 'Kolekce přístupných bezrámečkových UI komponent v čistém CSS.',
        en: 'Accessible, zero-dependency UI primitives crafted in pure CSS.',
      },
      description: {
        cs: 'Otevřený repozitář se stavebními prvky pro produktové weby a malé nástroje. Důraz na typografii, klávesové ovládání a minimální velikost balíčku.',
        en: 'An open repository of minimal interface building blocks for product sites and micro-tools, focused on typography, keyboard flow, and tiny footprint.',
      },
      tags: ['CSS', 'Design System', 'Open Source'],
      links: [
        { label: { cs: 'Zobrazit na GitHubu', en: 'View on GitHub' }, url: 'https://github.com/example/mono-kit', primary: true },
        { label: { cs: 'Živá ukázka', en: 'Live Demo' }, url: 'https://example.com/mono-kit' },
      ],
      planet: {
        radius: 9,
        orbit: 0.88,
        speed: 0.000038,
        angle: 3.3,
        color: '#8894a8',
        glow: 'rgba(136, 148, 168, 0.24)',
        ring: false,
        moon: false,
      },
    },
  ],
};
