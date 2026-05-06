import { theme as antdAlgo, type ThemeConfig } from 'antd';
import { ACTIVE_PALETTE, palettes, WHITE, type PaletteName } from './tokens/colors';
import { typography } from './tokens/typography';

export type ThemeMode = 'light' | 'dark';

/**
 * 動態組 antd ThemeConfig — palette + mode 可變
 */
export function buildAntdTheme(
  paletteName: PaletteName,
  mode: ThemeMode = 'light',
): ThemeConfig {
  const p = palettes[paletteName];
  const isDark = mode === 'dark';

  return {
    algorithm: isDark ? antdAlgo.darkAlgorithm : antdAlgo.defaultAlgorithm,
    token: {
      // brand
      colorPrimary: p.brand[6],
      colorPrimaryHover: p.brand[5],
      colorPrimaryActive: p.brand[7],
      colorPrimaryBg: isDark ? p.brand[10] : p.brand[0],
      colorPrimaryBgHover: isDark ? p.brand[9] : p.brand[1],
      colorPrimaryBorder: p.brand[3],
      colorPrimaryBorderHover: p.brand[4],
      colorPrimaryText: p.brand[7],
      colorPrimaryTextHover: p.brand[6],
      colorPrimaryTextActive: p.brand[8],
      // semantic
      colorSuccess: p.success[6],
      colorWarning: p.warning[6],
      colorError: p.error[6],
      // shape & type
      borderRadius: 6,
      fontFamily: typography.fontFamily,
      fontSize: typography.fontSize.sm,
    },
    components: {
      Layout: isDark
        ? {
            headerBg: p.neutral[10],
            siderBg: p.neutral[10],
            bodyBg: '#141414',
          }
        : {
            headerBg: WHITE,
            siderBg: WHITE,
            bodyBg: p.neutral[0],
          },
      Menu: {
        itemSelectedBg: isDark ? p.brand[9] : p.brand[1],
        itemSelectedColor: isDark ? p.brand[3] : p.brand[7],
      },
      Button: {
        primaryShadow: 'none',
      },
    },
  };
}

/**
 * 靜態主題 — 用於 .umirc.ts 的 antd 設定。
 * 必須 strip 掉 `algorithm`（Umi 不允許靜態 config 帶 algorithm，要 runtime 設定）。
 * 真正的主題在 runtime 由 <ThemeProvider> 的 buildAntdTheme(palette, mode) 提供，會 override 這份。
 */
export const antdTheme: ThemeConfig = (() => {
  const { algorithm: _algorithm, ...rest } = buildAntdTheme(ACTIVE_PALETTE, 'light');
  return rest;
})();
