import { ArrowDownOutlined, ArrowUpOutlined } from '@ant-design/icons';
import { Card, Space, Statistic } from 'antd';
import type { ReactNode } from 'react';
import { colors } from '../tokens/colors';
import { spacing } from '../tokens/spacing';

export interface StatCardProps {
  label: string;
  value: number | string;
  suffix?: ReactNode;
  prefix?: ReactNode;
  precision?: number;
  trend?: number;
  trendLabel?: string;
  icon?: ReactNode;
  loading?: boolean;
}

export function StatCard({
  label,
  value,
  suffix,
  prefix,
  precision,
  trend,
  trendLabel,
  icon,
  loading,
}: StatCardProps) {
  const trendUp = trend != null && trend > 0;
  const trendDown = trend != null && trend < 0;
  const trendColor = trendUp
    ? colors.semantic.success
    : trendDown
      ? colors.semantic.error
      : colors.neutral.textSecondary;

  return (
    <Card loading={loading} style={{ minWidth: 200 }}>
      <Space size={spacing.md} align="start">
        {icon && (
          <div
            style={{
              width: 40,
              height: 40,
              borderRadius: 8,
              background: colors.brand.bgSubtle,
              color: colors.brand.primary,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: 20,
              flexShrink: 0,
            }}
          >
            {icon}
          </div>
        )}
        <div>
          <Statistic
            title={label}
            value={value}
            precision={precision}
            prefix={prefix}
            suffix={suffix}
          />
          {trend != null && (
            <div
              style={{
                marginTop: spacing.xxs,
                color: trendColor,
                fontSize: 12,
              }}
            >
              {trendUp && <ArrowUpOutlined />}
              {trendDown && <ArrowDownOutlined />}
              <span style={{ marginLeft: 4 }}>
                {Math.abs(trend)}% {trendLabel ?? '較上期'}
              </span>
            </div>
          )}
        </div>
      </Space>
    </Card>
  );
}
