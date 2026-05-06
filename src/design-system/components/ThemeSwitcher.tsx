import {
  BgColorsOutlined,
  CheckOutlined,
  DesktopOutlined,
  MoonOutlined,
  SunOutlined,
} from '@ant-design/icons';
import { Button, Dropdown, Space, Tooltip } from 'antd';
import type { MenuProps } from 'antd';
import {
  useThemeSwitcher,
  type ThemeModeChoice,
} from '../ThemeProvider';
import { palettes, type PaletteName } from '../tokens/colors';

const paletteLabel: Record<PaletteName, string> = {
  green: 'Green',
  blue: 'Blue',
  purple: 'Purple',
};

const modeMeta: Record<
  ThemeModeChoice,
  { label: string; icon: React.ReactNode }
> = {
  light: { label: '亮色', icon: <SunOutlined /> },
  dark: { label: '暗色', icon: <MoonOutlined /> },
  system: { label: '跟隨系統', icon: <DesktopOutlined /> },
};

export interface ThemeSwitcherProps {
  showLabel?: boolean;
}

export function ThemeSwitcher({ showLabel = false }: ThemeSwitcherProps) {
  const { palette, mode, modeChoice, setPalette, setMode } =
    useThemeSwitcher();

  const paletteItems: MenuProps['items'] = (
    Object.keys(palettes) as PaletteName[]
  ).map((p) => ({
    key: p,
    label: (
      <Space>
        <span
          style={{
            display: 'inline-block',
            width: 14,
            height: 14,
            borderRadius: 3,
            background: palettes[p].brand[6],
            border: '1px solid rgba(0,0,0,0.1)',
          }}
        />
        <span>{paletteLabel[p]}</span>
        {p === palette && <CheckOutlined style={{ color: '#888' }} />}
      </Space>
    ),
  }));

  const modeItems: MenuProps['items'] = (
    Object.keys(modeMeta) as ThemeModeChoice[]
  ).map((m) => ({
    key: m,
    icon: modeMeta[m].icon,
    label: (
      <Space>
        <span>{modeMeta[m].label}</span>
        {m === modeChoice && <CheckOutlined style={{ color: '#888' }} />}
      </Space>
    ),
  }));

  const modeIcon =
    modeChoice === 'system' ? (
      <DesktopOutlined />
    ) : mode === 'light' ? (
      <SunOutlined />
    ) : (
      <MoonOutlined />
    );

  const modeTooltip =
    modeChoice === 'system'
      ? `跟隨系統（目前：${mode === 'dark' ? '暗' : '亮'}）`
      : `目前：${modeMeta[modeChoice].label}`;

  return (
    <Space size={4}>
      <Dropdown
        menu={{
          items: paletteItems,
          selectable: true,
          selectedKeys: [palette],
          onClick: ({ key }) => setPalette(key as PaletteName),
        }}
        trigger={['click']}
      >
        <Tooltip title="切換 brand palette">
          <Button
            icon={<BgColorsOutlined />}
            style={{
              color: palettes[palette].brand[6],
              borderColor: palettes[palette].brand[3],
            }}
          >
            {showLabel && paletteLabel[palette]}
          </Button>
        </Tooltip>
      </Dropdown>

      <Dropdown
        menu={{
          items: modeItems,
          selectable: true,
          selectedKeys: [modeChoice],
          onClick: ({ key }) => setMode(key as ThemeModeChoice),
        }}
        trigger={['click']}
      >
        <Tooltip title={modeTooltip}>
          <Button icon={modeIcon}>
            {showLabel && modeMeta[modeChoice].label}
          </Button>
        </Tooltip>
      </Dropdown>
    </Space>
  );
}
