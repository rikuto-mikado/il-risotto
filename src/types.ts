export type Lang = 'ja' | 'en';

export interface L {
  ja: string;
  en: string;
}

export function l(ja: string, en: string): L {
  return { ja, en };
}

export function t(text: L, lang: Lang): string {
  return text[lang];
}

export type ModuleId = 'core' | 'veg' | 'forest' | 'meat' | 'seafood' | 'divergent';
export type RiceId = 'Carnaroli' | 'Vialone Nano' | 'Arborio';
export type BrodoId = 'vegetale' | 'carne' | 'pesce' | 'acqua';
export type WineId = 'white' | 'red' | 'sparkling' | 'none';

export type MotifId =
  | 'saffron'
  | 'cheese'
  | 'lemon'
  | 'pea-pod'
  | 'radicchio'
  | 'asparagus'
  | 'pumpkin'
  | 'artichoke'
  | 'porcini'
  | 'truffle'
  | 'chestnut'
  | 'wine-glass'
  | 'sausage'
  | 'squid'
  | 'scampi'
  | 'shellfish'
  | 'fish'
  | 'pot-lid'
  | 'skillet'
  | 'timbale';

export type TagId =
  | 'cheese'
  | 'butter'
  | 'evoo'
  | 'wine'
  | 'saffron'
  | 'veg'
  | 'mushroom'
  | 'meat'
  | 'seafood'
  | 'brodoso'
  | 'sgranato'
  | 'baked'
  | 'seared'
  | 'steamed';

export interface Ingredient {
  name: L;
  qty: L;
  /** Optional keyword override for ingredient <-> timeline parity validation */
  key?: L;
}

export interface Step {
  /** 'prep' before cooking; positive = T-Nm before heat-off; 0 = T-0m heat-off/mantecatura; negative = T+Nm after heat-off */
  at: 'prep' | number;
  text: L;
}

export interface Recipe {
  no: number;
  slug: string;
  module: ModuleId;
  it: string;
  name: L;
  region: L;
  rice: RiceId;
  riceQty?: L;
  brodo: BrodoId;
  brodoMl: string;
  wine: WineId;
  time: number;
  motif: MotifId;
  soffritto: L;
  mantecatura: L;
  tags: TagId[];
  ingredients: Ingredient[];
  timeline: Step[];
  note: L;
}

export interface ModuleDef {
  id: ModuleId;
  code: string;
  name: L;
  summary: L;
  expectedCount: number;
}

export interface BaseBroth {
  id: BrodoId;
  code: string;
  it: string;
  name: L;
  yield: L;
  simmer: L;
  ingredients: L;
  method: L;
  pairing: L;
}

export interface RiceVariety {
  id: RiceId;
  artKey: 'grain-carnaroli' | 'grain-vialone-nano' | 'grain-arborio';
  origin: L;
  profile: L;
  starch: L;
  texture: L;
  bestFor: L;
}

export interface EditionMeta {
  pages: number;
  bytes: number;
}

export interface EditionsManifest {
  ja: EditionMeta;
  en: EditionMeta;
}
