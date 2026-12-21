import type { L, ModuleId, Recipe } from '../src/types.ts';
import { MODULES } from '../src/data/modules.ts';
import { BASE_BROTHS, BASE_LOOP_STAGES, RICE_VARIETIES } from '../src/data/brothsAndRice.ts';
import { RECIPES } from '../src/data/recipes/index.ts';
import { MOTIF_ART, RICE_GRAIN_ART } from '../src/render/risotto-art.ts';

const errors: string[] = [];

function fail(msg: string): void {
  errors.push(msg);
}

const JP_CHAR_RE = /[\u3040-\u30ff\u3400-\u9fff]/;
const PLACEHOLDER_RE = /\b(TODO|TBD)\b|\.\.\./i;
const CHEESE_EN_RE = /\b(parmigiano|pecorino|cheese|grana|fontina|taleggio|gorgonzola|mozzarella|provola|monte veronese|castelmagno)\b/i;
const CHEESE_JA_RE = /(パルミジャーノ|ペコリーノ|チーズ|グラナ|フォンティーナ|タレッジョ|ゴルゴンゾーラ|モッツァレラ|プロヴォラ|モンテ・ヴェロネーゼ|カステルマーニョ)/;

function checkL(val: L, ctx: string): void {
  if (!val || typeof val.ja !== 'string' || val.ja.trim() === '') {
    fail(`${ctx}: missing/empty .ja`);
  }
  if (!val || typeof val.en !== 'string' || val.en.trim() === '') {
    fail(`${ctx}: missing/empty .en`);
  }
  if (val.ja && PLACEHOLDER_RE.test(val.ja)) {
    fail(`${ctx}.ja contains placeholder: "${val.ja}"`);
  }
  if (val.en && PLACEHOLDER_RE.test(val.en)) {
    fail(`${ctx}.en contains placeholder: "${val.en}"`);
  }
  if (val.en && JP_CHAR_RE.test(val.en)) {
    fail(`${ctx}.en contains Japanese characters: "${val.en}"`);
  }
}

function normalizeKey(text: string): string {
  return text
    .replace(/（[^）]*）/g, '')
    .replace(/\([^)]*\)/g, '')
    .trim()
    .toLowerCase();
}

// 1. Catalog integrity
if (RECIPES.length !== 38) {
  fail(`Expected exactly 38 recipes, found ${RECIPES.length}`);
}

const seenSlugs = new Set<string>();
const seenIt = new Set<string>();
const moduleOrder: ModuleId[] = ['core', 'veg', 'forest', 'meat', 'seafood', 'divergent'];
const expectedCounts: Record<ModuleId, number> = {
  core: 6,
  veg: 9,
  forest: 4,
  meat: 9,
  seafood: 7,
  divergent: 3,
};
const actualCounts: Record<ModuleId, number> = {
  core: 0,
  veg: 0,
  forest: 0,
  meat: 0,
  seafood: 0,
  divergent: 0,
};

let lastModuleIdx = -1;

