import { Button, Empty, Space } from 'antd';
import type { ReactNode } from 'react';
import { colors } from '../tokens/colors';
import { spacing } from '../tokens/spacing';

export interface EmptyStateAction {
  label: string;
  onClick?: () => void;
  primary?: boolean;
}

export interface EmptyStateProps {
  title?: ReactNode;
  description?: ReactNode;
  image?: ReactNode | 'default' | 'simple';
  actions?: EmptyStateAction[];
}

export function EmptyState({
  title,
  description,
  image = 'default',
  actions,
}: EmptyStateProps) {
  const imgProp =
    image === 'default'
      ? Empty.PRESENTED_IMAGE_DEFAULT
      : image === 'simple'
        ? Empty.PRESENTED_IMAGE_SIMPLE
        : image;

  return (
    <div style={{ padding: spacing.xl, textAlign: 'center' }}>
      <Empty
        image={imgProp}
        description={
          <div>
            {title && (
              <div style={{ fontWeight: 600, marginBottom: 4 }}>{title}</div>
            )}
            {description && (
              <div style={{ color: colors.neutral.textSecondary, fontSize: 13 }}>{description}</div>
            )}
          </div>
        }
      >
        {actions && actions.length > 0 && (
          <Space style={{ marginTop: spacing.sm }}>
            {actions.map((a, i) => (
              <Button
                key={i}
                type={a.primary ? 'primary' : 'default'}
                onClick={a.onClick}
              >
                {a.label}
              </Button>
            ))}
          </Space>
        )}
      </Empty>
    </div>
  );
}
