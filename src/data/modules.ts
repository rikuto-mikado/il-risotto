import { l, type ModuleDef, type ModuleId, type WineId, type L } from '../types.ts';

export const MODULES: ModuleDef[] = [
  {
    id: 'core',
    code: 'M1',
    name: l('基本とチーズ', 'Core Pillars & Cheese'),
    summary: l(
      '乳化・サフラン・チーズの塩気と酸味で、基本ループの土台をつかむ6皿。',
      'Six foundational pillars mastering emulsion, saffron infusion, cheese balance, and citrus.'
    ),
    expectedCount: 6,
  },
  {
    id: 'veg',
    code: 'M2',
    name: l('野菜と豆', 'Vegetables & Legumes'),
    summary: l(
      'ヴェネトとロンバルディアを中心に、季節野菜の甘みとほろ苦さを米に吸わせる9皿。',
      'Nine seasonal Venetian and Lombard classics drawing sweetness and gentle bitterness into the grain.'
    ),
    expectedCount: 9,
  },
  {
    id: 'forest',
    code: 'M3',
    name: l('きのこと森', 'Mushrooms & Forest'),
    summary: l(
      'ポルチーニ、白トリュフ、アンズタケ、栗——山の香りを壊さず仕上げる4皿。',
      'Four woodland risotti preserving the fragile aromas of porcini, white truffle, chanterelles, and chestnuts.'
    ),
    expectedCount: 4,
  },
  {
    id: 'meat',
    code: 'M4',
    name: l('ワイン・肉・加工肉', 'Wine, Meat & Salumi'),
    summary: l(
      '赤・発泡ワイン、生ソーセージ、レバー、豆のコクを米で受け止める9皿。',
      'Nine robust Northern dishes built on great wines, pork sausage, offal, beans, and meat brodo.'
    ),
    expectedCount: 9,
  },
  {
    id: 'seafood',
    code: 'M5',
    name: l('魚介とラグーン', 'Seafood & Lagoon'),
    summary: l(
      'ヴェネツィア湾と沿岸・湖の魚介。海の魚介にはチーズを使わずオイルとだしで乳化する7皿。',
      'Seven lagoon, coastal, and lake risotti—marine dishes finished cleanly with oil and fumet, never cheese.'
    ),
    expectedCount: 7,
  },
  {
    id: 'divergent',
    code: 'M6',
    name: l('蒸し・焼き・オーブン', 'Divergent: Steamed, Seared & Baked'),
    summary: l(
      '混ぜずに蒸す、焼き固める、詰めて焼く——基本ループから枝分かれした伝統の3皿。',
      'Three regional departures from the stirred loop: covered steaming, pan-searing, and baked timbale.'
    ),
    expectedCount: 3,
  },
];

export const MODULE_MAP: Record<ModuleId, ModuleDef> = Object.fromEntries(
  MODULES.map((m) => [m.id, m])
) as Record<ModuleId, ModuleDef>;

export const WINE_LABELS: Record<WineId, L> = {
  white: l('白ワイン', 'White'),
  red: l('赤ワイン', 'Red'),
  sparkling: l('発泡ワイン', 'Sparkling'),
  none: l('なし', 'None'),
};
