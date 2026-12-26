import { t, type Lang, type Recipe } from '../types.ts';
import { MODULES } from '../data/modules.ts';
import { BASE_BROTHS, BASE_LOOP_STAGES, RICE_VARIETIES } from '../data/brothsAndRice.ts';
import { RECIPES } from '../data/recipes/index.ts';
import { renderRiceArt } from './risotto-art.ts';
import { esc, pad2, renderSpec } from './spec.ts';

const BRAND = 'IL RISOTTO';
const SUBTITLE = '38 Authentic Italian Classics';
const FRONT_PAGES = 4;

export function recipePageNumber(no: number): number {
  return FRONT_PAGES + 1 + Math.floor((no - 1) / 2);
}

const editionLabel = (lang: Lang) => (lang === 'ja' ? '日本語版' : 'English Edition');

const folio = (lang: Lang, page: number) => `
  <footer class="folio">
    <span>${BRAND}<i>·</i>${esc(editionLabel(lang))}</span>
    <span class="tnum">${page}</span>
  </footer>`;

function cover(lang: Lang): string {
  return `
  <section class="sheet sheet-cover">
    <div class="cover-frame">
      <p class="cover-edition">${esc(editionLabel(lang))}</p>
      <div class="cover-center">
        <h1 class="cover-title">${BRAND}</h1>
        <span class="cover-rule" aria-hidden="true"></span>
        <p class="cover-sub" lang="en">${SUBTITLE}</p>
        ${lang === 'ja' ? `<p class="cover-sub-local">本場イタリアの古典リゾット 38皿</p>` : ''}
      </div>
      <p class="cover-colophon tnum">38 AUTHENTIC ITALIAN CLASSICS<i>·</i>80g BASELINE<i>·</i>A4</p>
    </div>
  </section>`;
}

function renderTocGroup(lang: Lang, list: Recipe[], mod: (typeof MODULES)[number]): string {
  const rows = list
    .filter((r) => r.module === mod.id)
    .map(
      (r) => `
      <li>
        <span class="toc-no tnum">${pad2(r.no)}</span>
        <span class="toc-name"><span class="toc-it" lang="it">${esc(r.it)}</span><small>${esc(t(r.name, lang))}</small></span>
        <span class="toc-page tnum">${recipePageNumber(r.no)}</span>
      </li>`
    )
    .join('');
  return `<div class="toc-group"><h3><span class="tnum">${esc(mod.code)}</span>${esc(t(mod.name, lang))}</h3><ol>${rows}</ol></div>`;
}

function contents(lang: Lang, list: Recipe[]): string {
  const isJa = lang === 'ja';
  const leftCol = MODULES.slice(0, 3)
    .map((m) => renderTocGroup(lang, list, m))
    .join('');
  const rightCol = MODULES.slice(3)
    .map((m) => renderTocGroup(lang, list, m))
    .join('');

  const refGroup = `
    <div class="toc-group toc-group-ref">
      <h3><span class="tnum">R</span>${isJa ? '索引と奥付' : 'Index & Colophon'}</h3>
      <ol>
        <li>
          <span class="toc-no tnum">R1</span>
          <span class="toc-name"><span class="toc-ref-title">${isJa ? 'イタリア地域別索引と奥付' : 'Regional Index & Colophon'}</span></span>
          <span class="toc-page tnum">24</span>
        </li>
      </ol>
    </div>`;

  return `
  <section class="sheet sheet-toc">
    <h2 class="sheet-title">${isJa ? '目次' : 'Contents'}</h2>
    <p class="toc-loop"><span>${isJa ? '基本ループ' : 'The Base Loop'}</span><span class="tnum">3</span></p>
    <p class="toc-loop"><span>${isJa ? '基本ブロードと米品種ガイド' : 'Base Broths & Rice Guide'}</span><span class="tnum">4</span></p>
    <div class="toc-cols">
      <div class="toc-col">${leftCol}</div>
      <div class="toc-col">${rightCol}${refGroup}</div>
    </div>
    ${folio(lang, 2)}
  </section>`;
}

