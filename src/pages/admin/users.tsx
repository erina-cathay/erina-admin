/**
 * 範例頁：使用者管理（CRUD + 批次 + 過濾的完整範例）
 * 示範設計系統元件：PageHeader、DataTable、AvatarUser、StatusTag、
 *                  BulkActionBar、DateRangeFilter、EmptyState
 * 對應 stories：design-system/components/*.stories.tsx
 */
import {
  DeleteOutlined,
  EditOutlined,
  PauseOutlined,
  PlusOutlined,
} from '@ant-design/icons';
import { request, useAccess, useRequest } from '@umijs/max';
import {
  Button,
  Form,
  Input,
  Modal,
  Popconfirm,
  Select,
  Space,
  message,
} from 'antd';
import type { ColumnsType } from 'antd/es/table';
import dayjs from 'dayjs';
import { useMemo, useState } from 'react';
import {
  AvatarUser,
  BulkActionBar,
  DataTable,
  DateRangeFilter,
  EmptyState,
  PageHeader,
  StatusTag,
  type DateRange,
} from '@/design-system';
import type { StatusTagVariant } from '@/design-system';

type Role = Extract<StatusTagVariant, 'admin' | 'editor' | 'viewer'>;
type Status = Extract<StatusTagVariant, 'active' | 'inactive'>;

interface User {
  id: string;
  name: string;
  email: string;
  role: Role;
  status: Status;
  department: string;
  joinedAt: string;
  lastLogin: string;
}

interface ApiResponse<T> {
  success: boolean;
  data: T;
}

async function fetchUsers(): Promise<User[]> {
  const res = await request<ApiResponse<User[]>>('/api/users');
  return res.data;
}

