import type { Meta, StoryObj } from '@storybook/react';
import { Space } from 'antd';
import { StatusTag } from './StatusTag';

const meta: Meta<typeof StatusTag> = {
  title: 'Components/StatusTag',
  component: StatusTag,
  args: { variant: 'admin' },
  argTypes: {
    variant: {
      control: 'select',
      options: [
        'admin',
        'editor',
        'viewer',
        'active',
        'inactive',
        'pending',
        'success',
        'warning',
        'error',
        'info',
      ],
    },
    label: { control: 'text' },
  },
};
export default meta;
type Story = StoryObj<typeof StatusTag>;

export const Default: Story = {};

export const Roles: Story = {
  render: () => (
    <Space wrap>
      <StatusTag variant="admin" />
      <StatusTag variant="editor" />
      <StatusTag variant="viewer" />
    </Space>
  ),
};

export const Statuses: Story = {
  render: () => (
    <Space wrap>
      <StatusTag variant="active" />
      <StatusTag variant="inactive" />
      <StatusTag variant="pending" />
    </Space>
  ),
};

export const Semantic: Story = {
  render: () => (
    <Space wrap>
      <StatusTag variant="success" />
      <StatusTag variant="warning" />
      <StatusTag variant="error" />
      <StatusTag variant="info" />
    </Space>
  ),
};

export const CustomLabel: Story = {
  args: { variant: 'editor', label: '部門主管' },
};