function baseLoopPage(lang: Lang): string {
  const isJa = lang === 'ja';
  const steps = BASE_LOOP_STAGES.map(
    (s, k) => `
      <li class="${s.time.startsWith('T-0m') ? 'is-zero' : ''}">
        <span class="node" aria-hidden="true"></span>
        <span class="loop-n tnum">${k + 1}</span>
        <div>
          <h3><span lang="it">${esc(s.it)}</span>${isJa ? `　${esc(t(s.title, lang))}` : ''}<span class="loop-t tnum">${esc(s.time)}</span></h3>
          <p>${esc(t(s.desc, lang))}</p>
        </div>
      </li>`
  ).join('');

  const notes = isJa
    ? [
        '全レシピは1人前＝洗わない生米80g基準（炊き上がり約240g）。',
        'T-22m は「火止めの22分前」。T+2m は休ませ2分後。「仕込」は事前準備。',
        'ブロードは別鍋で微沸騰を保ち、1人前300〜350 mlを目安にお玉ずつ注ぐ。',
        '○ は各工程、● は T-0m（火を止めてマンテカトゥーラを始める瞬間）。',
        'B3（魚介ブロード）を用いる海の魚介リゾットにはチーズを一切使わない。',
        '標準の質感は波打つ all’onda。リジ・エ・ビジは brodoso、ピロータは sgranato。',
      ]
    : [
        'Every recipe is scaled to 1 serving = 80g unwashed raw rice (~240g cooked).',
        'T-22m means 22 min before heat-off; T+2m is resting after; prep precedes cooking.',
        'Hold hot brodo barely simmering in a side pot (~300–350 ml per serving).',
        '○ marks each stage; ● marks T-0m (pull off heat and begin mantecatura).',
        'Marine seafood risotti (B3) never use cheese—emulsify with EVOO and herbs.',
        'Standard texture is wave-like all’onda; Risi e Bisi is brodoso, Pilota is sgranato.',
      ];

  const mods = MODULES.map(
    (m) =>
      `<li><span class="tnum">${esc(m.code)}</span><div><b>${esc(t(m.name, lang))}</b><small class="tnum">${m.expectedCount}</small><p>${esc(t(m.summary, lang))}</p></div></li>`
  ).join('');

  return `
  <section class="sheet sheet-loop">
    <h2 class="sheet-title">${isJa ? '基本ループ' : 'The Base Loop'}</h2>
    <p class="sheet-lead">${
      isJa
        ? 'M1〜M5の35皿が共有する調理の流れ。各レシピはここからの差分だけを記す（M6は蒸し・焼き・オーブンへ分岐）。'
        : 'The shared five-stage loop behind M1–M5 (35 classics). Each card records only its diff; M6 diverges into steamed, seared, and baked forms.'
    }</p>
    <ol class="loop-steps axis">${steps}</ol>
    <ul class="loop-notes">${notes.map((n) => `<li>${esc(n)}</li>`).join('')}</ul>
    <h3 class="loop-sub">${isJa ? '6つのモジュール' : 'Six Modules'}</h3>
    <ol class="loop-modules">${mods}</ol>
    ${folio(lang, 3)}
  </section>`;
}

