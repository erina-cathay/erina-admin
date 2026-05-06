import { Breadcrumb, Space, Typography } from 'antd';
import type { ReactNode } from 'react';
import { spacing } from '../tokens/spacing';

const { Title, Paragraph } = Typography;

export interface PageHeaderCrumb {
  label: string;
  href?: string;
}

export interface PageHeaderProps {
  title: ReactNode;
  subtitle?: ReactNode;
  breadcrumbs?: PageHeaderCrumb[];
  actions?: ReactNode;
}

export function PageHeader({
  title,
  subtitle,
  breadcrumbs,
  actions,
}: PageHeaderProps) {
  return (
    <div style={{ marginBottom: spacing.lg }}>
      {breadcrumbs && breadcrumbs.length > 0 && (
        <Breadcrumb
          style={{ marginBottom: spacing.xs }}
          items={breadcrumbs.map((c) => ({ title: c.label, href: c.href }))}
        />
      )}
      <div
        style={{
          display: 'flex',
          alignItems: 'flex-start',
          justifyContent: 'space-between',
          gap: spacing.md,
        }}
      >
        <div style={{ minWidth: 0 }}>
          <Title level={3} style={{ margin: 0 }}>
            {title}
          </Title>
          {subtitle && (
            <Paragraph type="secondary" style={{ margin: 0, marginTop: spacing.xxs }}>
              {subtitle}
            </Paragraph>
          )}
        </div>
        {actions && <Space>{actions}</Space>}
      </div>
    </div>
  );
}
