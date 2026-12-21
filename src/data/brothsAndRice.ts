import { l, type BaseBroth, type BrodoId, type RiceVariety, type L } from '../types.ts';

export const BASE_BROTHS: BaseBroth[] = [
  {
    id: 'vegetale',
    code: 'B1',
    it: 'Brodo Vegetale',
    name: l('野菜のブロード', 'Vegetable Broth'),
    yield: l('約 1 L（3人分）', '~1 L (3 servings)'),
    simmer: l('45分', '45 min'),
    ingredients: l(
      '玉ねぎ 1個・人参 1本・セロリ 1本・イタリアンパセリの茎 4本・黒粒胡椒 4粒・水 1.2 L・塩 ひとつまみ',
      '1 onion, 1 carrot, 1 celery rib, 4 parsley stems, 4 black peppercorns, 1.2 L cold water, pinch of salt'
    ),
    method: l(
      '大きめに切った野菜を水から弱火にかけ、沸騰させず静かに45分煮出してこす。塩は控えめにする。',
      'Start roughly cut aromatics in cold water; simmer gently without boiling for 45 min, then strain. Keep lightly salted.'
    ),
    pairing: l(
      'チーズ・野菜・きのこ全般の基本ベース。',
      'Default base for cheese, vegetable, and mushroom risotti.'
    ),
  },
  {
    id: 'carne',
    code: 'B2',
    it: 'Brodo di Carne / Pollo',
    name: l('肉・鶏のブロード', 'Meat / Chicken Broth'),
    yield: l('約 1.2 L（3〜4人分）', '~1.2 L (3–4 servings)'),
    simmer: l('90〜120分', '90–120 min'),
    ingredients: l(
      '牛すね肉または鶏がら 400g・玉ねぎ 1個・人参 1本・セロリ 1本・ローリエ 1枚・水 1.5 L・塩 少々',
      '400g beef shin or chicken carcass, 1 onion, 1 carrot, 1 celery rib, 1 bay leaf, 1.5 L cold water, light salt'
    ),
    method: l(
      '水からゆっくり温めて丁寧にアクを取り、ごく弱い火で90〜120分煮る。こして表面の余分な脂を除く。',
      'Bring slowly from cold water, skim thoroughly, and barely simmer 90–120 min. Strain and degrease the surface.'
    ),
    pairing: l(
      'ミラネーゼ、赤ワイン系、肉・ソーセージ・レバー系に。',
      'Essential for Milanese, red-wine, meat, sausage, and offal risotti.'
    ),
  },
  {
    id: 'pesce',
    code: 'B3',
    it: 'Brodo di Pesce / Fumet',
    name: l('魚介のブロード（フュメ）', 'Fish & Shellfish Fumet'),
    yield: l('約 1 L（3人分）', '~1 L (3 servings)'),
    simmer: l('25〜30分', '25–30 min'),
    ingredients: l(
      '白身魚の中骨やえびの殻 350g・玉ねぎ 1/2個・セロリ 1/2本・パセリの茎・白ワイン 50 ml・水 1.1 L',
      '350g white-fish bones or prawn shells, 1/2 onion, 1/2 celery rib, parsley stems, 50 ml white wine, 1.1 L water'
    ),
    method: l(
      '血合いを除いた骨・殻と香味野菜を水から煮立て、アクを取って25〜30分だけ静かに煮出し、すぐこす（長く煮ると苦味が出る）。',
      'Rinse bones clean of blood; simmer gently with aromatics for 25–30 min only (longer turns bitter), skim, and strain fine.'
    ),
    pairing: l(
      '海の魚介・ヴェネツィア湾の料理全般。チーズは一切合わせない。',
      'Coastal and Venetian lagoon risotti. Never paired with cheese.'
    ),
  },
  {
    id: 'acqua',
    code: 'W',
    it: 'Acqua Salata',
    name: l('塩を加えた湯', 'Hot Salted Water'),
    yield: l('必要量', 'As needed'),
    simmer: l('沸かすのみ', 'Boil only'),
    ingredients: l('湯 320 ml・塩 ひとつまみ', '320 ml hot water, pinch of salt'),
    method: l(
      '具材や豚ひき肉（ピスト）の旨みを主役にする蒸し炊きなど、余計な香りを足したくないときに使う。',
      'Neutral hot liquid used when pork pisto, bean broth, or ultra-delicate aromas should remain unmasked.'
    ),
    pairing: l(
      'ピロータ（蒸し炊き）や、具材の出汁だけで仕上げたいときに。',
      'Steamed Pilota or dishes where the ingredients provide all the flavor.'
    ),
  },
];

export const BRODO_MAP: Record<BrodoId, BaseBroth> = Object.fromEntries(
  BASE_BROTHS.map((b) => [b.id, b])
) as Record<BrodoId, BaseBroth>;

export const BRODO_SHORT: Record<BrodoId, L> = {
  vegetale: l('B1 野菜', 'B1 Veg'),
  carne: l('B2 肉/鶏', 'B2 Meat'),
  pesce: l('B3 魚介', 'B3 Fish'),
  acqua: l('W 湯', 'W Water'),
};

