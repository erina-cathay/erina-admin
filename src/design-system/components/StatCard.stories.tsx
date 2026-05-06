import {
  DollarOutlined,
  TeamOutlined,
  WarningOutlined,
} from '@ant-design/icons';
import type { Meta, StoryObj } from '@storybook/react';
import { Space } from 'antd';
import { StatCard } from './StatCard';

const meta: Meta<typeof StatCard> = {
  title: 'Components/StatCard',
  component: StatCard,
  parameters: { layout: 'padded' },
};
export default meta;
type Story = StoryObj<typeof StatCard>;

export const Default: Story = {
  args: { label: '今日活躍使用者', value: 1893 },
};

export const WithTrendUp: Story = {
  args: {
    label: '本月營收',
    value: 1234567,
    prefix: '$',
    trend: 12.4,
    icon: <DollarOutlined />,
  },
};

export const WithTrendDown: Story = {
  args: {
    label: '異常事件',
    value: 23,
    trend: -8.2,
    trendLabel: '較上週',
    icon: <WarningOutlined />,
  },
};

export const Loading: Story = {
  args: { label: '載入中...', value: 0, loading: true },
};

export const Dashboard: Story = {
  render: () => (
    <Space size={16} wrap>
      <StatCard label="總使用者" value={1248} icon={<TeamOutlined />} trend={5.2} />
      <StatCard
        label="本月營收"
        value={3450000}
        prefix="$"
        precision={0}
        icon={<DollarOutlined />}
        trend={12.4}
      />
      <StatCard
        label="異常事件"
        value={23}
        trend={-8.2}
        trendLabel="較上週"
        icon={<WarningOutlined />}
      />
      <StatCard label="待審核" value={12} suffix="件" />
    </Space>
  ),
};
