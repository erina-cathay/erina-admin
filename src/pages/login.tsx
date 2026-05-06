/**
 * 範例頁：登入
 * 示範設計系統 tokens：colors（颜色）、spacing（間距）
 * 對應 stories：design-system/tokens/Tokens.stories.tsx
 */
import { LockOutlined, UserOutlined } from '@ant-design/icons';
import { history, useModel } from '@umijs/max';
import { Alert, Button, Card, Form, Input, Typography } from 'antd';
import { useState } from 'react';
import { login } from '@/services/auth';
import { colors, spacing } from '@/design-system';

const { Title, Paragraph, Text } = Typography;

interface LoginValues {
  email: string;
  password: string;
}

export default function LoginPage() {
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const { refresh } = useModel('@@initialState');

  const handleSubmit = async (values: LoginValues) => {
    setError(null);
    setSubmitting(true);
    try {
      await login(values.email, values.password);
      await refresh();
      history.replace('/admin/dashboard');
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      style={{
        minHeight: '100vh',
        background: colors.neutral.bgLayout,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: spacing.md,
      }}
    >
      <Card style={{ width: 420 }}>
        <Title level={3} style={{ marginBottom: spacing.xs }}>
          Erina Admin 登入
        </Title>
        <Paragraph type="secondary" style={{ marginBottom: spacing.lg }}>
          使用測試帳號登入體驗不同角色的權限差異。
        </Paragraph>

        {error && (
          <Alert
            type="error"
            message={error}
            showIcon
            style={{ marginBottom: spacing.md }}
          />
        )}

        <Form<LoginValues>
          layout="vertical"
          onFinish={handleSubmit}
          autoComplete="off"
        >
          <Form.Item
            label="Email"
            name="email"
            rules={[{ required: true, type: 'email', message: '請輸入有效 email' }]}
          >
            <Input prefix={<UserOutlined />} placeholder="erina@cathaybk.com.tw" />
          </Form.Item>

          <Form.Item
            label="密碼"
            name="password"
            rules={[{ required: true, message: '請輸入密碼' }]}
          >
            <Input.Password prefix={<LockOutlined />} placeholder="admin / editor / viewer" />
          </Form.Item>

          <Form.Item>
            <Button
              type="primary"
              htmlType="submit"
              block
              size="large"
              loading={submitting}
            >
              登入
            </Button>
          </Form.Item>
        </Form>

        <div
          style={{
            background: colors.neutral.bgLayout,
            padding: spacing.sm,
            borderRadius: 6,
            fontSize: 12,
          }}
        >
          <Text strong>測試帳號（密碼 = 角色名）</Text>
          <ul style={{ margin: `${spacing.xs}px 0 0`, paddingLeft: spacing.lg }}>
            <li>erina@cathaybk.com.tw / admin（看到全部頁面）</li>
            <li>wang.xm@cathaybk.com.tw / editor（不能管理角色）</li>
            <li>lee.dh@cathaybk.com.tw / viewer（只能看不能改）</li>
          </ul>
        </div>
      </Card>
    </div>
  );
}
