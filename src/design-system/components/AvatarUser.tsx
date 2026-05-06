import { UserOutlined } from '@ant-design/icons';
import { Avatar, Space, Typography } from 'antd';
import { spacing } from '../tokens/spacing';
import { StatusTag } from './StatusTag';
import type { StatusTagVariant } from './StatusTag';

const { Text } = Typography;

export interface AvatarUserProps {
  name: string;
  email?: string;
  avatarUrl?: string;
  role?: StatusTagVariant;
  size?: 'small' | 'default' | 'large';
}

const sizeMap = {
  small: 24,
  default: 32,
  large: 40,
};

const fontMap = {
  small: 12,
  default: 14,
  large: 16,
};

export function AvatarUser({
  name,
  email,
  avatarUrl,
  role,
  size = 'default',
}: AvatarUserProps) {
  const initial = name.trim().charAt(0).toUpperCase() || undefined;
  return (
    <Space size={spacing.sm} align="center">
      <Avatar
        size={sizeMap[size]}
        src={avatarUrl}
        icon={!initial && !avatarUrl ? <UserOutlined /> : undefined}
      >
        {!avatarUrl && initial}
      </Avatar>
      <div style={{ display: 'flex', flexDirection: 'column', lineHeight: 1.3 }}>
        <Space size={4}>
          <Text strong style={{ fontSize: fontMap[size] }}>
            {name}
          </Text>
          {role && <StatusTag variant={role} />}
        </Space>
        {email && (
          <Text type="secondary" style={{ fontSize: 12 }}>
            {email}
          </Text>
        )}
      </div>
    </Space>
  );
}
