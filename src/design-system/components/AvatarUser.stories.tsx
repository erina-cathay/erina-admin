import type { Meta, StoryObj } from '@storybook/react';
import { Space } from 'antd';
import { AvatarUser } from './AvatarUser';

const meta: Meta<typeof AvatarUser> = {
  title: 'Components/AvatarUser',
  component: AvatarUser,
  parameters: { layout: 'padded' },
};
export default meta;
type Story = StoryObj<typeof AvatarUser>;

export const Default: Story = {
  args: {
    name: '陳怡如',
    email: 'erina@cathaybk.com.tw',
    role: 'admin',
  },
};

export const NoEmail: Story = {
  args: { name: '王小明', role: 'editor' },
};

export const WithoutRole: Story = {
  args: {
    name: '李大華',
    email: 'lee.dh@cathaybk.com.tw',
  },
};

export const Sizes: Story = {
  render: () => (
    <Space direction="vertical">
      <AvatarUser name="陳怡如" email="erina@cathaybk.com.tw" role="admin" size="small" />
      <AvatarUser name="陳怡如" email="erina@cathaybk.com.tw" role="admin" size="default" />
      <AvatarUser name="陳怡如" email="erina@cathaybk.com.tw" role="admin" size="large" />
    </Space>
  ),
};

export const RoleVariants: Story = {
  render: () => (
    <Space direction="vertical">
      <AvatarUser name="陳怡如" email="erina@cathaybk.com.tw" role="admin" />
      <AvatarUser name="王小明" email="wang.xm@cathaybk.com.tw" role="editor" />
      <AvatarUser name="李大華" email="lee.dh@cathaybk.com.tw" role="viewer" />
    </Space>
  ),
};
