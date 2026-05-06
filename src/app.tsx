import { history } from '@umijs/max';
import type { RunTimeLayoutConfig } from '@umijs/max';
import { Avatar, Dropdown, Space } from 'antd';
import type { ReactNode } from 'react';
import { LogoutOutlined, UserOutlined } from '@ant-design/icons';
import { ThemeProvider, ThemeSwitcher } from '@/design-system';
import { loadUser, logout, type CurrentUser } from './services/auth';

const PUBLIC_PATHS = ['/login'];

export function rootContainer(container: ReactNode) {
  return <ThemeProvider>{container}</ThemeProvider>;
}

export async function getInitialState(): Promise<{
  currentUser?: CurrentUser;
}> {
  const currentUser = loadUser();
  if (!currentUser && !PUBLIC_PATHS.includes(history.location.pathname)) {
    history.replace('/login');
  } else if (currentUser && history.location.pathname === '/login') {
    history.replace('/admin/dashboard');
  }
  return { currentUser: currentUser ?? undefined };
}

export const layout: RunTimeLayoutConfig = ({ initialState }) => {
  const user = initialState?.currentUser;
  return {
    title: 'Erina Admin',
    logo: false,
    locale: false,
    siderWidth: 220,
    rightContentRender: () => (
      <Space size={8} style={{ padding: '0 12px' }}>
        <ThemeSwitcher />
        {user && (
          <Dropdown
            menu={{
              items: [
                {
                  key: 'logout',
                  icon: <LogoutOutlined />,
                  label: '登出',
                  onClick: () => {
                    logout();
                    history.replace('/login');
                    window.location.reload();
                  },
                },
              ],
            }}
          >
            <Space style={{ cursor: 'pointer' }}>
              <Avatar size="small" icon={<UserOutlined />} />
              <span>
                {user.name}（{user.role}）
              </span>
            </Space>
          </Dropdown>
        )}
      </Space>
    ),
    onPageChange: () => {
      const { pathname } = history.location;
      if (!loadUser() && !PUBLIC_PATHS.includes(pathname)) {
        history.replace('/login');
      }
    },
  };
};
