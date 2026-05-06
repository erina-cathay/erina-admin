import { PlusOutlined, ReloadOutlined } from '@ant-design/icons';
import type { Meta, StoryObj } from '@storybook/react';
import { Button } from 'antd';
import { PageHeader } from './PageHeader';

const meta: Meta<typeof PageHeader> = {
  title: 'Components/PageHeader',
  component: PageHeader,
  parameters: { layout: 'padded' },
};
export default meta;
type Story = StoryObj<typeof PageHeader>;

export const Default: Story = {
  args: { title: '使用者管理' },
};

export const WithSubtitle: Story = {
  args: {
    title: '使用者管理',
    subtitle: '管理系統內所有使用者的帳號、角色與狀態',
  },
};

export const WithBreadcrumb: Story = {
  args: {
    title: '使用者管理',
    subtitle: '管理系統內所有使用者的帳號、角色與狀態',
    breadcrumbs: [
      { label: '系統管理' },
      { label: '使用者管理' },
    ],
  },
};

export const WithActions: Story = {
  args: {
    title: '使用者管理',
    subtitle: '共 5 位使用者',
    breadcrumbs: [{ label: '系統管理' }, { label: '使用者管理' }],
    actions: (
      <>
        <Button icon={<ReloadOutlined />}>重新整理</Button>
        <Button type="primary" icon={<PlusOutlined />}>
          新增使用者
        </Button>
      </>
    ),
  },
};
