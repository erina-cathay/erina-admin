import type { Meta, StoryObj } from '@storybook/react';
import { Card, Space, Typography as AntTypography } from 'antd';
import {
  colors,
  palettes,
  type Palette,
  type PaletteName,
  type Scale,
} from './colors';
import { spacing } from './spacing';
import { typography } from './typography';

const meta: Meta = {
  title: 'Design System/Tokens',
  parameters: { layout: 'padded' },
};
export default meta;
type Story = StoryObj;

// ─── helpers ─────────────────────────────────────────────────────────────

function isLight(hex: string): boolean {
  const h = hex.replace('#', '');
  const r = parseInt(h.slice(0, 2), 16);
  const g = parseInt(h.slice(2, 4), 16);
  const b = parseInt(h.slice(4, 6), 16);
  // YIQ luminance
  return (r * 299 + g * 587 + b * 114) / 1000 > 150;
}

function ScaleStrip({ name, scale }: { name: string; scale: Scale }) {
  return (
    <div style={{ marginBottom: spacing.lg }}>
      <div
        style={{
          fontSize: 12,
          fontWeight: 600,
          textTransform: 'uppercase',
          letterSpacing: 0.5,
          color: colors.neutral.textSecondary,
          marginBottom: spacing.xs,
        }}
      >
        {name}
      </div>
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(11, minmax(0, 1fr))',
          gap: 0,
          borderRadius: 6,
          overflow: 'hidden',
          border: `1px solid ${colors.neutral.border}`,
        }}
      >
        {scale.map((hex, i) => {
          const step = i + 1;
          const fg = isLight(hex) ? colors.neutral.text : '#ffffff';
          return (
            <div
              key={step}
              title={`${name}-${step} = ${hex}`}
              style={{
                background: hex,
                color: fg,
                padding: '24px 6px 8px',
                fontSize: 11,
                fontFamily: 'ui-monospace, monospace',
                textAlign: 'center',
                lineHeight: 1.3,
              }}
            >
              <div style={{ fontWeight: 600, marginBottom: 2 }}>{step}</div>
              <div style={{ opacity: 0.85 }}>{hex}</div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function PaletteBlock({ name, palette }: { name: string; palette: Palette }) {
  return (
    <Card title={name} style={{ marginBottom: spacing.md }}>
      <ScaleStrip name="brand" scale={palette.brand} />
      <ScaleStrip name="success" scale={palette.success} />
      <ScaleStrip name="warning" scale={palette.warning} />
      <ScaleStrip name="error" scale={palette.error} />
      <ScaleStrip name="neutral" scale={palette.neutral} />
    </Card>
  );
}

// ─── stories ─────────────────────────────────────────────────────────────

export const ActivePalette: Story = {
  name: 'Active palette (current theme)',
  render: () => (
    <Card title={`目前啟用：${capitalize('green')}（${'src/design-system/tokens/colors.ts → ACTIVE_PALETTE'}）`}>
      <ScaleStrip name="brand" scale={colors.scales.brand as unknown as Scale} />
      <ScaleStrip name="success" scale={colors.scales.success as unknown as Scale} />
      <ScaleStrip name="warning" scale={colors.scales.warning as unknown as Scale} />
      <ScaleStrip name="error" scale={colors.scales.error as unknown as Scale} />
      <ScaleStrip name="neutral" scale={colors.scales.neutral as unknown as Scale} />
    </Card>
  ),
};

function capitalize(s: string) {
  return s.charAt(0).toUpperCase() + s.slice(1);
}

export const AllPalettes: Story = {
  name: 'All palettes (green / blue / purple)',
  render: () => (
    <div>
      {(Object.keys(palettes) as PaletteName[]).map((p) => (
        <PaletteBlock key={p} name={capitalize(p)} palette={palettes[p]} />
      ))}
    </div>
  ),
};

export const SemanticAliases: Story = {
  name: 'Semantic aliases',
  render: () => {
    const sections: Array<{ title: string; rows: Array<[string, string]> }> = [
      {
        title: 'Brand',
        rows: [
          ['brand.primary (step 7)', colors.brand.primary],
          ['brand.primaryHover (step 6)', colors.brand.primaryHover],
          ['brand.primaryActive (step 8)', colors.brand.primaryActive],
          ['brand.bg (step 1)', colors.brand.bg],
          ['brand.bgSubtle (step 2)', colors.brand.bgSubtle],
          ['brand.border (step 4)', colors.brand.border],
        ],
      },
      {
        title: 'Semantic',
        rows: [
          ['semantic.success (success step 7)', colors.semantic.success],
          ['semantic.warning (warning step 7)', colors.semantic.warning],
          ['semantic.error (error step 7)', colors.semantic.error],
          ['semantic.info (brand step 7)', colors.semantic.info],
        ],
      },
      {
        title: 'Neutral',
        rows: [
          ['neutral.text (step 11)', colors.neutral.text],
          ['neutral.textSecondary (step 7)', colors.neutral.textSecondary],
          ['neutral.textDisabled (step 5)', colors.neutral.textDisabled],
          ['neutral.border (step 3)', colors.neutral.border],
          ['neutral.bg (white)', colors.neutral.bg],
          ['neutral.bgLayout (step 2)', colors.neutral.bgLayout],
        ],
      },
    ];

    return (
      <Card title="語意化捷徑（colors.brand.primary 等）">
        {sections.map((s) => (
          <div key={s.title} style={{ marginBottom: spacing.lg }}>
            <div
              style={{
                fontSize: 12,
                fontWeight: 600,
                textTransform: 'uppercase',
                letterSpacing: 0.5,
                color: colors.neutral.textSecondary,
                marginBottom: spacing.xs,
              }}
            >
              {s.title}
            </div>
            <Space direction="vertical" size={4} style={{ width: '100%' }}>
              {s.rows.map(([name, value]) => (
                <div
                  key={name}
                  style={{ display: 'flex', alignItems: 'center', gap: 12 }}
                >
                  <div
                    style={{
                      width: 32,
                      height: 32,
                      background: value,
                      borderRadius: 6,
                      border: `1px solid ${colors.neutral.border}`,
                      flexShrink: 0,
                    }}
                  />
                  <div style={{ fontFamily: 'ui-monospace, monospace', fontSize: 12 }}>
                    <span style={{ fontWeight: 600 }}>{name}</span>
                    <span style={{ color: colors.neutral.textSecondary, marginLeft: 8 }}>
                      = {value}
                    </span>
                  </div>
                </div>
              ))}
            </Space>
          </div>
        ))}
      </Card>
    );
  },
};

export const Spacing: Story = {
  render: () => (
    <Card title="Spacing scale">
      <Space direction="vertical" style={{ width: '100%' }}>
        {Object.entries(spacing).map(([k, v]) => (
          <div key={k} style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <div
              style={{
                width: 60,
                fontFamily: 'ui-monospace, monospace',
                fontSize: 12,
              }}
            >
              {k}
            </div>
            <div
              style={{
                width: v as number,
                height: 16,
                background: colors.brand.primary,
                borderRadius: 2,
              }}
            />
            <div
              style={{
                color: colors.neutral.textSecondary,
                fontFamily: 'ui-monospace, monospace',
                fontSize: 12,
              }}
            >
              {v}px
            </div>
          </div>
        ))}
      </Space>
    </Card>
  ),
};

export const Typography: Story = {
  render: () => (
    <Card title="Typography">
      <Space direction="vertical" size={8} style={{ width: '100%' }}>
        {Object.entries(typography.fontSize).map(([k, v]) => (
          <div key={k} style={{ fontSize: v as number }}>
            {k} ({v}px) — 設計系統範例字級 The quick brown fox 跳過了懶狗
          </div>
        ))}
        <AntTypography.Paragraph
          type="secondary"
          style={{ marginTop: 16, fontSize: 13 }}
        >
          Font weights: regular(400), medium(500), semibold(600), bold(700)
        </AntTypography.Paragraph>
      </Space>
    </Card>
  ),
};
