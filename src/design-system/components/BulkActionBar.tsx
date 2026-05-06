import { CloseOutlined } from '@ant-design/icons';
import { Button, Space, Typography } from 'antd';
import type { ReactNode } from 'react';
import { colors } from '../tokens/colors';
import { spacing } from '../tokens/spacing';

const { Text } = Typography;

export interface BulkAction {
  key: string;
  label: ReactNode;
  icon?: ReactNode;
  danger?: boolean;
  primary?: boolean;
  onClick: () => void;
  disabled?: boolean;
}

export interface BulkActionBarProps {
  selectedCount: number;
  itemNoun?: string;
  actions: BulkAction[];
  onClear?: () => void;
  variant?: 'inline' | 'floating';
  visibleWhenEmpty?: boolean;
}

export function BulkActionBar({
  selectedCount,
  itemNoun = '項',
  actions,
  onClear,
  variant = 'inline',
  visibleWhenEmpty = false,
}: BulkActionBarProps) {
  const visible = selectedCount > 0 || visibleWhenEmpty;
  if (!visible) return null;

  const inner = (
    <div
      style={{
        background: colors.brand.bgSubtle,
        border: `1px solid ${colors.brand.border}`,
        borderRadius: 8,
        padding: `${spacing.xs}px ${spacing.md}px`,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: spacing.md,
        boxShadow:
          variant === 'floating'
            ? '0 4px 16px rgba(0,0,0,0.12)'
            : undefined,
      }}
    >
      <Space size={spacing.xs}>
        <Text strong style={{ color: colors.brand.primary }}>
          已選 {selectedCount} {itemNoun}
        </Text>
        {onClear && (
          <Button
            type="text"
            size="small"
            icon={<CloseOutlined />}
            onClick={onClear}
            style={{ color: colors.neutral.textSecondary }}
          >
            取消選取
          </Button>
        )}
      </Space>

      <Space size={spacing.xs}>
        {actions.map((a) => (
          <Button
            key={a.key}
            size="small"
            danger={a.danger}
            type={a.primary ? 'primary' : 'default'}
            icon={a.icon}
            onClick={a.onClick}
            disabled={a.disabled}
          >
            {a.label}
          </Button>
        ))}
      </Space>
    </div>
  );

  if (variant === 'floating') {
    return (
      <div
        style={{
          position: 'fixed',
          left: '50%',
          bottom: spacing.lg,
          transform: 'translateX(-50%)',
          zIndex: 1000,
          minWidth: 480,
        }}
      >
        {inner}
      </div>
    );
  }

  return <div style={{ marginBottom: spacing.sm }}>{inner}</div>;
}
