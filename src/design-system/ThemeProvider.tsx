import { ConfigProvider } from 'antd';
import zhTW from 'antd/locale/zh_TW';
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import { ACTIVE_PALETTE, BLACK, WHITE, palettes, type PaletteName } from './tokens/colors';
import { buildAntdTheme, type ThemeMode } from './theme';

export type ThemeModeChoice = ThemeMode | 'system';

interface ThemeContextValue {
  /** 使用者選的偏好（可能是 'system'） */
  modeChoice: ThemeModeChoice;
  /** 實際解析後套用的 mode（'system' 解析成 'light' 或 'dark'） */
  mode: ThemeMode;
  palette: PaletteName;
  setPalette: (p: PaletteName) => void;
  setMode: (m: ThemeModeChoice) => void;
  toggleMode: () => void;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

const STORAGE_KEY = 'erina-theme';
const TRANSITION_MS = 220;

interface StoredTheme {
  palette: PaletteName;
  mode: ThemeModeChoice;
}

function loadStored(): StoredTheme {
  if (typeof window === 'undefined') {
    return { palette: ACTIVE_PALETTE, mode: 'system' };
  }
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { palette: ACTIVE_PALETTE, mode: 'system' };
    const parsed = JSON.parse(raw) as Partial<StoredTheme>;
    const validModes: ThemeModeChoice[] = ['light', 'dark', 'system'];
    return {
      palette:
        parsed.palette && parsed.palette in palettes
          ? parsed.palette
          : ACTIVE_PALETTE,
      mode:
        parsed.mode && validModes.includes(parsed.mode as ThemeModeChoice)
          ? (parsed.mode as ThemeModeChoice)
          : 'system',
    };
  } catch {
    return { palette: ACTIVE_PALETTE, mode: 'system' };
  }
}

function getSystemMode(): ThemeMode {
  if (typeof window === 'undefined' || !window.matchMedia) return 'light';
  return window.matchMedia('(prefers-color-scheme: dark)').matches
    ? 'dark'
    : 'light';
}

function injectCssVars(palette: PaletteName, mode: ThemeMode): void {
  if (typeof document === 'undefined') return;
  const root = document.documentElement;
  const p = palettes[palette];

  (Object.keys(p) as Array<keyof typeof p>).forEach((category) => {
    p[category].forEach((hex, idx) => {
      root.style.setProperty(`--${category}-${idx + 1}`, hex);
    });
  });
  root.style.setProperty('--neutral-white', WHITE);
  root.style.setProperty('--neutral-black', BLACK);

  root.style.setProperty(
    '--bg-page',
    mode === 'dark' ? p.neutral[10] : p.neutral[0],
  );
  root.style.setProperty(
    '--text-primary',
    mode === 'dark' ? p.neutral[1] : p.neutral[10],
  );

  root.dataset.palette = palette;
  root.dataset.theme = mode;
  document.body.style.colorScheme = mode;
}

function injectTransitionStyle(): void {
  if (typeof document === 'undefined') return;
  if (document.getElementById('erina-theme-transition-style')) return;
  const el = document.createElement('style');
  el.id = 'erina-theme-transition-style';
  el.textContent = `
.theme-transitioning,
.theme-transitioning *,
.theme-transitioning *::before,
.theme-transitioning *::after {
  transition: background-color ${TRANSITION_MS}ms ease,
              color ${TRANSITION_MS}ms ease,
              border-color ${TRANSITION_MS}ms ease,
              fill ${TRANSITION_MS}ms ease,
              stroke ${TRANSITION_MS}ms ease,
              box-shadow ${TRANSITION_MS}ms ease !important;
  transition-delay: 0s !important;
}
`;
  document.head.appendChild(el);
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [{ palette, mode: modeChoice }, setState] =
    useState<StoredTheme>(loadStored);
  const [systemMode, setSystemMode] = useState<ThemeMode>(getSystemMode);
  const transitionTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Listen to OS color-scheme changes
  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mql = window.matchMedia('(prefers-color-scheme: dark)');
    const handler = (e: MediaQueryListEvent) => {
      setSystemMode(e.matches ? 'dark' : 'light');
    };
    mql.addEventListener('change', handler);
    return () => mql.removeEventListener('change', handler);
  }, []);

  // Resolve actual mode (system → light/dark)
  const mode: ThemeMode = modeChoice === 'system' ? systemMode : modeChoice;

  // Inject transition style once
  useEffect(() => {
    injectTransitionStyle();
  }, []);

  // Apply CSS vars + persist on every change (with transition class)
  useEffect(() => {
    document.documentElement.classList.add('theme-transitioning');
    if (transitionTimer.current) clearTimeout(transitionTimer.current);
    transitionTimer.current = setTimeout(() => {
      document.documentElement.classList.remove('theme-transitioning');
    }, TRANSITION_MS);

    injectCssVars(palette, mode);

    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ palette, mode: modeChoice }),
      );
    } catch {
      // ignore quota errors
    }

    return () => {
      if (transitionTimer.current) clearTimeout(transitionTimer.current);
    };
  }, [palette, mode, modeChoice]);

  const setPalette = useCallback((p: PaletteName) => {
    setState((s) => ({ ...s, palette: p }));
  }, []);

  const setMode = useCallback((m: ThemeModeChoice) => {
    setState((s) => ({ ...s, mode: m }));
  }, []);

  const toggleMode = useCallback(() => {
    setState((s) => {
      // toggle just flips light <-> dark; if currently 'system', go to opposite of resolved
      if (s.mode === 'system') {
        return { ...s, mode: getSystemMode() === 'dark' ? 'light' : 'dark' };
      }
      return { ...s, mode: s.mode === 'light' ? 'dark' : 'light' };
    });
  }, []);

  const ctxValue = useMemo<ThemeContextValue>(
    () => ({
      palette,
      mode,
      modeChoice,
      setPalette,
      setMode,
      toggleMode,
    }),
    [palette, mode, modeChoice, setPalette, setMode, toggleMode],
  );

  const themeCfg = useMemo(() => buildAntdTheme(palette, mode), [palette, mode]);

  return (
    <ThemeContext.Provider value={ctxValue}>
      <ConfigProvider locale={zhTW} theme={themeCfg}>
        {children}
      </ConfigProvider>
    </ThemeContext.Provider>
  );
}

export function useThemeSwitcher(): ThemeContextValue {
  const ctx = useContext(ThemeContext);
  if (!ctx) {
    throw new Error('useThemeSwitcher must be used inside <ThemeProvider>');
  }
  return ctx;
}
