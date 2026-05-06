import { defineConfig } from '@umijs/max';
import { antdTheme } from './src/design-system/theme';

export default defineConfig({
  antd: {
    theme: antdTheme,
  },
  access: {},
  model: {},
  initialState: {},
  request: {},
  layout: {
    title: 'Erina Admin',
    locale: false,
  },
  routes: [
    { path: '/', redirect: '/admin/dashboard' },
    { path: '/login', component: './login', layout: false },
    {
      name: '系統管理',
      path: '/admin',
      access: 'canViewAdmin',
      routes: [
        {
          name: '儀表板',
          path: '/admin/dashboard',
          component: './admin/dashboard',
          access: 'canViewAdmin',
        },
        {
          name: '使用者管理',
          path: '/admin/users',
          component: './admin/users',
          access: 'canViewAdmin',
        },
        {
          name: '角色與權限',
          path: '/admin/roles',
          component: './admin/roles',
          access: 'canManageRoles',
        },
      ],
    },
  ],
  npmClient: 'npm',
});