export default function UsersPage() {
  const access = useAccess();
  const [modalOpen, setModalOpen] = useState(false);
  const [form] = Form.useForm<Pick<User, 'name' | 'email' | 'role' | 'department'>>();
  const [selected, setSelected] = useState<React.Key[]>([]);
  const [range, setRange] = useState<DateRange | null>(null);

  const { data, loading, refresh } = useRequest(fetchUsers);

  const filteredByRange = useMemo(() => {
    const list = data ?? [];
    if (!range || !range[0] || !range[1]) return list;
    const [start, end] = range;
    return list.filter((u) => {
      if (u.lastLogin === '—') return false;
      const ts = dayjs(u.lastLogin);
      return ts.isAfter(start) && ts.isBefore(end);
    });
  }, [data, range]);

  const handleToggleStatus = async (record: User) => {
    const next = record.status === 'active' ? 'inactive' : 'active';
    await request(`/api/users/${record.id}`, {
      method: 'PUT',
      data: { status: next },
    });
    message.success('狀態已更新');
    refresh();
  };

  const handleDelete = async (id: string) => {
    await request(`/api/users/${id}`, { method: 'DELETE' });
    message.success('已刪除');
    refresh();
  };

  const handleCreate = async () => {
    const values = await form.validateFields();
    await request('/api/users', { method: 'POST', data: values });
    message.success('已新增');
    setModalOpen(false);
    form.resetFields();
    refresh();
  };

  const handleBulkDeactivate = async () => {
    await Promise.all(
      selected.map((id) =>
        request(`/api/users/${id}`, {
          method: 'PUT',
          data: { status: 'inactive' },
        }),
      ),
    );
    message.success(`已停用 ${selected.length} 位使用者`);
    setSelected([]);
    refresh();
  };

  const handleBulkDelete = () => {
    Modal.confirm({
      title: `確定刪除 ${selected.length} 位使用者？`,
      content: '此動作無法還原。',
      okText: '確認刪除',
      okButtonProps: { danger: true },
      cancelText: '取消',
      onOk: async () => {
        await Promise.all(
          selected.map((id) =>
            request(`/api/users/${id}`, { method: 'DELETE' }),
          ),
        );
        message.success(`已刪除 ${selected.length} 位使用者`);
        setSelected([]);
        refresh();
      },
    });
  };

  const columns: ColumnsType<User> = [
    {
      title: '使用者',
      key: 'user',
      render: (_, record) => (
        <AvatarUser
          name={record.name}
          email={record.email}
          role={record.role}
        />
      ),
    },
    { title: 'ID', dataIndex: 'id', key: 'id', width: 100 },
    {
      title: '部門',
      dataIndex: 'department',
      key: 'department',
      width: 130,
      filters: [
        '資訊部', '業務部', '風險管理部', '財務部',
        '人力資源部', '法務部', '客戶服務部', '企劃部',
      ].map((d) => ({ text: d, value: d })),
      onFilter: (value, record) => record.department === value,
    },
    {
      title: '狀態',
      dataIndex: 'status',
      key: 'status',
      width: 100,
      render: (s: Status) => <StatusTag variant={s} />,
    },
    {
      title: '入職',
      dataIndex: 'joinedAt',
      key: 'joinedAt',
      width: 120,
      sorter: (a, b) => a.joinedAt.localeCompare(b.joinedAt),
    },
    {
      title: '最後登入',
      dataIndex: 'lastLogin',
      key: 'lastLogin',
      width: 180,
      sorter: (a, b) => a.lastLogin.localeCompare(b.lastLogin),
    },
    {
      title: '操作',
      key: 'action',
      width: 240,
      render: (_, record) => (
        <Space>
          <Button
            size="small"
            icon={<EditOutlined />}
            disabled={!access.canEditUsers}
          >
            編輯
          </Button>
          <Button
            size="small"
            disabled={!access.canEditUsers}
            onClick={() => handleToggleStatus(record)}
          >
            {record.status === 'active' ? '停用' : '啟用'}
          </Button>
          <Popconfirm
            title="確定刪除此使用者？"
            okText="刪除"
            cancelText="取消"
            okButtonProps={{ danger: true }}
            onConfirm={() => handleDelete(record.id)}
            disabled={!access.canEditUsers}
          >
            <Button
              size="small"
              danger
              icon={<DeleteOutlined />}
              disabled={!access.canEditUsers}
            >
              刪除
            </Button>
          </Popconfirm>
        </Space>
      ),
    },
  ];

  const total = filteredByRange.length;

  return (
    <>
      <PageHeader
        title="使用者管理"
        subtitle={`共 ${total} 位使用者${range && range[0] && range[1] ? '（已套用日期區間）' : ''}`}
        breadcrumbs={[{ label: '系統管理' }, { label: '使用者管理' }]}
        actions={
          access.canEditUsers && (
            <Button
              type="primary"
              icon={<PlusOutlined />}
              onClick={() => setModalOpen(true)}
            >
              新增使用者
            </Button>
          )
        }
      />

      <BulkActionBar
        selectedCount={selected.length}
        itemNoun="位"
        onClear={() => setSelected([])}
        actions={[
          {
            key: 'pause',
            label: '批次停用',
            icon: <PauseOutlined />,
            onClick: handleBulkDeactivate,
            disabled: !access.canEditUsers,
          },
          {
            key: 'del',
            label: '批次刪除',
            icon: <DeleteOutlined />,
            danger: true,
            onClick: handleBulkDelete,
            disabled: !access.canEditUsers,
          },
        ]}
      />

      <DataTable<User>
        title="使用者列表"
        rowKey="id"
        loading={loading}
        columns={columns}
        dataSource={filteredByRange}
        searchKeys={['name', 'email', 'id']}
        searchPlaceholder="搜尋姓名 / Email / ID"
        onRefresh={refresh}
        toolbar={
          <DateRangeFilter
            label="登入區間"
            value={range ?? undefined}
            onChange={setRange}
          />
        }
        rowSelection={{
          selectedRowKeys: selected,
          onChange: setSelected,
        }}
        locale={{
          emptyText: (
            <EmptyState
              image="simple"
              description={
                loading
                  ? '載入中…'
                  : range && range[0] && range[1]
                    ? '此區間沒有登入紀錄'
                    : '查無使用者，可點上方按鈕新增'
              }
            />
          ),
        }}
      />

      <Modal
        title="新增使用者"
        open={modalOpen}
        onCancel={() => setModalOpen(false)}
        onOk={handleCreate}
        okText="新增"
        cancelText="取消"
        destroyOnClose
      >
        <Form form={form} layout="vertical" preserve={false}>
          <Form.Item
            name="name"
            label="姓名"
            rules={[{ required: true, message: '請輸入姓名' }]}
          >
            <Input placeholder="例：陳小美" />
          </Form.Item>
          <Form.Item
            name="email"
            label="Email"
            rules={[{ required: true, type: 'email', message: '請輸入有效 email' }]}
          >
            <Input placeholder="example@cathaybk.com.tw" />
          </Form.Item>
          <Form.Item
            name="department"
            label="部門"
            rules={[{ required: true, message: '請選部門' }]}
            initialValue="資訊部"
          >
            <Select
              options={[
                '資訊部', '業務部', '風險管理部', '財務部',
                '人力資源部', '法務部', '客戶服務部', '企劃部',
              ].map((d) => ({ value: d, label: d }))}
            />
          </Form.Item>
          <Form.Item
            name="role"
            label="角色"
            rules={[{ required: true, message: '請選角色' }]}
            initialValue="viewer"
          >
            <Select
              options={[
                { value: 'admin', label: '管理員' },
                { value: 'editor', label: '編輯者' },
                { value: 'viewer', label: '檢視者' },
              ]}
            />
          </Form.Item>
        </Form>
      </Modal>
    </>
  );
}
