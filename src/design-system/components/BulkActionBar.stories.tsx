import {
  DeleteOutlined,
  DownloadOutlined,
  PauseOutlined,
  TagOutlined,
} from '@ant-design/icons';
import type { Meta, StoryObj } from '@storybook/react';
import { Button, Space, Table } from 'antd';
import type { ColumnsType } from 'antd/es/table';
import { useState } from 'react';
import { BulkActionBar } from './BulkActionBar';
import { StatusTag } from './StatusTag';

interface Row {
  id: string;
  name: string;
  role: 'admin' | 'editor' | 'viewer';
  status: 'active' | 'inactive';
}

const rows: Row[] = [
  { id: 'u-001', name: '陳怡如', role: 'admin', status: 'active' },
  { id: 'u-002', name: '王小明', role: 'editor', status: 'active' },
  { id: 'u-003', name: '李大華', role: 'viewer', status: 'inactive' },
  { id: 'u-004', name: '林佳蓉', role: 'editor', status: 'active' },
  { id: 'u-005', name: '張志豪', role: 'viewer', status: 'active' },
];

const cols: ColumnsType<Row> = [
  { title: 'ID', dataIndex: 'id', width: 100 },
  { title: '姓名', dataIndex: 'name' },
  {
    title: '角色',
    dataIndex: 'role',
    render: (r: Row['role']) => <StatusTag variant={r} />,
  },
  {
    title: '狀態',
    dataIndex: 'status',
    render: (s: Row['status']) => <StatusTag variant={s} />,
  },
];

const meta: Meta<typeof BulkActionBar> = {
  title: 'Components/BulkActionBar',
  component: BulkActionBar,
  parameters: { layout: 'padded' },
};
export default meta;
type Story = StoryObj<typeof BulkActionBar>;

export const Empty: Story = {
  args: {
    selectedCount: 0,
    actions: [
      { key: 'export', label: '匯出', icon: <DownloadOutlined />, onClick: () => {} },
    ],
    visibleWhenEmpty: true,
  },
};

export const Single: Story = {
  args: {
    selectedCount: 1,
    actions: [
      { key: 'tag', label: '加標籤', icon: <TagOutlined />, onClick: () => {} },
      { key: 'pause', label: '停用', icon: <PauseOutlined />, onClick: () => {} },
      { key: 'del', label: '刪除', icon: <DeleteOutlined />, danger: true, onClick: () => {} },
    ],
    onClear: () => {},
  },
};

export const Multiple: Story = {
  args: {
    selectedCount: 12,
    actions: [
      { key: 'export', label: '匯出', icon: <DownloadOutlined />, onClick: () => {} },
      { key: 'pause', label: '批次停用', icon: <PauseOutlined />, onClick: () => {} },
      { key: 'del', label: '批次刪除', icon: <DeleteOutlined />, danger: true, onClick: () => {} },
    ],
    onClear: () => {},
  },
};

export const InTable: Story = {
  render: () => {
    const [selected, setSelected] = useState<React.Key[]>([]);
    const clear = () => setSelected([]);
    return (
      <div>
        <BulkActionBar
          selectedCount={selected.length}
          actions={[
            {
              key: 'pause',
              label: '批次停用',
              icon: <PauseOutlined />,
              onClick: () => {
                alert(`停用 ${selected.length} 項`);
                clear();
              },
            },
            {
              key: 'del',
              label: '批次刪除',
              icon: <DeleteOutlined />,
              danger: true,
              onClick: () => {
                alert(`刪除 ${selected.length} 項`);
                clear();
              },
            },
          ]}
          onClear={clear}
        />
        <Table<Row>
          rowKey="id"
          rowSelection={{
            selectedRowKeys: selected,
            onChange: setSelected,
          }}
          columns={cols}
          dataSource={rows}
          pagination={false}
        />
      </div>
    );
  },
};

export const Floating: Story = {
  parameters: { layout: 'fullscreen' },
  render: () => {
    const [selected, setSelected] = useState<React.Key[]>([]);
    return (
      <div style={{ padding: 24, minHeight: '90vh', position: 'relative' }}>
        <Space style={{ marginBottom: 16 }}>
          <Button onClick={() => setSelected(rows.map((r) => r.id))}>
            選取全部
          </Button>
          <Button onClick={() => setSelected([])}>清空</Button>
        </Space>
        <Table<Row>
          rowKey="id"
          rowSelection={{
            selectedRowKeys: selected,
            onChange: setSelected,
          }}
          columns={cols}
          dataSource={rows}
          pagination={false}
        />
        <BulkActionBar
          variant="floating"
          selectedCount={selected.length}
          actions={[
            { key: 'export', label: '匯出', icon: <DownloadOutlined />, onClick: () => {} },
            { key: 'del', label: '刪除', icon: <DeleteOutlined />, danger: true, onClick: () => {} },
          ]}
          onClear={() => setSelected([])}
        />
      </div>
    );
  },
};