export const RICE_VARIETIES: RiceVariety[] = [
  {
    id: 'Carnaroli',
    artKey: 'grain-carnaroli',
    origin: l('ピエモンテ / ロンバルディア（1945年育成）', 'Piedmont / Lombardy (bred 1945)'),
    profile: l('細長い大粒で、芯がしっかりしている。長さ約 7.2 mm。', 'Long, slender, sturdy grain (~7.2 mm) with a tight hull.'),
    starch: l('アミロースが多く（約24%）、煮崩れにくい。', 'High amylose (~24%); resists overcooking and breakage.'),
    texture: l('中心にほどよいアルデンテを残しながら、つやのあるとろみが出る。', 'Holds a crisp al dente core while building an even, glossy emulsion.'),
    bestFor: l('ミラネーゼ、パルミジャーナ、きのこ、ワイン系など万能の基準米。', 'All-purpose benchmark: Milanese, Parmigiana, mushrooms, wine risotti.'),
  },
  {
    id: 'Vialone Nano',
    artKey: 'grain-vialone-nano',
    origin: l('ヴェネト（ヴェローナ平野・イゾラ・デッラ・スカラ）', 'Veneto (Verona plain, Isola della Scala)'),
    profile: l('短く丸みのある中粒。長さ約 5.8 mm、幅広でよく膨らむ。', 'Short, plump, rounded semifino grain (~5.8 mm) with high absorption.'),
    starch: l('だしを吸う力が強く、少し短い時間でクリーミーに仕上がる。', 'Absorbs brodo rapidly, yielding velvety body in slightly less time.'),
    texture: l('ふっくらとまとまり、汁気多め（ブロドーゾ）や蒸し炊きに向く。', 'Plump and cohesive; excels in brodoso (soupy) or covered steamed styles.'),
    bestFor: l('リジ・エ・ビジ、ラディッキオ、イゾラーナ、海の魚介、ピロータ。', 'Risi e Bisi, Radicchio, Isolana, Venetian lagoon seafood, alla Pilota.'),
  },
  {
    id: 'Arborio',
    artKey: 'grain-arborio',
    origin: l('ピエモンテ（ヴェルチェッリ県アルボーリオ村）', 'Piedmont (Arborio, Vercelli)'),
    profile: l('大粒でふっくらした楕円形。長さ約 7.0 mm、大きな心白（ペルラ）。', 'Large, broad oval grain (~7.0 mm) with a pronounced starchy perla.'),
    starch: l('表面からでんぷんがよく出て、バター控えめでも濃厚なとろみが出る。', 'Generous surface starch release creates rich creaminess even with modest fat.'),
    texture: l('外側は柔らかく口当たりがよい。火を入れすぎない見極めが大切。', 'Plush, enveloping exterior; pull slightly early to protect the core.'),
    bestFor: l('クアトロ・フォルマッジ、家庭的な野菜・豆・オーブン焼きに。', 'Quattro Formaggi, homestyle cheese, vegetable, and baked rice dishes.'),
  },
];

export interface BaseStage {
  num: string;
  time: string;
  it: string;
  title: L;
  desc: L;
}

export const BASE_LOOP_STAGES: BaseStage[] = [
  {
    num: '01',
    time: 'T-22m',
    it: 'Soffritto',
    title: l('ソフリット（香味を炒める）', 'Soffritto (Gentle Sweat)'),
    desc: l(
      'みじん切りの玉ねぎやエシャロットをバターまたはオリーブオイルで弱火にかけ、色づかせず透き通るまでじっくり甘みを引き出す。',
      'Sweat finely minced onion or shallot in butter or olive oil over low heat until translucent and sweet—never browned.'
    ),
  },
  {
    num: '02',
    time: 'T-18m',
    it: 'Tostatura',
    title: l('トスタトゥーラ（米を炒める）', 'Tostatura (Toasting the Grain)'),
    desc: l(
      '洗わない生米を中火で2〜3分炒め、粒の縁が半透明になり指で触れないほど熱くなるまで油をからめて、煮崩れを防ぐ。',
      'Stir unwashed raw rice over medium heat 2–3 min until the edges turn translucent and grains are too hot to pinch, sealing the core.'
    ),
  },
  {
    num: '03',
    time: 'T-16m',
    it: 'Sfumatura',
    title: l('スフマトゥーラ（ワインを飛ばす）', 'Sfumatura (Deglazing with Wine)'),
    desc: l(
      '常温〜軽く温めたワイン（使用時）を注ぎ、アルコール臭が完全に飛んで酸味と香りだけが残るまで煮詰める。',
      'Pour in wine (when called for) and cook stirring until the raw alcohol smell vanishes completely, leaving only acidity and aroma.'
    ),
  },
  {
    num: '04',
    time: 'T-15m → T-0m',
    it: 'Cottura',
    title: l('コットゥーラ（ブロードで炊く）', 'Cottura (Ladled Simmering)'),
    desc: l(
      '熱いブロードをお玉1杯ずつ加え、米がひたひたに浸る状態を15〜18分保つ。焦げ付かず粒を折らないよう時折やさしく混ぜる。',
      'Add simmering brodo a ladle at a time, keeping rice barely submerged for 15–18 min; stir gently and periodically so grains neither scorch nor break.'
    ),
  },
  {
    num: '05',
    time: 'T-0m → T+2m',
    it: 'Mantecatura & Riposo',
    title: l('マンテカトゥーラと休ませ', 'Mantecatura & Riposo'),
    desc: l(
      'アルデンテで必ず火を止め、冷たい角切りバターとチーズ（またはオイル）を加えて力強く乳化（アッロンダ）。ふたをして1〜2分休ませる。',
      'Pull off the heat while still al dente, beat in cold cubed butter and cheese (or EVOO) until glossy and wave-like (all’onda), then cover and rest 1–2 min.'
    ),
  },
];
