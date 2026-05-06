import {
  DeleteOutlined,
  DownloadOutlined,
  EditOutlined,
  PlusOutlined,
  SearchOutlined,
} from '@ant-design/icons';
import type { Meta, StoryObj } from '@storybook/react';
import { Button, Space } from 'antd';

const meta: Meta<typeof Button> = {
  title: 'Foundations/Button',
  component: Button,
  parameters: { layout: 'centered' },
};
export default meta;
type Story = StoryObj<typeof Button>;

export const Variants: Story = {
  render: () => (
    <Space wrap>
      <Button type="primary">Primary</Button>
      <Button>Default</Button>
      <Button type="dashed">Dashed</Button>
      <Button type="text">Text</Button>
      <Button type="link">Link</Button>
    </Space>
  ),
};

export const Sizes: Story = {
  render: () => (
    <Space wrap>
      <Button type="primary" size="large">大型按鈕</Button>
      <Button type="primary">中型按鈕</Button>
      <Button type="primary" size="small">小型</Button>
    </Space>
  ),
};

export const States: Story = {
  render: () => (
    <Space wrap>
      <Button type="primary">正常</Button>
      <Button type="primary" loading>讀取中</Button>
      <Button type="primary" disabled>停用</Button>
      <Button type="primary" danger>危險動作</Button>
      <Button type="primary" ghost>Ghost</Button>
    </Space>
  ),
};

export const WithIcons: Story = {
  render: () => (
    <Space wrap>
      <Button type="primary" icon={<PlusOutlined />}>新增</Button>
      <Button icon={<EditOutlined />}>編輯</Button>
      <Button icon={<DownloadOutlined />}>下載</Button>
      <Button danger icon={<DeleteOutlined />}>刪除</Button>
      <Button shape="circle" icon={<SearchOutlined />} />
    </Space>
  ),
};

export const ButtonGroup: Story = {
  render: () => (
    <Space.Compact>
      <Button>上一步</Button>
      <Button>下一步</Button>
      <Button type="primary">送出</Button>
    </Space.Compact>
  ),
};

export const Block: Story = {
  render: () => (
    <div style={{ width: 320 }}>
      <Button type="primary" block size="large">
        滿版按鈕（block）
      </Button>
    </div>
  ),
};
