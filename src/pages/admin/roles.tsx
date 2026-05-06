/**
 * 範例頁：角色與權限
 * 示範設計系統元件：PageHeader、StatusTag
 * 對應 stories：design-system/components/{PageHeader,StatusTag}.stories.tsx
 */
import {
  KeyOutlined,
  LockOutlined,
  UnlockOutlined,
} from '@ant-design/icons';
import { request, useRequest } from '@umijs/max';
import { Card, Space, Table, Tag, Tooltip, Typography } from 'antd';
import type { ColumnsType } from 'antd/es/table';
import {
  PageHeader,
  StatusTag,
  type StatusTagVariant,
} from '@/design-system';

const { Text, Paragraph } = Typography;

interface RoleDef {
  key: string;
  name: string;
  description: string;
  badge: StatusTagVariant;
  permissions: string[];
  userCount: number;
  isSystem: boolean;
}

interface Permission {
  key: string;
  resource: string;
  action: string;
  label: string;
}

interface ApiResponse<T> {
  success: boolean;
  data: T;
}

async function fetchRoles(): Promise<RoleDef[]> {
  const res = await request<ApiResponse<RoleDef[]>>('/api/roles');
  return res.data;
}

async function fetchPermissions(): Promise<Permission[]> {
  const res = await request<ApiResponse<Permission[]>>('/api/permissions');
  return res.data;
}

export default function RolesPage() {
  const { data: roles, loading: rolesLoading } = useRequest(fetchRoles);
  const { data: permissions, loading: permsLoading } = useRequest(fetchPermissions);

  const roleColumns: ColumnsType<RoleDef> = [
    {
      title: '角色',
      dataIndex: 'name',
      key: 'name',
      width: 220,
      render: (name: string, record) => (
        <Space direction="vertical" size={2}>
          <Space size={6}>
            <Text strong>{name}</Text>
            <StatusTag variant={record.badge} label={record.key} />
            {record.isSystem ? (
              <Tooltip title="系統內建，不可刪除">
                <LockOutlined style={{ color: '#999' }} />
              </Tooltip>
            ) : (
              <Tooltip title="自訂角色">
                <UnlockOutlined style={{ color: '#999' }} />
              </Tooltip>
            )}
          </Space>
          <Text type="secondary" style={{ fontSize: 12 }}>
            {record.description}
          </Text>
        </Space>
      ),
    },
    {
      title: '權限',
      dataIndex: 'permissions',
      key: 'permissions',
      render: (perms: string[]) => (
        <Space wrap size={4}>
          {perms.length === 0 ? (
            <Text type="secondary">無</Text>
          ) : (
            perms.map((p) => (
              <Tag key={p} icon={<KeyOutlined />} style={{ marginRight: 0 }}>
                {p}
              </Tag>
            ))
          )}
        </Space>
      ),
    },
    {
      title: '使用者數',
      dataIndex: 'userCount',
      key: 'userCount',
      width: 100,
      align: 'right',
      sorter: (a, b) => a.userCount - b.userCount,
    },
  ];

  const permissionColumns: ColumnsType<Permission> = [
    { title: '權限 Key', dataIndex: 'key', key: 'key', width: 180, render: (k) => <Text code>{k}</Text> },
    { title: '資源', dataIndex: 'resource', key: 'resource', width: 100 },
    { title: '動作', dataIndex: 'action', key: 'action', width: 100 },
    { title: '說明', dataIndex: 'label', key: 'label' },
  ];

  return (
    <>
      <PageHeader
        title="角色與權限"
        subtitle="系統內建 5 個角色；可依需求新增自訂角色（待開放）"
        breadcrumbs={[{ label: '系統管理' }, { label: '角色與權限' }]}
      />

      <Card title="角色列表" style={{ marginBottom: 16 }}>
        <Paragraph type="secondary" style={{ fontSize: 13 }}>
          每個角色綁定一組權限。新增使用者時只能指派系統角色（admin / editor / viewer）。
        </Paragraph>
        <Table<RoleDef>
          rowKey="key"
          loading={rolesLoading}
          dataSource={roles ?? []}
          columns={roleColumns}
          pagination={false}
        />
      </Card>

      <Card title="所有權限定義">
        <Paragraph type="secondary" style={{ fontSize: 13 }}>
          採 <Text code>resource:action</Text> 命名規範。權限是「角色」的構成單位。
        </Paragraph>
        <Table<Permission>
          rowKey="key"
          loading={permsLoading}
          dataSource={permissions ?? []}
          columns={permissionColumns}
          pagination={false}
        />
      </Card>
    </>
  );
}
