import type { MotifId } from '../types.ts';

export type RiceArtKey = 'grain-carnaroli' | 'grain-vialone-nano' | 'grain-arborio';

/**
 * Page 4 botanical rice-grain comparisons (1px monochrome line art).
 * viewBox="0 0 120 56" — shows silhouette, proportion, crease, and internal starchy perla.
 */
export const RICE_GRAIN_ART: Record<RiceArtKey, string> = {
  'grain-carnaroli': `<svg class="risotto-art grain-art" viewBox="0 0 120 56" aria-hidden="true">
    <path d="M16 30 C16 20, 34 15, 62 15 C88 15, 104 20, 104 28 C104 36, 88 41, 60 41 C34 41, 16 37, 16 30 Z" />
    <path d="M22 29 C38 25, 76 24, 98 28" stroke-dasharray="1.5 1.5" />
    <ellipse cx="62" cy="29" rx="18" ry="5.5" stroke-dasharray="2 2" />
    <path d="M16 48 L104 48" />
    <path d="M16 45 L16 51 M104 45 L104 51" />
  </svg>`,

  'grain-vialone-nano': `<svg class="risotto-art grain-art" viewBox="0 0 120 56" aria-hidden="true">
    <path d="M27 29 C27 16, 43 11, 61 11 C79 11, 93 17, 93 28 C93 39, 79 45, 60 45 C42 45, 27 40, 27 29 Z" />
    <path d="M33 28 C46 24, 72 24, 87 28" stroke-dasharray="1.5 1.5" />
    <ellipse cx="60" cy="28" rx="16" ry="9" stroke-dasharray="2 2" />
    <path d="M27 50 L93 50" />
    <path d="M27 47 L27 53 M93 47 L93 53" />
  </svg>`,

  'grain-arborio': `<svg class="risotto-art grain-art" viewBox="0 0 120 56" aria-hidden="true">
    <path d="M18 30 C18 17, 36 12, 61 12 C86 12, 102 18, 102 28 C102 38, 86 44, 60 44 C36 44, 18 40, 18 30 Z" />
    <path d="M25 29 C42 25, 74 25, 95 28" stroke-dasharray="1.5 1.5" />
    <ellipse cx="60" cy="28" rx="24" ry="8.5" stroke-dasharray="2 2" />
    <path d="M18 50 L102 50" />
    <path d="M18 47 L18 53 M102 47 L102 53" />
  </svg>`,
};

/**
 * Recipe card 1px monochrome botanical / ingredient / vessel motifs.
 * viewBox="0 0 80 48"
 */
