import { Tag } from 'antd';
import type { TagProps } from 'antd';

export type StatusTagVariant =
  | 'admin'
  | 'editor'
  | 'viewer'
  | 'active'
  | 'inactive'
  | 'pending'
  | 'success'
  | 'warning'
  | 'error'
  | 'info';

const variantToProps: Record<
  StatusTagVariant,
  { color: string; label: string }
> = {
  admin: { color: 'red', label: '管理員' },
  editor: { color: 'blue', label: '編輯者' },
  viewer: { color: 'default', label: '檢視者' },
  active: { color: 'green', label: '啟用中' },
  inactive: { color: 'default', label: '已停用' },
  pending: { color: 'orange', label: '待處理' },
  success: { color: 'green', label: '成功' },
  warning: { color: 'orange', label: '警告' },
  error: { color: 'red', label: '錯誤' },
  info: { color: 'blue', label: '資訊' },
};

export interface StatusTagProps extends Omit<TagProps, 'color' | 'children'> {
  variant: StatusTagVariant;
  label?: string;
}

export function StatusTag({ variant, label, ...rest }: StatusTagProps) {
  const meta = variantToProps[variant];
  return (
    <Tag color={meta.color} {...rest}>
      {label ?? meta.label}
    </Tag>
  );
}
