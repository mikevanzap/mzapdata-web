# ORBITAL — Produktové portfolio

Jednoduchý, neosobní prezentační web pro vytvořené produkty, webové stránky, aplikace a open-source projekty na GitHubu.

## Koncept

- **Jemný vesmír na pozadí**: Tlumené, nerušivé planety na nakloněných oběžných drahách v reálném čase (`<canvas>`), které doplňují atmosféru, aniž by odváděly pozornost od samotných projektů.
- **Okamžitý přehled**: Levý index projektů je plně synchronizovaný s planetami — najetím se zvýrazní odpovídající planeta a kliknutím se otevře detail s přímými odkazy (web, aplikace, GitHub).
- **Přepínač Orbity / Katalog**: Jedním kliknutím (nebo klávesou `G`) lze přepnout do čistého katalogového zobrazení v mřížce.
- **Žádný build ani závislosti**: Čisté HTML, CSS a JavaScript — stačí otevřít `index.html` nebo nasadit na GitHub Pages.

## Jak upravit projekty

Veškerý obsah se spravuje v jediném souboru `projects.js`:

1. Změň název značky a popis v `PORTFOLIO_CONFIG.brand`.
2. Přidej, uprav nebo odeber položky v poli `PORTFOLIO_CONFIG.projects`.
3. Každý projekt může mít libovolný počet odkazů (`links`) — na jiný web, aplikaci, dokumentaci nebo GitHub repozitář.

## Klávesové zkratky

- `←` / `→` — přepínání mezi projekty
- `Mezerník` — pozastavení / spuštění oběhu planet
- `G` — přepnutí mezi režimem **Orbity** a **Katalog**
- `Esc` — zavření detailu projektu
