import { PlusOutlined } from '@ant-design/icons';
import type { Meta, StoryObj } from '@storybook/react';
import { Button } from 'antd';
import type { ColumnsType } from 'antd/es/table';
import { DataTable } from './DataTable';
import { StatusTag } from './StatusTag';

interface Row {
  id: string;
  name: string;
  email: string;
  role: 'admin' | 'editor' | 'viewer';
  status: 'active' | 'inactive';
}

const data: Row[] = [
  { id: 'u-001', name: '陳怡如', email: 'erina@cathaybk.com.tw', role: 'admin', status: 'active' },
  { id: 'u-002', name: '王小明', email: 'wang.xm@cathaybk.com.tw', role: 'editor', status: 'active' },
  { id: 'u-003', name: '李大華', email: 'lee.dh@cathaybk.com.tw', role: 'viewer', status: 'inactive' },
  { id: 'u-004', name: '林佳蓉', email: 'lin.jr@cathaybk.com.tw', role: 'editor', status: 'active' },
  { id: 'u-005', name: '張志豪', email: 'chang.zh@cathaybk.com.tw', role: 'viewer', status: 'active' },
];

const columns: ColumnsType<Row> = [
  { title: 'ID', dataIndex: 'id', width: 100 },
  { title: '姓名', dataIndex: 'name' },
  { title: 'Email', dataIndex: 'email' },
  {
    title: '角色',
    dataIndex: 'role',
    width: 120,
    render: (r: Row['role']) => <StatusTag variant={r} />,
  },
  {
    title: '狀態',
    dataIndex: 'status',
    width: 120,
    render: (s: Row['status']) => <StatusTag variant={s} />,
  },
];

const meta: Meta<typeof DataTable> = {
  title: 'Components/DataTable',
  component: DataTable as React.ComponentType,
  parameters: { layout: 'padded' },
};
export default meta;
type Story = StoryObj;

export const Default: Story = {
  render: () => (
    <DataTable<Row>
      title="使用者列表"
      rowKey="id"
      columns={columns}
      dataSource={data}
      searchKeys={['name', 'email', 'id']}
      onRefresh={() => alert('refresh')}
    />
  ),
};

export const WithToolbar: Story = {
  render: () => (
    <DataTable<Row>
      title="使用者管理"
      description="包含啟用中與已停用的所有使用者"
      rowKey="id"
      columns={columns}
      dataSource={data}
      searchKeys={['name', 'email']}
      onRefresh={() => alert('refresh')}
      toolbar={
        <Button type="primary" icon={<PlusOutlined />}>
          新增使用者
        </Button>
      }
    />
  ),
};

export const NoSearch: Story = {
  render: () => (
    <DataTable<Row>
      title="精簡版（無搜尋）"
      rowKey="id"
      columns={columns}
      dataSource={data}
      searchable={false}
    />
  ),
};