RECIPES.forEach((r: Recipe, idx: number) => {
  const ctx = `Recipe #${r.no} (${r.slug})`;

  if (r.no !== idx + 1) {
    fail(`${ctx}: non-sequential no (expected ${idx + 1}, got ${r.no})`);
  }
  if (seenSlugs.has(r.slug)) {
    fail(`${ctx}: duplicate slug "${r.slug}"`);
  }
  seenSlugs.add(r.slug);

  if (seenIt.has(r.it)) {
    fail(`${ctx}: duplicate canonical Italian title "${r.it}"`);
  }
  seenIt.add(r.it);

  const mIdx = moduleOrder.indexOf(r.module);
  if (mIdx === -1) {
    fail(`${ctx}: unknown module "${r.module}"`);
  } else {
    if (mIdx < lastModuleIdx) {
      fail(`${ctx}: module "${r.module}" is not contiguous in M1->M6 order`);
    }
    lastModuleIdx = mIdx;
    actualCounts[r.module]++;
  }

  // 2. Bilingual completeness
  checkL(r.name, `${ctx}.name`);
  checkL(r.region, `${ctx}.region`);
  if (r.riceQty) checkL(r.riceQty, `${ctx}.riceQty`);
  if (JP_CHAR_RE.test(r.brodoMl)) {
    fail(`${ctx}.brodoMl must be language-neutral (contains Japanese): "${r.brodoMl}"`);
  }
  checkL(r.soffritto, `${ctx}.soffritto`);
  checkL(r.mantecatura, `${ctx}.mantecatura`);
  checkL(r.note, `${ctx}.note`);

  // 3. Art coverage
  const svg = MOTIF_ART[r.motif];
  if (!svg || !svg.includes('<svg')) {
    fail(`${ctx}: motif "${r.motif}" has no valid SVG in risotto-art.ts`);
  }

  // 4. Timeline integrity
  if (r.timeline.length < 4) {
    fail(`${ctx}: timeline must have at least 4 steps (found ${r.timeline.length})`);
  }

  let seenNumeric = false;
  let prevNum = Number.POSITIVE_INFINITY;
  let hasZero = false;

  r.timeline.forEach((step, sIdx) => {
    checkL(step.text, `${ctx}.timeline[${sIdx}]`);
    if (step.at === 'prep') {
      if (seenNumeric) {
        fail(`${ctx}.timeline[${sIdx}]: 'prep' step appears after numeric step`);
      }
    } else if (typeof step.at === 'number') {
      seenNumeric = true;
      if (step.at > prevNum) {
        fail(`${ctx}.timeline[${sIdx}]: numeric steps must be non-increasing (${prevNum} -> ${step.at})`);
      }
      prevNum = step.at;
      if (step.at === 0) hasZero = true;
    } else {
      fail(`${ctx}.timeline[${sIdx}]: invalid 'at' value`);
    }
  });

  // 5. Ingredient <-> Timeline parity
  const tlJa = r.timeline.map((s) => s.text.ja).join(' ').toLowerCase();
  const tlEn = r.timeline.map((s) => s.text.en).join(' ').toLowerCase();

  r.ingredients.forEach((ing, iIdx) => {
    checkL(ing.name, `${ctx}.ingredients[${iIdx}].name`);
    checkL(ing.qty, `${ctx}.ingredients[${iIdx}].qty`);
    if (ing.key) checkL(ing.key, `${ctx}.ingredients[${iIdx}].key`);

    const keyJa = normalizeKey(ing.key ? ing.key.ja : ing.name.ja);
    const keyEn = normalizeKey(ing.key ? ing.key.en : ing.name.en);

    if (keyJa && !tlJa.includes(keyJa)) {
      fail(`${ctx}: ingredient "${ing.name.ja}" (key "${keyJa}") not referenced in ja timeline`);
    }
    if (keyEn && !tlEn.includes(keyEn)) {
      fail(`${ctx}: ingredient "${ing.name.en}" (key "${keyEn}") not referenced in en timeline`);
    }
  });

  // 6a. Marine seafood invariant (brodo === 'pesce' must NOT contain cheese)
  if (r.brodo === 'pesce') {
    if (r.tags.includes('cheese')) {
      fail(`${ctx}: marine seafood (brodo='pesce') must not have 'cheese' tag`);
    }
    if (CHEESE_EN_RE.test(r.mantecatura.en) || CHEESE_JA_RE.test(r.mantecatura.ja)) {
      fail(`${ctx}: marine seafood mantecatura mentions cheese`);
    }
    r.ingredients.forEach((ing, iIdx) => {
      if (CHEESE_EN_RE.test(ing.name.en) || CHEESE_JA_RE.test(ing.name.ja)) {
        fail(`${ctx}: marine seafood ingredient[${iIdx}] contains cheese ("${ing.name.en}")`);
      }
    });
  }

  // 6b. Base Loop adherence (M1–M5)
  if (r.module !== 'divergent') {
    const hasToastJa = /トスタトゥーラ/.test(tlJa);
    const hasToastEn = /toast|tostatura/i.test(tlEn);
    if (!hasToastJa) {
      fail(`${ctx}: M1-M5 recipe must include a トスタトゥーラ step in ja timeline`);
    }
    if (!hasToastEn) {
      fail(`${ctx}: M1-M5 recipe must include a toast/tostatura step in en timeline`);
    }
    if (!hasZero) {
      fail(`${ctx}: M1-M5 recipe must include a T-0m (at: 0) heat-off/mantecatura step`);
    }
  }

  // 6c. Canonical rice checks
  if (r.it === 'Risotto alla Pilota' && r.rice !== 'Vialone Nano') {
    fail(`${ctx}: Risotto alla Pilota MUST specify Vialone Nano`);
  }
  if (r.it === 'Risi e Bisi' && r.rice !== 'Vialone Nano') {
    fail(`${ctx}: Risi e Bisi MUST specify Vialone Nano`);
  }
});

// Check per-module counts
for (const modId of moduleOrder) {
  if (actualCounts[modId] !== expectedCounts[modId]) {
    fail(`Module "${modId}" count mismatch: expected ${expectedCounts[modId]}, got ${actualCounts[modId]}`);
  }
}

// Check supporting datasets (modules, broths, rice, base stages)
MODULES.forEach((m) => {
  checkL(m.name, `MODULES.${m.id}.name`);
  checkL(m.summary, `MODULES.${m.id}.summary`);
});

BASE_BROTHS.forEach((b) => {
  checkL(b.name, `BASE_BROTHS.${b.id}.name`);
  checkL(b.yield, `BASE_BROTHS.${b.id}.yield`);
  checkL(b.simmer, `BASE_BROTHS.${b.id}.simmer`);
  checkL(b.ingredients, `BASE_BROTHS.${b.id}.ingredients`);
  checkL(b.method, `BASE_BROTHS.${b.id}.method`);
  checkL(b.pairing, `BASE_BROTHS.${b.id}.pairing`);
});

RICE_VARIETIES.forEach((rv) => {
  checkL(rv.origin, `RICE_VARIETIES.${rv.id}.origin`);
  checkL(rv.profile, `RICE_VARIETIES.${rv.id}.profile`);
  checkL(rv.starch, `RICE_VARIETIES.${rv.id}.starch`);
  checkL(rv.texture, `RICE_VARIETIES.${rv.id}.texture`);
  checkL(rv.bestFor, `RICE_VARIETIES.${rv.id}.bestFor`);
  const svg = RICE_GRAIN_ART[rv.artKey];
  if (!svg || !svg.includes('<svg')) {
    fail(`RICE_VARIETIES.${rv.id}: missing comparison SVG "${rv.artKey}"`);
  }
});

BASE_LOOP_STAGES.forEach((st) => {
  checkL(st.title, `BASE_LOOP_STAGES.${st.num}.title`);
  checkL(st.desc, `BASE_LOOP_STAGES.${st.num}.desc`);
});

if (errors.length > 0) {
  console.error(`\n[validate] FAILED with ${errors.length} error(s):\n`);
  for (const err of errors) {
    console.error(`  - ${err}`);
  }
  process.exit(1);
}

console.log('[validate] OK — 38 recipes, bilingual parity, art coverage, timeline & culinary invariants verified.');
