import { t, type Lang, type Recipe, type Step } from '../types.ts';
import { MODULE_MAP, WINE_LABELS } from '../data/modules.ts';
import { BRODO_MAP, BRODO_SHORT } from '../data/brothsAndRice.ts';
import { renderMotifArt } from './risotto-art.ts';

export function esc(str: string): string {
  return str
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

export function pad2(n: number): string {
  return String(n).padStart(2, '0');
}

function stepLabel(step: Step, lang: Lang): string {
  if (step.at === 'prep') return lang === 'ja' ? '仕込' : 'prep';
  if (step.at === 0) return 'T-0m';
  if (step.at > 0) return `T-${step.at}m`;
  return `T+${Math.abs(step.at)}m`;
}

/** One recipe block — sized to a half A4 page, aligned with LA PASTA. */
export function renderSpec(r: Recipe, lang: Lang): string {
  const m = MODULE_MAP[r.module];
  const brodo = BRODO_MAP[r.brodo];
  const cell = (k: string, v: string, cls = '') => `<div class="mc ${cls}"><dt>${esc(k)}</dt><dd>${v}</dd></div>`;

  const labels =
    lang === 'ja'
      ? {
          module: 'モジュール',
          rice: '米',
          brodo: 'ブロード',
          wine: 'ワイン',
          time: '時間',
          soffritto: 'ソフリット',
          mantecatura: '仕上げ',
          ingredients: '材料・米80g',
          timeline: 'タイムライン・火止め＝T-0m',
          note: '要点',
          brodoLine: `${brodo.code} ${t(brodo.name, lang)}`,
          timeVal: `${r.time}分`,
        }
      : {
          module: 'Module',
          rice: 'Rice',
          brodo: 'Brodo',
          wine: 'Wine',
          time: 'Time',
          soffritto: 'Soffritto',
          mantecatura: 'Mantecatura',
          ingredients: 'Ingredients · 80g rice',
          timeline: 'Timeline · heat-off = T-0m',
          note: 'Note',
          brodoLine: `${brodo.code} ${brodo.it}`,
          timeVal: `${r.time} min`,
        };

  const riceQty = r.riceQty ? t(r.riceQty, lang) : '80g';

  const ings = r.ingredients
    .map(
      (g) =>
        `<li><span class="ing-i">${esc(t(g.name, lang))}</span><span class="ing-q tnum">${esc(t(g.qty, lang))}</span></li>`
    )
    .join('');

  const steps = r.timeline
    .map((s) => {
      const cls = s.at === 0 ? 'is-zero' : s.at === 'prep' ? 'is-prep' : s.at < 0 ? 'is-after' : '';
      return `<li class="${cls}"><span class="node" aria-hidden="true"></span><span class="tl-t tnum">${esc(stepLabel(s, lang))}</span><span class="tl-do">${esc(t(s.text, lang))}</span></li>`;
    })
    .join('');

  const brodoRow =
    r.brodoMl !== '—'
      ? `<li class="ing-brodo"><span class="ing-i">${esc(labels.brodoLine)}</span><span class="ing-q tnum">${esc(r.brodoMl)}</span></li>`
      : '';

  return `
  <article class="spec" id="dish-${esc(r.slug)}">
    <header class="spec-head">
      <span class="spec-no tnum">${pad2(r.no)}</span>
      <div class="spec-titles">
        <h3 class="spec-it" lang="it">${esc(r.it)}</h3>
        <p class="spec-name">${esc(t(r.name, lang))}<span class="spec-region">${esc(t(r.region, lang))}</span></p>
      </div>
      <figure class="spec-art">${renderMotifArt(r.motif)}<figcaption lang="it">${esc(r.rice)}</figcaption></figure>
    </header>
    <dl class="spec-meta">
      ${cell(labels.module, `<span class="tnum">${esc(m.code)}</span> ${esc(t(m.name, lang))}`, 'mc-wide')}
      ${cell(labels.rice, `<span lang="it">${esc(r.rice)}</span>`)}
      ${cell(labels.brodo, esc(t(BRODO_SHORT[r.brodo], lang)))}
      ${cell(labels.wine, esc(t(WINE_LABELS[r.wine], lang)))}
      ${cell(labels.time, `<span class="tnum">${esc(labels.timeVal)}</span>`)}
    </dl>
    <dl class="spec-meta spec-meta-sub">
      ${cell(labels.soffritto, esc(t(r.soffritto, lang)))}
      ${cell(labels.mantecatura, esc(t(r.mantecatura, lang)))}
    </dl>
    <div class="spec-body">
      <section class="spec-ing">
        <h4 class="spec-h">${esc(labels.ingredients)}</h4>
        <ul>
          <li class="ing-rice"><span class="ing-i" lang="it">${esc(r.rice)}</span><span class="ing-q tnum">${esc(riceQty)}</span></li>
          ${brodoRow}
          ${ings}
        </ul>
      </section>
      <section class="spec-tl">
        <h4 class="spec-h">${esc(labels.timeline)}</h4>
        <ol class="axis">${steps}</ol>
      </section>
    </div>
    <p class="spec-note"><span class="spec-note-k">${esc(labels.note)}</span>${esc(t(r.note, lang))}</p>
  </article>`;
}
