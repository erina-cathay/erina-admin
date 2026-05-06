import type { Meta, StoryObj } from '@storybook/react';
import { Space, Typography } from 'antd';
import dayjs from 'dayjs';
import { useState } from 'react';
import { DateRangeFilter, type DateRange } from './DateRangeFilter';

const meta: Meta<typeof DateRangeFilter> = {
  title: 'Components/DateRangeFilter',
  component: DateRangeFilter,
  parameters: { layout: 'padded' },
};
export default meta;
type Story = StoryObj<typeof DateRangeFilter>;

export const Default: Story = {
  render: () => {
    const [range, setRange] = useState<DateRange | null>(null);
    return (
      <Space direction="vertical" size={16}>
        <DateRangeFilter value={range ?? undefined} onChange={setRange} />
        <Typography.Text type="secondary">
          目前選取：
          {range && range[0] && range[1]
            ? `${range[0].format('YYYY-MM-DD')} ～ ${range[1].format('YYYY-MM-DD')}`
            : '（未選取）'}
        </Typography.Text>
      </Space>
    );
  },
};

export const NoLabel: Story = {
  render: () => (
    <DateRangeFilter label={null} onChange={(r) => console.log(r)} />
  ),
};

export const WithCustomLabel: Story = {
  render: () => (
    <DateRangeFilter label="登入區間" onChange={(r) => console.log(r)} />
  ),
};

export const PresetValue: Story = {
  render: () => {
    const initial: DateRange = [dayjs().subtract(7, 'day'), dayjs()];
    const [range, setRange] = useState<DateRange | null>(initial);
    return <DateRangeFilter value={range ?? undefined} onChange={setRange} />;
  },
};

export const Sizes: Story = {
  render: () => (
    <Space direction="vertical" size={12}>
      <DateRangeFilter label="小" size="small" />
      <DateRangeFilter label="中（預設）" size="middle" />
      <DateRangeFilter label="大" size="large" />
    </Space>
  ),
};

export const Disabled: Story = {
  render: () => <DateRangeFilter disabled />,
};

export const CustomPresets: Story = {
  render: () => (
    <DateRangeFilter
      label="會計區間"
      presets={[
        { label: '本季', value: [dayjs().startOf('quarter'), dayjs().endOf('quarter')] },
        { label: '本年', value: [dayjs().startOf('year'), dayjs().endOf('year')] },
        { label: '今年至今', value: [dayjs().startOf('year'), dayjs()] },
      ]}
    />
  ),
};
