# Portfolio Adu

Osobiste portfolio programisty. Strona statyczna zbudowana w Astro.

## Lokalne uruchomienie

```bash
npm install
npm run dev
```

## Budowanie

```bash
npm run build
```

Wynik w katalogu `dist/`.

## Publikacja na GitHub Pages

Repozytorium jest skonfigurowane pod `https://adupepe.github.io/adupepe/`.

Workflow w `.github/workflows/deploy.yml` buduje i wdraża automatycznie przy pushu do `main`.

Aby zmienić wyróżniony projekt, edytuj `src/data/projects.ts` (ustaw `featured: true` na wybranym i `false` na pozostałych).
