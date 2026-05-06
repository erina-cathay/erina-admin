/**
 * Design tokens — 11 階梯度色彩系統
 *
 * 來源：roveutility.css（green / blue / purple 三套 brand palette）
 *
 * 階梯語意：
 *   1-2  app / subtle background
 *   3    UI element bg / hover
 *   4    border
 *   5    UI element bg (active)
 *   6-7  solid color (primary, accessible foreground)
 *   8    hovered solid
 *   9-11 darker text / pressed states
 */

export type Scale = readonly [
  string, string, string, string, string, string,
  string, string, string, string, string,
];

const NEUTRAL: Scale = [
  '#FCFCFC', '#F5F5F5', '#E9E9E9', '#BDBDBD', '#A8A8A8', '#929292',
  '#808080', '#666666', '#525252', '#3D3D3D', '#292929',
];

const SUCCESS: Scale = [
  '#F4FBF8', '#EAFCF0', '#D5F9E2', '#AAEEC4', '#55CC89', '#2BB56C',
  '#00994E', '#008644', '#00733B', '#006031', '#004D27',
];

const WARNING: Scale = [
  '#FFFAF4', '#FFF4EA', '#FFEAD5', '#FFD4AA', '#FFA755', '#F3902B',
  '#DE7800', '#C26900', '#A75A00', '#8B4B00', '#6F3C00',
];

const ERROR: Scale = [
  '#FFF4F4', '#FFEAEA', '#FFD5D5', '#FFAAAA', '#FF555C', '#F53540',
  '#E21D28', '#C61923', '#AA161E', '#8D1219', '#710F14',
];

const GREEN_BRAND: Scale = [
  '#F4FBF8', '#EAFCF0', '#D5F9E2', '#AAEEC4', '#55CC89', '#2BB56C',
  '#00994E', '#008644', '#00733B', '#006031', '#004D27',
];

const BLUE_BRAND: Scale = [
  '#F4F9FF', '#EBF4FC', '#D7E8F9', '#AAD2FF', '#55A4FC', '#2B8DED',
  '#1176D9', '#0F67BE', '#0D59A3', '#0B4A88', '#093B6D',
];

const PURPLE_BRAND: Scale = [
  '#F4F6FF', '#F0F2FD', '#E1E5FA', '#C3CAF5', '#758AFD', '#5E74F1',
  '#4A61E2', '#4155C6', '#3849AA', '#2E3D8D', '#253171',
];

export interface Palette {
  brand: Scale;
  success: Scale;
  warning: Scale;
  error: Scale;
  neutral: Scale;
}

export const palettes: Record<'green' | 'blue' | 'purple', Palette> = {
  green:  { brand: GREEN_BRAND,  success: SUCCESS, warning: WARNING, error: ERROR, neutral: NEUTRAL },
  blue:   { brand: BLUE_BRAND,   success: SUCCESS, warning: WARNING, error: ERROR, neutral: NEUTRAL },
  purple: { brand: PURPLE_BRAND, success: SUCCESS, warning: WARNING, error: ERROR, neutral: NEUTRAL },
};

export type PaletteName = keyof typeof palettes;

/**
 * 預設啟用 palette。要切換改這裡（或之後做 runtime ConfigProvider 切換）。
 */
export const ACTIVE_PALETTE: PaletteName = 'green';

const ACTIVE = palettes[ACTIVE_PALETTE];

export const WHITE = '#FFFFFF';
export const BLACK = '#000000';

/**
 * Step helper — 1-indexed for readability（colors.scales.brand.step(7) === scale[6]）
 */
function step(scale: Scale, n: number): string {
  return scale[Math.min(11, Math.max(1, n)) - 1];
}

/**
 * 對外 API：full scales + semantic aliases
 *
 * - colors.scales.brand[6] → primary 顏色（0-indexed 陣列）
 * - colors.scales.brand.step(7) → 同上但 1-indexed（推薦讀法）
 * - colors.brand.primary → 語意化捷徑
 */
export const colors = {
  scales: {
    brand: Object.assign([...ACTIVE.brand], { step: (n: number) => step(ACTIVE.brand, n) }),
    success: Object.assign([...ACTIVE.success], { step: (n: number) => step(ACTIVE.success, n) }),
    warning: Object.assign([...ACTIVE.warning], { step: (n: number) => step(ACTIVE.warning, n) }),
    error: Object.assign([...ACTIVE.error], { step: (n: number) => step(ACTIVE.error, n) }),
    neutral: Object.assign([...ACTIVE.neutral], { step: (n: number) => step(ACTIVE.neutral, n) }),
  },
  brand: {
    primary: step(ACTIVE.brand, 7),
    primaryHover: step(ACTIVE.brand, 6),
    primaryActive: step(ACTIVE.brand, 8),
    bg: step(ACTIVE.brand, 1),
    bgSubtle: step(ACTIVE.brand, 2),
    border: step(ACTIVE.brand, 4),
  },
  semantic: {
    success: step(ACTIVE.success, 7),
    warning: step(ACTIVE.warning, 7),
    error: step(ACTIVE.error, 7),
    info: step(ACTIVE.brand, 7),
  },
  neutral: {
    text: step(ACTIVE.neutral, 11),
    textSecondary: step(ACTIVE.neutral, 7),
    textDisabled: step(ACTIVE.neutral, 5),
    border: step(ACTIVE.neutral, 3),
    borderSubtle: step(ACTIVE.neutral, 2),
    bg: WHITE,
    bgSubtle: step(ACTIVE.neutral, 1),
    bgLayout: step(ACTIVE.neutral, 2),
  },
  white: WHITE,
  black: BLACK,
} as const;

export type ColorTokens = typeof colors;
