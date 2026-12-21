/**
 * The publication landing page: IL RISOTTO + two edition downloads.
 * Strictly aligned with LA PASTA (pasta-protocol).
 * Edition metadata (page count, file size) is written by scripts/build-pdf.mjs.
 */
import './styles/landing.css';
import type { EditionMeta, Lang } from './types.ts';
import { MODULES } from './data/modules.ts';
import { RECIPES } from './data/recipes/index.ts';
import { esc, pad2 } from './render/spec.ts';
import { rays, waves } from './render/ornament.ts';

import editionsData from './data/editions.json';

const BRAND = 'IL RISOTTO';
const SUBTITLE = '38 Authentic Italian Classics';

const manifest = editionsData as Partial<Record<Lang, EditionMeta>>;

const size = (b: number) => (b >= 1e6 ? `${(b / 1e6).toFixed(1)} MB` : `${Math.round(b / 1e3)} KB`);
const meta = (lang: Lang) => {
  const e = manifest[lang];
  return ['A4', e ? `${e.pages}p` : null, e && e.bytes > 0 ? size(e.bytes) : null].filter(Boolean).join(' · ');
};

const arrow = `<svg class="dl-arrow" viewBox="0 0 16 16" aria-hidden="true"><path d="M8 2.5v10M3.5 8.5 8 13l4.5-4.5"/></svg>`;

const download = (lang: Lang, code: string, label: string, langAttr: string) => `
  <a class="dl" href="pdf/il-risotto-${lang}.pdf" download="il-risotto-${lang}.pdf" hreflang="${lang}" type="application/pdf">
    <span class="dl-code">${code}</span>
    <span class="dl-label" lang="${langAttr}">${label}</span>
    <span class="dl-meta tnum">${meta(lang)}</span>
    ${arrow}
  </a>`;

const index = MODULES.map(
  (m) => `
    <section class="ix-group">
      <h3><span class="tnum">${esc(m.code)}</span>${esc(m.name.en)}<small lang="ja">${esc(m.name.ja)}</small></h3>
      <ol>
        ${RECIPES.filter((r) => r.module === m.id)
          .map(
            (r) => `
          <li>
            <span class="ix-no tnum">${pad2(r.no)}</span>
            <span class="ix-name"><span class="ix-it" lang="it">${esc(r.it)}</span><small>${esc(r.name.en)}<i>·</i><span lang="ja">${esc(r.name.ja)}</span></small></span>
          </li>`
          )
          .join('')}
      </ol>
    </section>`
).join('');

document.querySelector('#app')!.innerHTML = `
  <div class="frame" aria-hidden="true"></div>
  <div class="orn orn-sea pointer-events-none select-none print:hidden" aria-hidden="true">${waves()}</div>
  <div class="page">
    <header class="meta">
      <span>38 Authentic Italian Classics<i>·</i>A4 Monochrome Handbook</span>
      <span class="meta-r">JP<i>/</i>EN</span>
    </header>

    <main class="hero">
      <div class="title-wrap">
        <div class="orn orn-sun pointer-events-none select-none print:hidden" aria-hidden="true">${rays()}</div>
        <h1 class="title">${BRAND}</h1>
      </div>
      <p class="subtitle">${SUBTITLE}</p>
      <p class="subtitle-ja" lang="ja">本場イタリアの古典リゾット38皿 — 基本ループと、その差分で読む</p>
      <div class="downloads">
        ${download('ja', 'JP', '日本語版 PDF', 'ja')}
        ${download('en', 'EN', 'English PDF', 'en')}
      </div>
    </main>

    <footer class="foot">
      <span>MIT License<i>·</i>Companion to <a href="https://github.com/rikuto-mikado/pasta-protocol" target="_blank" rel="noreferrer">LA PASTA</a></span>
      <button type="button" class="ix-open" data-open-index>38-Dish Index</button>
    </footer>
  </div>

  <dialog class="ix" aria-labelledby="ix-title">
    <header class="ix-head">
      <h2 id="ix-title" tabindex="-1" autofocus>38-Dish Index</h2>
      <button type="button" class="ix-close" data-close-index aria-label="Close">
        <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3.5 3.5l9 9M12.5 3.5l-9 9"/></svg>
      </button>
    </header>
    <div class="ix-body">${index}</div>
  </dialog>`;

const dialog = document.querySelector<HTMLDialogElement>('dialog.ix')!;
const openIndex = () => {
  if (!dialog.open) dialog.showModal();
  if (location.hash !== '#index') history.replaceState(null, '', '#index');
};
dialog.addEventListener('close', () => {
  if (location.hash === '#index') history.replaceState(null, '', location.pathname + location.search);
});
document.querySelector('[data-open-index]')!.addEventListener('click', openIndex);
document.querySelector('[data-close-index]')!.addEventListener('click', () => dialog.close());
if (location.hash === '#index') openIndex();
window.addEventListener('hashchange', () => location.hash === '#index' && openIndex());
dialog.addEventListener('click', (e) => {
  if (e.target === dialog) dialog.close();
});