function brothsAndRicePage(lang: Lang): string {
  const isJa = lang === 'ja';
  const brothsHtml = BASE_BROTHS.map(
    (b) => `
    <article class="ref-broth">
      <div class="ref-broth-head">
        <div class="ref-broth-title">
          <span class="ref-broth-code tnum">${esc(b.code)}</span>
          <span class="ref-it" lang="it">${esc(b.it)}</span>
        </div>
        <span class="ref-broth-meta tnum">${esc(t(b.simmer, lang))} · ${esc(t(b.yield, lang))}</span>
      </div>
      <p class="ref-broth-local">${esc(t(b.name, lang))}</p>
      <p class="ref-p">${esc(t(b.ingredients, lang))}</p>
      <p class="ref-p">${esc(t(b.method, lang))}</p>
      <p class="ref-tip"><b>${isJa ? '用途：' : 'Use: '}</b>${esc(t(b.pairing, lang))}</p>
    </article>`
  ).join('');

  const riceHtml = RICE_VARIETIES.map(
    (r) => `
    <article class="ref-rice-card">
      <div class="ref-rice-art">${renderRiceArt(r.artKey)}</div>
      <h3 class="ref-rice-name" lang="it">${esc(r.id)}</h3>
      <p class="ref-rice-origin">${esc(t(r.origin, lang))}</p>
      <dl class="ref-rice-dl">
        <dt>${isJa ? '粒形' : 'Profile'}</dt>
        <dd>${esc(t(r.profile, lang))}</dd>
        <dt>${isJa ? 'デンプン' : 'Starch'}</dt>
        <dd>${esc(t(r.starch, lang))}</dd>
        <dt>${isJa ? '食感' : 'Texture'}</dt>
        <dd>${esc(t(r.texture, lang))}</dd>
        <dt>${isJa ? '適する料理' : 'Best For'}</dt>
        <dd>${esc(t(r.bestFor, lang))}</dd>
      </dl>
    </article>`
  ).join('');

  return `
  <section class="sheet sheet-ref">
    <h2 class="sheet-title">${isJa ? '基本ブロードと米ガイド' : 'Base Broths & Rice Guide'}</h2>
    <p class="sheet-lead">${
      isJa
        ? '各カードの2行目に指定するブロード（B1–B3 / W）と、北イタリアで使い分ける3品種の対照。'
        : 'Reference for the broth codes (B1–B3 / W) listed on line 2 of every recipe and the three canonical Italian risotto varieties.'
    }</p>

    <h3 class="ref-sub">${isJa ? '基本ブロード（B1–B3 / W）' : 'Base Broths (B1–B3 & Water)'}</h3>
    <div class="ref-broths">${brothsHtml}</div>

    <h3 class="ref-sub">${isJa ? 'リゾット米3品種（粒形と心白・Perla）' : 'Three Canonical Rice Varieties (Profile & Perla)'}</h3>
    <div class="ref-rice-grid">${riceHtml}</div>

    <div class="ref-rice-legend">
      <span>${isJa ? '破線楕円＝心白（Perla）／ 下線＝相対粒長' : 'Dashed ellipse = Perla (starchy core) · Bar = relative grain length'}</span>
      <span class="tnum">Carnaroli 7.2 mm · Vialone Nano 5.8 mm · Arborio 7.0 mm</span>
    </div>
    ${folio(lang, 4)}
  </section>`;
}

function recipeSheets(lang: Lang, list: Recipe[]): string {
  const out: string[] = [];
  for (let k = 0; k < list.length; k += 2) {
    const pair = list.slice(k, k + 2);
    out.push(`
    <section class="sheet sheet-recipes">
      ${pair.map((r) => `<div class="slot">${renderSpec(r, lang)}</div>`).join('<hr class="slot-rule">')}
      ${folio(lang, FRONT_PAGES + 1 + k / 2)}
    </section>`);
  }
  return out.join('');
}

interface RegionBucket {
  label: { ja: string; en: string };
  match: (r: Recipe) => boolean;
}

const REGION_BUCKETS: RegionBucket[] = [
  {
    label: { ja: 'ロンバルディア（ミラノ・マントヴァ・コモ）', en: 'Lombardy (Milan, Mantova, Como)' },
    match: (r) => r.region.en.startsWith('Lombardy'),
  },
  {
    label: { ja: 'ヴェネト（ヴェネツィア・ヴェローナ・トレヴィーゾ）', en: 'Veneto (Venice, Verona, Treviso)' },
    match: (r) => r.region.en.startsWith('Veneto'),
  },
  {
    label: { ja: 'ピエモンテ（ランゲ・アルバ・ヴェルチェッリ）', en: 'Piedmont (Langhe, Alba, Vercelli)' },
    match: (r) => r.region.en.startsWith('Piedmont'),
  },
  {
    label: { ja: 'エミリア＝ロマーニャ / カンパニア', en: 'Emilia-Romagna & Campania' },
    match: (r) => r.region.en.startsWith('Emilia') || r.region.en.startsWith('Campania'),
  },
  {
    label: { ja: 'アルプス北部・トレンティーノ・沿岸各地', en: 'Alpine North, Trentino & Coast' },
    match: (r) =>
      r.region.en.startsWith('Alpine') ||
      r.region.en.startsWith('Trentino') ||
      r.region.en.startsWith('Northern') ||
      r.region.en.startsWith('Italian'),
  },
];

