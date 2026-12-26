/**
 * The publication landing page: IL RISOTTO + two edition rows (Preview & Download).
 * Edition metadata (page count, file size) is read from src/data/editions.json.
 */
import './styles/landing.css';
import type { EditionMeta, Lang } from './types.ts';
import { MODULES } from './data/modules.ts';
import { RECIPES } from './data/recipes/index.ts';
import { esc, pad2 } from './render/spec.ts';
import editionsData from './data/editions.json';

const BRAND = 'IL RISOTTO';
const SUBTITLE = '38 Authentic Italian Classics';

const manifest = editionsData as Partial<Record<Lang, EditionMeta>>;

const size = (b: number) => (b >= 1e6 ? `${(b / 1e6).toFixed(1)} MB` : `${Math.round(b / 1e3)} KB`);
const meta = (lang: Lang) => {
  const e = manifest[lang];
  return ['A4', e ? `${e.pages}p` : null, e && e.bytes > 0 ? size(e.bytes) : null].filter(Boolean).join(' · ');
};

const downIcon = `<svg class="btn-ico" viewBox="0 0 16 16" aria-hidden="true"><path d="M8 2.5v9.5M4 8.5 8 12.5l4-4M3 14h10"/></svg>`;
const outIcon = `<svg class="btn-ico" viewBox="0 0 16 16" aria-hidden="true"><path d="M5 11 11 5M6 5h5v5"/></svg>`;

const editionRow = (lang: Lang, code: string, label: string, langAttr: string) => `
  <div class="ed-row">
    <div class="ed-info">
      <span class="ed-code tnum">${code}</span>
      <div class="ed-text">
        <span class="ed-label" lang="${langAttr}">${label}</span>
        <span class="ed-meta tnum">${meta(lang)}</span>
      </div>
    </div>
    <div class="ed-actions">
      <a class="ed-preview" href="book.html?lang=${lang}" hreflang="${lang}">
        <span>Preview</span>${outIcon}
      </a>
      <a class="ed-dl" href="pdf/il-risotto-${lang}.pdf" download="il-risotto-${lang}.pdf" hreflang="${lang}" type="application/pdf">
        <span>Download PDF</span>${downIcon}
      </a>
    </div>
  </div>`;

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
  <div class="page">
    <header class="meta">
      <span>Vol. II<i>·</i>Companion to <a href="https://github.com/rikuto-mikado/pasta-protocol" target="_blank" rel="noreferrer">LA PASTA</a></span>
      <span class="meta-r tnum">38 Classics<i>·</i>80g Baseline<i>·</i>A4</span>
    </header>

    <main class="hero">
      <p class="kicker">A4 Monochrome Culinary Handbook</p>
      <h1 class="title">${BRAND}</h1>
      <span class="hero-rule" aria-hidden="true"></span>
      <p class="subtitle">${SUBTITLE}</p>
      <p class="subtitle-ja" lang="ja">本場イタリアの古典リゾット38皿 — 基本ループと、その差分で読む</p>

      <section class="editions" aria-label="Download editions">
        ${editionRow('ja', 'JP', '日本語版', 'ja')}
        ${editionRow('en', 'EN', 'English Edition', 'en')}
      </section>
    </main>

    <footer class="foot">
      <span>Self-drawn 1px line art<i>·</i>No photographs</span>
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
