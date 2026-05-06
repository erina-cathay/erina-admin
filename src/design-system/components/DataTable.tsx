import { ReloadOutlined, SearchOutlined } from '@ant-design/icons';
import { Button, Card, Input, Space, Table } from 'antd';
import type { TableProps } from 'antd';
import type { ReactNode } from 'react';
import { useMemo, useState } from 'react';
import { colors } from '../tokens/colors';
import { spacing } from '../tokens/spacing';

export interface DataTableProps<T> extends Omit<TableProps<T>, 'title'> {
  title: ReactNode;
  description?: ReactNode;
  searchable?: boolean;
  searchPlaceholder?: string;
  searchKeys?: Array<keyof T>;
  onSearch?: (value: string) => void;
  onRefresh?: () => void;
  toolbar?: ReactNode;
}

export function DataTable<T extends object>({
  title,
  description,
  searchable = true,
  searchPlaceholder = '搜尋…',
  searchKeys,
  onSearch,
  onRefresh,
  toolbar,
  dataSource,
  pagination,
  ...rest
}: DataTableProps<T>) {
  const [q, setQ] = useState('');

  const filtered = useMemo(() => {
    if (!searchable || !searchKeys || searchKeys.length === 0) return dataSource;
    const lc = q.trim().toLowerCase();
    if (!lc) return dataSource;
    return (dataSource ?? []).filter((row) =>
      searchKeys.some((k) => {
        const v = (row as Record<string, unknown>)[k as string];
        return v != null && String(v).toLowerCase().includes(lc);
      }),
    );
  }, [dataSource, q, searchable, searchKeys]);

  const handleSearchChange = (value: string) => {
    setQ(value);
    onSearch?.(value);
  };

  return (
    <Card
      title={
        <div>
          <div>{title}</div>
          {description && (
            <div style={{ fontSize: 12, color: colors.neutral.textSecondary, fontWeight: 400 }}>
              {description}
            </div>
          )}
        </div>
      }
      extra={
        <Space size={spacing.xs}>
          {searchable && (
            <Input
              placeholder={searchPlaceholder}
              prefix={<SearchOutlined />}
              allowClear
              value={q}
              onChange={(e) => handleSearchChange(e.target.value)}
              style={{ width: 280 }}
            />
          )}
          {onRefresh && (
            <Button icon={<ReloadOutlined />} onClick={onRefresh}>
              重新整理
            </Button>
          )}
          {toolbar}
        </Space>
      }
    >
      <Table<T>
        dataSource={filtered}
        pagination={
          pagination === false
            ? false
            : { pageSize: 10, showTotal: (t) => `共 ${t} 筆`, ...pagination }
        }
        {...rest}
      />
    </Card>
  );
}