function regionalIndexPage(lang: Lang, list: Recipe[]): string {
  const isJa = lang === 'ja';
  const renderBucket = (b: RegionBucket) => {
    const items = list.filter(b.match);
    const rows = items
      .map(
        (r) => `
        <li>
          <span class="tnum">${pad2(r.no)}</span>
          <span class="ref-reg-it" lang="it">${esc(r.it)}</span>
          <span class="ref-reg-page tnum">${recipePageNumber(r.no)}</span>
        </li>`
      )
      .join('');
    return `
      <div class="ref-reg">
        <h4><span>${esc(b.label[lang])}</span><small class="tnum">${items.length}</small></h4>
        <ol>${rows}</ol>
      </div>`;
  };

  // Left: Lombardy (12) + Piedmont (7) = 19; Right: Veneto (11) + Emilia/Campania (3) + Alpine/Coast (5) = 19
  const leftCol = [REGION_BUCKETS[0], REGION_BUCKETS[2]].map(renderBucket).join('');
  const rightCol = [REGION_BUCKETS[1], REGION_BUCKETS[3], REGION_BUCKETS[4]].map(renderBucket).join('');

  return `
  <section class="sheet sheet-ref">
    <h2 class="sheet-title">${isJa ? 'イタリア地域別索引と奥付' : 'Regional Index & Colophon'}</h2>
    <p class="sheet-lead">${
      isJa
        ? 'ポー川流域の米どころからヴェネツィア湾、ナポリまで——全38皿を産地別に引く。'
        : 'All 38 classics indexed by regional origin, from the Po Valley rice plains to the Venetian lagoon and Campania.'
    }</p>

    <div class="ref-regions">
      <div class="ref-reg-col">${leftCol}</div>
      <div class="ref-reg-col">${rightCol}</div>
    </div>

    <div class="colophon-block">
      <div>
        <div class="colophon-brand" lang="it">IL RISOTTO</div>
        <p>${
          isJa
            ? '38 Authentic Italian Classics — 『LA PASTA』と対をなすイタリア古典リゾットの手引き。北イタリアの米どころと沿岸に伝わる38皿を、共通の基本ループと3種のブロード・3品種の米からの差分でまとめた。'
            : '38 Authentic Italian Classics — Companion volume to LA PASTA. Thirty-eight traditional risotti from Northern Italy and the coast, written as concise variations on one shared Base Loop, three broths, and three canonical rice varieties.'
        }</p>
      </div>
      <div>
        <p><strong>${isJa ? '判型・頁数：' : 'Format: '}</strong>${isJa ? 'A4縦 · 24頁（両面12枚）' : 'A4 Portrait · 24 Pages (12 Duplex Sheets)'}</p>
        <p><strong>${isJa ? '分量基準：' : 'Baseline: '}</strong>${isJa ? '1人前＝生米 80g' : '1 serving = 80g raw rice'}</p>
        <p><strong>${isJa ? '図版：' : 'Illustrations: '}</strong>${isJa ? 'すべて描き下ろしのモノクロ線画（写真不使用）' : 'Original monochrome line drawings, no photographs'}</p>
      </div>
    </div>
    ${folio(lang, 24)}
  </section>`;
}

export function buildBook(lang: Lang): string {
  return (
    cover(lang) +
    contents(lang, RECIPES) +
    baseLoopPage(lang) +
    brothsAndRicePage(lang) +
    recipeSheets(lang, RECIPES) +
    regionalIndexPage(lang, RECIPES)
  );
}
