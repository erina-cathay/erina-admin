import type { Meta, StoryObj } from '@storybook/react';
import { Card, Space, Typography } from 'antd';
import { useThemeSwitcher } from '../ThemeProvider';
import { ThemeSwitcher } from './ThemeSwitcher';

const meta: Meta<typeof ThemeSwitcher> = {
  title: 'Components/ThemeSwitcher',
  component: ThemeSwitcher,
  parameters: { layout: 'padded' },
};
export default meta;
type Story = StoryObj<typeof ThemeSwitcher>;

function StateReadout() {
  const { palette, mode } = useThemeSwitcher();
  return (
    <Typography.Text type="secondary" style={{ fontSize: 12 }}>
      目前狀態：palette = <strong>{palette}</strong>，mode ={' '}
      <strong>{mode}</strong>（會即時反映在所有 antd 元件 + CSS 變數）
    </Typography.Text>
  );
}

export const Default: Story = {
  render: () => (
    <Space direction="vertical" size={16}>
      <ThemeSwitcher />
      <StateReadout />
    </Space>
  ),
};

export const WithLabel: Story = {
  render: () => (
    <Space direction="vertical" size={16}>
      <ThemeSwitcher showLabel />
      <StateReadout />
    </Space>
  ),
};

export const InCard: Story = {
  render: () => (
    <Card
      title="主題設定"
      extra={<ThemeSwitcher showLabel />}
      style={{ width: 480 }}
    >
      <Typography.Paragraph>
        切換 palette 會即時更新所有 antd 元件的色彩，並把 CSS variables 寫入
        <code> :root</code> （`--brand-7`、`--neutral-5` 等）。
      </Typography.Paragraph>
      <Typography.Paragraph type="secondary" style={{ fontSize: 13 }}>
        設定會存到 localStorage（key: erina-theme），下次開啟自動套用。
      </Typography.Paragraph>
      <StateReadout />
    </Card>
  ),
};