export const MOTIF_ART: Record<MotifId, string> = {
  saffron: `<svg class="risotto-art" viewBox="0 0 80 48" aria-hidden="true">
    <path d="M40 44 C40 32, 39 24, 34 15" />
    <path d="M40 44 C40 30, 41 20, 43 10" />
    <path d="M40 44 C41 33, 45 25, 52 17" />
    <path d="M34 15 C31 11, 27 10, 24 12 C27 14, 30 16, 34 15 Z" />
    <path d="M43 10 C42 6, 44 4, 47 5 C47 8, 45 10, 43 10 Z" />
    <path d="M52 17 C55 14, 59 14, 61 17 C58 19, 55 19, 52 17 Z" />
    <path d="M29 36 C33 34, 37 35, 40 39 C43 35, 47 34, 51 36" />
  </svg>`,

  cheese: `<svg class="risotto-art" viewBox="0 0 80 48" aria-hidden="true">
    <path d="M14 34 L58 14 L68 23 L24 41 Z" />
    <path d="M14 34 L14 41 L24 41" />
    <path d="M68 23 L68 33 L24 41" />
    <path d="M58 14 C62 17, 65 20, 68 23" />
    <circle cx="40" cy="31" r="1.4" />
    <circle cx="51" cy="27" r="1.1" />
    <circle cx="31" cy="35" r="1" />
    <path d="M56 32 C58 31, 61 31, 63 30" />
  </svg>`,

  lemon: `<svg class="risotto-art" viewBox="0 0 80 48" aria-hidden="true">
    <path d="M18 28 C18 18, 28 13, 40 13 C52 13, 62 18, 62 28 C62 37, 52 41, 40 41 C28 41, 18 37, 18 28 Z" />
    <path d="M18 28 C14 28, 13 26, 15 24 C16 23, 18 24, 19 25" />
    <path d="M62 28 C66 28, 67 26, 65 24 C64 23, 62 24, 61 25" />
    <path class="occ" d="M40 13 C42 7, 50 5, 57 7 C53 12, 46 14, 40 13 Z" />
    <path d="M42 12 L52 8" />
    <circle cx="32" cy="24" r="0.6" />
    <circle cx="37" cy="29" r="0.6" />
    <circle cx="46" cy="25" r="0.6" />
  </svg>`,

  'pea-pod': `<svg class="risotto-art" viewBox="0 0 80 48" aria-hidden="true">
    <path d="M14 33 C24 17, 46 11, 66 15 C58 31, 37 40, 14 33 Z" />
    <path d="M16 32 C31 24, 48 18, 65 15" />
    <circle class="occ" cx="29" cy="29" r="4.2" />
    <circle class="occ" cx="41" cy="25" r="4.5" />
    <circle class="occ" cx="53" cy="21" r="3.8" />
    <path d="M66 15 C69 13, 71 11, 72 9" />
  </svg>`,

  radicchio: `<svg class="risotto-art" viewBox="0 0 80 48" aria-hidden="true">
    <path d="M18 36 C25 29, 36 22, 54 14 C60 11, 65 11, 68 14 C64 20, 56 26, 44 32 C34 37, 25 39, 18 36 Z" />
    <path d="M18 36 C28 31, 42 24, 62 15" />
    <path d="M22 33 C28 24, 38 16, 51 10 C55 8, 59 9, 60 11" />
    <path d="M26 36 C36 37, 48 35, 58 29 C62 26, 65 23, 66 20" />
    <path d="M13 38 L18 36" />
  </svg>`,

  asparagus: `<svg class="risotto-art" viewBox="0 0 80 48" aria-hidden="true">
    <path d="M14 34 L54 14" />
    <path d="M16 38 L56 18" />
    <path d="M54 14 L64 11 L56 18 Z" />
    <path d="M46 18 L51 16 M50 20 L55 17 M40 21 L44 19" />
    <path class="occ" d="M20 40 L60 22 L62 25 L22 43 Z" />
    <path d="M60 22 L69 19 L62 25 Z" />
  </svg>`,

  pumpkin: `<svg class="risotto-art" viewBox="0 0 80 48" aria-hidden="true">
    <path d="M16 32 C24 14, 56 14, 64 32 C54 39, 26 39, 16 32 Z" />
    <path d="M22 31 C28 19, 52 19, 58 31" />
    <ellipse cx="34" cy="29" rx="2.4" ry="1.3" transform="rotate(-15 34 29)" />
    <ellipse cx="41" cy="28" rx="2.4" ry="1.3" />
    <ellipse cx="47" cy="29" rx="2.4" ry="1.3" transform="rotate(15 47 29)" />
    <path d="M14 33 C25 43, 55 43, 66 33" />
  </svg>`,

  artichoke: `<svg class="risotto-art" viewBox="0 0 80 48" aria-hidden="true">
    <path d="M40 44 L40 35" />
    <path d="M37 44 L37 35 M43 44 L43 35" />
    <path d="M40 36 C28 36, 22 27, 25 18 C29 12, 34 9, 40 8 C46 9, 51 12, 55 18 C58 27, 52 36, 40 36 Z" />
    <path class="occ" d="M31 33 C28 25, 31 18, 40 13 C49 18, 52 25, 49 33 C44 35, 36 35, 31 33 Z" />
    <path d="M35 33 C34 26, 36 21, 40 17 C44 21, 46 26, 45 33" />
    <path d="M26 24 C29 20, 32 18, 35 17 M54 24 C51 20, 48 18, 45 17" />
  </svg>`,

  porcini: `<svg class="risotto-art" viewBox="0 0 80 48" aria-hidden="true">
    <path d="M21 22 C21 11, 30 7, 40 7 C50 7, 59 11, 59 22 C52 25, 28 25, 21 22 Z" />
    <path class="occ" d="M31 23 C30 30, 27 36, 30 41 C34 43, 46 43, 50 41 C53 36, 50 30, 49 23 Z" />
    <path d="M24 22 C32 25, 48 25, 56 22" />
    <path d="M36 28 L35 36 M43 29 L44 37" stroke-dasharray="1.5 1.5" />
  </svg>`,

  truffle: `<svg class="risotto-art" viewBox="0 0 80 48" aria-hidden="true">
    <path d="M24 28 C21 20, 26 12, 35 11 C40 8, 49 9, 54 14 C60 17, 61 26, 56 33 C51 39, 41 41, 33 38 C27 37, 25 33, 24 28 Z" />
    <path d="M30 20 C35 18, 41 21, 45 18 C49 16, 52 19, 54 22" />
    <path d="M28 29 C34 27, 40 31, 46 28 C50 26, 53 28, 55 30" />
    <path d="M34 35 C39 33, 45 34, 50 33" />
    <circle cx="38" cy="24" r="1" />
    <circle cx="47" cy="23" r="1" />
  </svg>`,

  chestnut: `<svg class="risotto-art" viewBox="0 0 80 48" aria-hidden="true">
    <path d="M40 8 C43 13, 56 17, 58 29 C59 37, 51 41, 40 41 C29 41, 21 37, 22 29 C24 17, 37 13, 40 8 Z" />
    <path d="M28 37 C34 33, 46 33, 52 37" />
    <path d="M34 19 C32 24, 31 29, 32 34 M46 19 C48 24, 49 29, 48 34 M40 16 L40 33" stroke-dasharray="2 2" />
  </svg>`,

  'wine-glass': `<svg class="risotto-art" viewBox="0 0 80 48" aria-hidden="true">
    <path d="M28 8 L52 8 C54 18, 51 27, 40 28 C29 27, 26 18, 28 8 Z" />
    <path d="M29 19 C35 20, 45 20, 51 19" />
    <path d="M40 28 L40 42" />
    <path d="M30 42 L50 42" />
  </svg>`,

  sausage: `<svg class="risotto-art" viewBox="0 0 80 48" aria-hidden="true">
    <path d="M17 24 C17 17, 25 14, 34 16 C40 17, 43 21, 46 21 C49 21, 52 17, 58 16 C64 15, 67 20, 66 26 C64 33, 56 36, 48 33 C44 31, 42 28, 39 28 C36 28, 34 32, 27 33 C20 34, 17 30, 17 24 Z" />
    <path d="M42 20 L42 29 M45 21 L45 29" />
    <path d="M17 24 L12 22 M17 24 L12 27 M66 24 L71 22 M66 24 L71 27" />
  </svg>`,

  squid: `<svg class="risotto-art" viewBox="0 0 80 48" aria-hidden="true">
    <path d="M22 25 C28 16, 42 15, 50 18 L52 30 C42 33, 28 33, 22 25 Z" />
    <path d="M22 25 L14 18 L24 19 M22 25 L14 31 L24 30" />
    <path d="M51 20 C57 18, 63 18, 68 15" />
    <path d="M52 23 C58 23, 64 23, 70 22" />
    <path d="M52 26 C58 27, 63 29, 68 31" />
    <path d="M51 29 C56 32, 60 35, 65 37" />
    <circle cx="48" cy="22" r="1.2" />
  </svg>`,

  scampi: `<svg class="risotto-art" viewBox="0 0 80 48" aria-hidden="true">
    <path d="M20 30 C24 20, 36 16, 50 18 C56 19, 60 23, 59 27 C55 25, 49 25, 43 26 C35 27, 29 31, 24 36 Z" />
    <path d="M33 19 L34 28 M40 18 L41 26 M47 18 L47 25" />
    <path d="M57 20 C62 15, 67 13, 71 13" />
    <path d="M58 23 C63 20, 68 20, 72 22" />
    <path d="M20 30 L13 33 L18 36 L14 40 L24 36" />
    <circle cx="54" cy="21" r="1" />
  </svg>`,

  shellfish: `<svg class="risotto-art" viewBox="0 0 80 48" aria-hidden="true">
    <path d="M22 28 C20 17, 29 10, 40 10 C51 10, 60 17, 58 28 C54 34, 48 37, 40 38 C32 37, 26 34, 22 28 Z" />
    <path d="M35 38 L33 42 L47 42 L45 38" />
    <path d="M40 37 L40 11 M40 37 L31 13 M40 37 L49 13 M40 37 L24 19 M40 37 L56 19" />
  </svg>`,

  fish: `<svg class="risotto-art" viewBox="0 0 80 48" aria-hidden="true">
    <path d="M16 25 C25 14, 44 13, 57 23 L67 16 L65 25 L67 34 L57 27 C44 37, 25 36, 16 25 Z" />
    <path d="M28 19 C30 23, 30 27, 28 31" />
    <path d="M35 16 C39 11, 45 11, 48 16" />
    <circle cx="23" cy="23" r="1.2" />
  </svg>`,

  'pot-lid': `<svg class="risotto-art" viewBox="0 0 80 48" aria-hidden="true">
    <path d="M20 22 L60 22 L58 40 L22 40 Z" />
    <path d="M16 22 L64 22" />
    <path d="M20 22 C24 14, 56 14, 60 22" />
    <path d="M36 16 C36 12, 44 12, 44 16" />
    <path d="M15 26 L20 26 M60 26 L65 26" />
    <path d="M34 9 C34 7, 36 7, 36 5 M44 9 C44 7, 46 7, 46 5" />
  </svg>`,

  skillet: `<svg class="risotto-art" viewBox="0 0 80 48" aria-hidden="true">
    <ellipse cx="34" cy="27" rx="20" ry="9" />
    <path d="M14 27 L17 34 C22 39, 46 39, 51 34 L54 27" />
    <path d="M53 26 L71 21 L71 24 L53 29" />
    <path d="M23 27 C28 24, 40 24, 45 27" stroke-dasharray="2 2" />
  </svg>`,

  timbale: `<svg class="risotto-art" viewBox="0 0 80 48" aria-hidden="true">
    <path d="M24 14 L56 14 L60 36 L20 36 Z" />
    <ellipse class="occ" cx="40" cy="14" rx="16" ry="4.5" />
    <path d="M14 38 L66 38" />
    <path d="M28 19 L26 35 M35 19 L34 35 M45 19 L46 35 M52 19 L54 35" stroke-dasharray="1.5 2" />
  </svg>`,
};

export function renderMotifArt(motif: MotifId): string {
  return MOTIF_ART[motif];
}

export function renderRiceArt(key: RiceArtKey): string {
  return RICE_GRAIN_ART[key];
}
