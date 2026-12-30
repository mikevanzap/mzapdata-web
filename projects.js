/**
 * Konfigurace portfolia produktů a projektů pro mzapdata.com.
 * Stačí upravit tento jediný soubor — přidej, uprav nebo smaž libovolný projekt.
 */
window.PORTFOLIO_CONFIG = {
  // Výchozí jazyk: 'en' (mezinárodní cílení) s přepínačem na 'cs'
  defaultLang: 'en',

  // Identita produktového rozcestníku
  brand: {
    name: 'MZAPDATA',
    code: 'HUB // 2026',
    tagline: {
      en: 'Independent web apps, data tools, and digital products.',
      cs: 'Samostatné webové aplikace, datové nástroje a digitální produkty.',
    },
    links: [
      { label: 'GitHub', url: 'https://github.com/mikevanzap' },
      { label: 'michalzapletal.com', url: 'https://michalzapletal.com' },
    ],
  },

  // Kategorie pro filtrování
  categories: [
    { id: 'all', label: { en: 'All', cs: 'Vše' } },
    { id: 'app', label: { en: 'Apps', cs: 'Aplikace' } },
    { id: 'web', label: { en: 'Websites', cs: 'Weby' } },
  ],

  /**
   * Jednotlivé projekty (každý má vlastní jemnou planetu na oběžné dráze).
   */
  projects: [
    {
      id: 'garden-designer',
      index: '01',
      name: 'Garden Designer',
      category: 'app',
      year: '2026',
      status: { en: 'Interactive App', cs: 'Interaktivní aplikace' },
      summary: {
        en: 'Browser-based interactive garden planner with 1:100 grid, plant catalog, and printable layouts.',
        cs: 'Interaktivní plánovač zahrad v prohlížeči s mřížkou 1:100, katalogem prvků a tiskem v měřítku.',
      },
      description: {
        en: 'Local-first progressive web app for designing garden layouts on an accurate metric grid. Supports drag-and-drop elements, custom definitions, touch gestures, and scale-accurate A4 printing without requiring an account.',
        cs: 'Local-first progresivní webová aplikace pro návrh zahrad na přesné metrické mřížce. Podporuje vlastní prvky, dotykové ovládání i tisk na A4 v přesném měřítku bez nutnosti registrace.',
      },
      tags: ['PWA', 'Canvas', 'Local-first', 'Design Tool'],
      links: [
        { label: { en: 'Launch Planner', cs: 'Spustit plánovač' }, url: 'https://garden.mzapdata.com', primary: true },
        { label: { en: 'GitHub', cs: 'GitHub' }, url: 'https://github.com/mikevanzap/garden-designer' },
      ],
      planet: {
        radius: 13,
        orbit: 0.34,
        speed: 0.00012,
        angle: 0.75,
        color: '#84a98c',
        glow: 'rgba(132, 169, 140, 0.30)',
        ring: true,
        moon: false,
      },
    },
    {
      id: 'skalicka-meteo',
      index: '02',
      name: 'Skalička Meteo',
      category: 'app',
      year: '2026',
      status: { en: 'Web & Android', cs: 'Web & Android' },
      summary: {
        en: 'Real-time personal weather station dashboard with forecasts, air quality, and native Android app.',
        cs: 'Živý dashboard pro domácí meteostanici s předpovědí, kvalitou ovzduší a nativní Android aplikací.',
      },
      description: {
        en: 'Live telemetry dashboard connected to Weather Underground PWS (ISKALI85) and Open-Meteo. Includes interactive ECharts graphs, 48h pressure & biometeorological forecasts, historical CSV exports, PWA mode, and a companion Kotlin Android app.',
        cs: 'Dashboard napojený na domácí meteostanici Weather Underground (ISKALI85) a Open-Meteo. Nabízí interaktivní grafy ECharts, 48h předpověď tlaku a biozátěže, historii s CSV exportem, PWA i nativní Kotlin Android aplikaci.',
      },
      tags: ['IoT / Meteo', 'ECharts', 'PWA', 'Android Kotlin'],
      links: [
        { label: { en: 'Open Dashboard', cs: 'Otevřít dashboard' }, url: 'https://weather.mzapdata.com', primary: true },
        { label: { en: 'GitHub & APK', cs: 'GitHub & APK' }, url: 'https://github.com/mikevanzap/weather-web' },
      ],
      planet: {
        radius: 11,
        orbit: 0.58,
        speed: 0.000082,
        angle: 2.85,
        color: '#6ea8c9',
        glow: 'rgba(110, 168, 201, 0.30)',
        ring: false,
        moon: true,
      },
    },
    {
      id: 'edouard-camians',
      index: '03',
      name: "Edouard Camian's",
      category: 'web',
      year: '2026',
      status: { en: 'Live Website', cs: 'Živý web' },
      summary: {
        en: 'Fast custom PHP presentation and mobile-ready CMS for a champion Golden Retriever.',
        cs: 'Rychlá vlastní PHP prezentace a mobilní správa obsahu pro chovného zlatého retrievera.',
      },
      description: {
        en: 'Complete rebuild from WordPress into a lightweight, zero-database PHP website with clean SEO structure, filterable show and hunting exam tables, WebP gallery optimization, and an installable PWA admin panel.',
        cs: 'Kompletní přepis z WordPressu do ultralehkého PHP webu bez databáze s čistým SEO, filtrovatelnými přehledy výstav a zkoušek, automatickou WebP optimalizací fotek a mobilní PWA administrací.',
      },
      tags: ['Custom PHP', 'SEO', 'PWA Admin', 'Web Design'],
      links: [
        { label: { en: 'Visit Website', cs: 'Navštívit web' }, url: 'https://edouard-camians.com', primary: true },
      ],
      planet: {
        radius: 10,
        orbit: 0.80,
        speed: 0.000054,
        angle: 4.85,
        color: '#c9a96e',
        glow: 'rgba(201, 169, 110, 0.28)',
        ring: false,
        moon: false,
      },
    },
  ],
};
