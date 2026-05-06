import type { Meta, StoryObj } from '@storybook/react';
import {
  Alert,
  Button,
  Empty,
  Modal,
  Progress,
  Result,
  Skeleton,
  Space,
  Spin,
  message,
  notification,
} from 'antd';
import { useState } from 'react';

const meta: Meta = {
  title: 'Foundations/Feedback',
  parameters: { layout: 'padded' },
};
export default meta;
type Story = StoryObj;

export const Alerts: Story = {
  render: () => (
    <Space direction="vertical" size={12} style={{ width: 480 }}>
      <Alert type="success" message="儲存成功" showIcon />
      <Alert type="info" message="這只是說明訊息" showIcon />
      <Alert type="warning" message="操作有風險" showIcon closable />
      <Alert type="error" message="儲存失敗" description="請檢查網路連線後再試一次" showIcon />
    </Space>
  ),
};

export const Toasts: Story = {
  render: () => {
    const [api, ctx] = message.useMessage();
    const [napi, nctx] = notification.useNotification();
    return (
      <Space direction="vertical">
        {ctx}
        {nctx}
        <Space wrap>
          <Button onClick={() => api.success('儲存成功')}>message.success</Button>
          <Button onClick={() => api.error('發生錯誤')}>message.error</Button>
          <Button onClick={() => api.warning('注意一下')}>message.warning</Button>
          <Button onClick={() => api.loading('處理中...', 1.5)}>message.loading</Button>
        </Space>
        <Space wrap>
          <Button
            onClick={() =>
              napi.success({ message: '部署成功', description: 'v0.1.2 已上線' })
            }
          >
            notification.success
          </Button>
          <Button
            onClick={() =>
              napi.error({ message: '部署失敗', description: '單元測試未通過' })
            }
          >
            notification.error
          </Button>
        </Space>
      </Space>
    );
  },
};

export const ModalDemo: Story = {
  name: 'Modal',
  render: () => {
    const [open, setOpen] = useState(false);
    return (
      <>
        <Button type="primary" onClick={() => setOpen(true)}>
          開啟 Modal
        </Button>
        <Modal
          title="確認操作"
          open={open}
          onCancel={() => setOpen(false)}
          onOk={() => setOpen(false)}
          okText="確認"
          cancelText="取消"
        >
          <p>這是一段提示訊息，用來描述使用者即將執行的動作。</p>
        </Modal>
      </>
    );
  },
};

export const Loaders: Story = {
  render: () => (
    <Space direction="vertical" size={20} style={{ width: 480 }}>
      <Space>
        <Spin />
        <Spin size="large" />
        <Spin tip="載入中..." />
      </Space>
      <Skeleton active />
      <Progress percent={30} />
      <Progress percent={70} status="active" />
      <Progress percent={100} />
      <Progress type="circle" percent={75} />
    </Space>
  ),
};

export const States: Story = {
  render: () => (
    <Space direction="vertical" size={20}>
      <Empty description="目前沒有資料" />
      <Result
        status="success"
        title="操作成功"
        subTitle="你可以繼續下一步"
        extra={<Button type="primary">繼續</Button>}
      />
      <Result
        status="404"
        title="404"
        subTitle="找不到這個頁面"
        extra={<Button type="primary">回首頁</Button>}
      />
    </Space>
  ),
};
