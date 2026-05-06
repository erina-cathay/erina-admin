import { LockOutlined, SearchOutlined, UserOutlined } from '@ant-design/icons';
import type { Meta, StoryObj } from '@storybook/react';
import {
  Button,
  Checkbox,
  DatePicker,
  Form,
  Input,
  InputNumber,
  Radio,
  Rate,
  Select,
  Slider,
  Space,
  Switch,
  TimePicker,
  Upload,
} from 'antd';
import { UploadOutlined } from '@ant-design/icons';

const meta: Meta = {
  title: 'Foundations/Form',
  parameters: { layout: 'padded' },
};
export default meta;
type Story = StoryObj;

export const Inputs: Story = {
  render: () => (
    <Space direction="vertical" size={12} style={{ width: 320 }}>
      <Input placeholder="一般輸入" />
      <Input prefix={<UserOutlined />} placeholder="帶 prefix icon" />
      <Input.Password prefix={<LockOutlined />} placeholder="密碼" />
      <Input.Search placeholder="搜尋（按 Enter）" enterButton />
      <Input.TextArea placeholder="多行輸入" rows={3} />
      <InputNumber min={0} max={100} defaultValue={42} style={{ width: '100%' }} />
    </Space>
  ),
};

export const SelectDemo: Story = {
  name: 'Select',
  render: () => (
    <Space direction="vertical" size={12} style={{ width: 320 }}>
      <Select
        placeholder="單選"
        options={[
          { value: 'admin', label: '管理員' },
          { value: 'editor', label: '編輯者' },
          { value: 'viewer', label: '檢視者' },
        ]}
      />
      <Select
        mode="multiple"
        placeholder="多選"
        options={[
          { value: 'read', label: '讀取' },
          { value: 'write', label: '寫入' },
          { value: 'delete', label: '刪除' },
        ]}
      />
      <Select
        showSearch
        placeholder="可搜尋"
        options={Array.from({ length: 6 }, (_, i) => ({
          value: `item-${i}`,
          label: `項目 ${i + 1}`,
        }))}
      />
    </Space>
  ),
};

export const ChoiceControls: Story = {
  render: () => (
    <Space direction="vertical" size={16}>
      <div>
        <div style={{ marginBottom: 4 }}>Checkbox</div>
        <Checkbox.Group
          defaultValue={['read']}
          options={[
            { label: '讀取', value: 'read' },
            { label: '寫入', value: 'write' },
            { label: '刪除', value: 'delete' },
          ]}
        />
      </div>
      <div>
        <div style={{ marginBottom: 4 }}>Radio</div>
        <Radio.Group defaultValue="editor">
          <Radio value="admin">管理員</Radio>
          <Radio value="editor">編輯者</Radio>
          <Radio value="viewer">檢視者</Radio>
        </Radio.Group>
      </div>
      <div>
        <div style={{ marginBottom: 4 }}>Switch</div>
        <Space>
          <Switch defaultChecked /> 啟用
          <Switch /> 停用
          <Switch loading defaultChecked /> 切換中
        </Space>
      </div>
    </Space>
  ),
};

export const DateAndTime: Story = {
  render: () => (
    <Space direction="vertical" size={12} style={{ width: 320 }}>
      <DatePicker style={{ width: '100%' }} />
      <DatePicker.RangePicker style={{ width: '100%' }} />
      <TimePicker style={{ width: '100%' }} />
    </Space>
  ),
};

export const RangeAndRate: Story = {
  render: () => (
    <Space direction="vertical" size={16} style={{ width: 320 }}>
      <Slider defaultValue={30} />
      <Slider range defaultValue={[20, 60]} />
      <Rate defaultValue={3.5} allowHalf />
    </Space>
  ),
};

export const UploadDemo: Story = {
  name: 'Upload',
  render: () => (
    <Upload>
      <Button icon={<UploadOutlined />}>選擇檔案</Button>
    </Upload>
  ),
};

export const FullForm: Story = {
  render: () => (
    <Form
      layout="vertical"
      style={{ maxWidth: 480 }}
      initialValues={{ role: 'editor', active: true }}
    >
      <Form.Item label="姓名" name="name" rules={[{ required: true }]}>
        <Input placeholder="例：陳怡如" />
      </Form.Item>
      <Form.Item label="Email" name="email" rules={[{ required: true, type: 'email' }]}>
        <Input prefix={<UserOutlined />} placeholder="example@cathaybk.com.tw" />
      </Form.Item>
      <Form.Item label="角色" name="role">
        <Select
          options={[
            { value: 'admin', label: '管理員' },
            { value: 'editor', label: '編輯者' },
            { value: 'viewer', label: '檢視者' },
          ]}
        />
      </Form.Item>
      <Form.Item label="關鍵字" name="q">
        <Input prefix={<SearchOutlined />} placeholder="搜尋…" />
      </Form.Item>
      <Form.Item label="啟用中" name="active" valuePropName="checked">
        <Switch />
      </Form.Item>
      <Space>
        <Button type="primary">送出</Button>
        <Button>取消</Button>
      </Space>
    </Form>
  ),
};
