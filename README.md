# IL RISOTTO

*38 Authentic Italian Classics.* A monochrome A4 handbook in Japanese and English, built from a single bilingual dataset, plus a one-page site to download it — the companion volume to [LA PASTA](https://github.com/rikuto-mikado/pasta-protocol).

Every dish is written as a difference from **The Base Loop** (基本ループ): one shared five-stage method for soffritto, tostatura, sfumatura, cottura, and mantecatura, paired with a standalone **Base Broths & Rice Guide** on page 4. Each recipe adds its parameters, an 80 g raw-rice ingredient list, and a countdown timeline anchored to taking the pan off the heat (`T-0m`).

## Structure (24 A4 pages)

- **p. 1** — Cover
- **p. 2** — Contents
- **p. 3** — The Base Loop (Soffritto · Tostatura · Sfumatura · Cottura · Mantecatura & Riposo)
- **p. 4** — Base Broths (B1 Vegetale · B2 Carne · B3 Pesce) & Rice Guide (Carnaroli · Vialone Nano · Arborio)
- **pp. 5–23** — 38 Authentic Classics across 6 modules (2 recipes per page)
  - **M1** Core Pillars & Cheese (6)
  - **M2** Vegetables & Legumes (9)
  - **M3** Mushrooms & Forest (4)
  - **M4** Wine, Meat & Salumi (9)
  - **M5** Seafood & Lagoon (7)
  - **M6** Divergent Techniques: Steamed, Seared & Baked (3)
- **p. 24** — Regional Index & Colophon

## Content & Design Rules

- **Authentic Italian classics only** — no fusion or modern inventions, grounded in Northern and coastal Italian traditions.
- **Bilingual parity** — every text field is `{ ja, en }` and validated at build time.
- **No photographs** — all illustrations are self-drawn 1px monochrome SVG line art (rice-variety comparisons on page 4; botanical, ingredient, and vessel motifs on recipe cards).
- **Strict print layout** — headless Chrome PDF build fails on any half-page slot overflow or page-count mismatch.

For full architecture, schema, catalog, and validation rules, see [`CLAUDE.md`](./CLAUDE.md).

## License

MIT License (`LICENSE`).
