import { UserOutlined } from '@ant-design/icons';
import type { Meta, StoryObj } from '@storybook/react';
import {
  Avatar,
  Badge,
  Card,
  Descriptions,
  Divider,
  Popover,
  Space,
  Statistic,
  Tag,
  Timeline,
  Tooltip,
} from 'antd';

const meta: Meta = {
  title: 'Foundations/Data Display',
  parameters: { layout: 'padded' },
};
export default meta;
type Story = StoryObj;

export const Tags: Story = {
  render: () => (
    <Space wrap>
      <Tag>預設</Tag>
      <Tag color="blue">藍色</Tag>
      <Tag color="green">綠色</Tag>
      <Tag color="red">紅色</Tag>
      <Tag color="orange">橘色</Tag>
      <Tag color="purple">紫色</Tag>
      <Tag color="processing">processing</Tag>
      <Tag color="success">success</Tag>
      <Tag color="warning">warning</Tag>
      <Tag color="error">error</Tag>
      <Tag closable>可關閉</Tag>
    </Space>
  ),
};

export const Badges: Story = {
  render: () => (
    <Space size={32}>
      <Badge count={5}>
        <Avatar shape="square" icon={<UserOutlined />} />
      </Badge>
      <Badge count={99}>
        <Avatar shape="square" icon={<UserOutlined />} />
      </Badge>
      <Badge count={100} overflowCount={99}>
        <Avatar shape="square" icon={<UserOutlined />} />
      </Badge>
      <Badge dot>
        <Avatar shape="square" icon={<UserOutlined />} />
      </Badge>
      <Badge status="success" text="運行中" />
      <Badge status="error" text="異常" />
      <Badge status="processing" text="部署中" />
    </Space>
  ),
};

export const Avatars: Story = {
  render: () => (
    <Space>
      <Avatar icon={<UserOutlined />} />
      <Avatar style={{ background: '#7B68EE' }}>EC</Avatar>
      <Avatar style={{ background: '#1677ff' }}>陳</Avatar>
      <Avatar size={48} icon={<UserOutlined />} />
      <Avatar.Group>
        <Avatar style={{ background: '#1677ff' }}>陳</Avatar>
        <Avatar style={{ background: '#52c41a' }}>王</Avatar>
        <Avatar style={{ background: '#faad14' }}>李</Avatar>
        <Avatar style={{ background: '#ff4d4f' }}>+5</Avatar>
      </Avatar.Group>
    </Space>
  ),
};

export const TooltipsAndPopover: Story = {
  render: () => (
    <Space>
      <Tooltip title="這是 tooltip">
        <span style={{ borderBottom: '1px dashed' }}>滑過看看</span>
      </Tooltip>
      <Popover
        title="角色說明"
        content={
          <div style={{ width: 200 }}>
            管理員可進行所有操作；編輯者僅能管理使用者；檢視者只能讀取。
          </div>
        }
      >
        <span style={{ borderBottom: '1px dashed' }}>點我看 Popover</span>
      </Popover>
    </Space>
  ),
};

export const Stats: Story = {
  render: () => (
    <Space size={32} wrap>
      <Statistic title="今日活躍" value={1893} suffix="人" />
      <Statistic title="月成長率" value={11.28} suffix="%" valueStyle={{ color: '#52c41a' }} />
      <Statistic title="待處理" value={42} valueStyle={{ color: '#ff4d4f' }} />
    </Space>
  ),
};

export const DescriptionsDemo: Story = {
  name: 'Descriptions',
  render: () => (
    <Card title="使用者資料">
      <Descriptions column={2}>
        <Descriptions.Item label="姓名">陳怡如</Descriptions.Item>
        <Descriptions.Item label="部門">資訊部</Descriptions.Item>
        <Descriptions.Item label="Email">erina@cathaybk.com.tw</Descriptions.Item>
        <Descriptions.Item label="角色">
          <Tag color="red">管理員</Tag>
        </Descriptions.Item>
        <Descriptions.Item label="入職">2023-04-01</Descriptions.Item>
        <Descriptions.Item label="狀態">
          <Badge status="success" text="啟用中" />
        </Descriptions.Item>
      </Descriptions>
    </Card>
  ),
};

export const TimelineDemo: Story = {
  name: 'Timeline',
  render: () => (
    <Timeline
      items={[
        { color: 'green', children: '建立帳號 2026-04-01' },
        { color: 'blue', children: '通過 KYC 審核 2026-04-03' },
        { color: 'gray', children: '首次登入 2026-04-05' },
        { color: 'red', children: '被回報異常 2026-05-02' },
      ]}
    />
  ),
};

export const SeparatorDivider: Story = {
  name: 'Divider',
  render: () => (
    <div>
      <p>段落一的內容</p>
      <Divider />
      <p>段落二的內容</p>
      <Divider orientation="left">分組標題</Divider>
      <p>段落三的內容</p>
    </div>
  ),
};
