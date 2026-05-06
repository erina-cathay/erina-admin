import { DatePicker, Space, Typography } from 'antd';
import type { RangePickerProps } from 'antd/es/date-picker';
import dayjs, { type Dayjs } from 'dayjs';
import type { ReactNode } from 'react';
import { spacing } from '../tokens/spacing';

const { Text } = Typography;

export type DateRange = [Dayjs | null, Dayjs | null];

export interface DateRangeFilterProps {
  label?: ReactNode;
  value?: DateRange;
  onChange?: (range: DateRange | null) => void;
  presets?: RangePickerProps['presets'];
  allowClear?: boolean;
  size?: 'small' | 'middle' | 'large';
  disabled?: boolean;
}

export const DEFAULT_PRESETS: RangePickerProps['presets'] = [
  { label: '今天', value: [dayjs().startOf('day'), dayjs().endOf('day')] },
  {
    label: '昨天',
    value: [
      dayjs().subtract(1, 'day').startOf('day'),
      dayjs().subtract(1, 'day').endOf('day'),
    ],
  },
  {
    label: '最近 7 天',
    value: [dayjs().subtract(6, 'day').startOf('day'), dayjs().endOf('day')],
  },
  {
    label: '最近 30 天',
    value: [dayjs().subtract(29, 'day').startOf('day'), dayjs().endOf('day')],
  },
  {
    label: '本月',
    value: [dayjs().startOf('month'), dayjs().endOf('month')],
  },
  {
    label: '上個月',
    value: [
      dayjs().subtract(1, 'month').startOf('month'),
      dayjs().subtract(1, 'month').endOf('month'),
    ],
  },
];

export function DateRangeFilter({
  label = '期間',
  value,
  onChange,
  presets = DEFAULT_PRESETS,
  allowClear = true,
  size = 'middle',
  disabled,
}: DateRangeFilterProps) {
  return (
    <Space size={spacing.xs} align="center">
      {label && <Text type="secondary">{label}：</Text>}
      <DatePicker.RangePicker
        size={size}
        value={value}
        onChange={(range) => onChange?.(range as DateRange | null)}
        presets={presets}
        allowClear={allowClear}
        disabled={disabled}
        placeholder={['開始日期', '結束日期']}
      />
    </Space>
  );
}
