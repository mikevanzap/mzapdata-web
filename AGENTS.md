# ProductWeb — mzapdata.com (Produktový rozcestník)

Hlavní produktový web a interaktivní katalog projektů pod značkou **MZAPDATA**.

## Produkční provoz a nasazení (CI/CD)
- **Produkční URL:** https://mzapdata.com/ (včetně `www.mzapdata.com`)
- **GitHub repozitář:** https://github.com/mikevanzap/mzapdata-web (`public`, All Rights Reserved)
- **Hosting:** **GitHub Pages** (větev `main`, kořen `/`, HTTPS vynuceno, vlastní doména v souboru `CNAME`)
- **DNS:** Cloudflare (`4× A` na GitHub Pages + `CNAME www -> mikevanzap.github.io`, DNS only)
- **Jak nasadit změny:** Stačí `git commit` a `git push origin main` — GitHub Pages automaticky nasadí novou verzi do ~30–60 s.

## Pravidla pro úpravy
- Veškerý obsah, projekty, jazyky (`en` výchozí, `cs` přepínač) a planety se spravují v `projects.js`.
- **Nemazat soubor `CNAME`** (obsahuje `mzapdata.com`, jinak se odpojí vlastní doména na GitHub Pages).
- Čisté HTML/CSS/JS bez build kroku; před pushem vždy ověřit JS syntaxi (`node --check projects.js app.js`).
