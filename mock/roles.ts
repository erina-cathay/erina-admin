import type { Request, Response } from 'express';

interface RoleDef {
  key: string;
  name: string;
  description: string;
  badge: 'admin' | 'editor' | 'viewer' | 'success' | 'warning' | 'info';
  permissions: string[];
  userCount: number;
  isSystem: boolean;
}

interface Permission {
  key: string;
  resource: string;
  action: string;
  label: string;
}

const allPermissions: Permission[] = [
  { key: 'users:read',     resource: '使用者', action: '讀取', label: '查看使用者列表與詳情' },
  { key: 'users:write',    resource: '使用者', action: '編輯', label: '新增、修改使用者' },
  { key: 'users:delete',   resource: '使用者', action: '刪除', label: '刪除使用者' },
  { key: 'roles:read',     resource: '角色',   action: '讀取', label: '查看角色與權限' },
  { key: 'roles:write',    resource: '角色',   action: '編輯', label: '修改角色與權限分配' },
  { key: 'audit:read',     resource: '稽核',   action: '讀取', label: '查看操作紀錄' },
  { key: 'system:config',  resource: '系統',   action: '設定', label: '修改系統設定' },
];

const roles: RoleDef[] = [
  {
    key: 'super_admin',
    name: '系統超級管理員',
    description: '擁有全部權限，可管理使用者、角色與系統設定。',
    badge: 'admin',
    permissions: allPermissions.map((p) => p.key),
    userCount: 1,
    isSystem: true,
  },
  {
    key: 'admin',
    name: '系統管理員',
    description: '管理使用者與角色，但無法變更系統層級設定。',
    badge: 'admin',
    permissions: ['users:read', 'users:write', 'users:delete', 'roles:read', 'roles:write', 'audit:read'],
    userCount: 2,
    isSystem: true,
  },
  {
    key: 'editor',
    name: '編輯者',
    description: '可新增、修改使用者，但不能刪除或調整角色。',
    badge: 'editor',
    permissions: ['users:read', 'users:write', 'roles:read'],
    userCount: 10,
    isSystem: true,
  },
  {
    key: 'viewer',
    name: '檢視者',
    description: '唯讀，可查看使用者與角色資訊。',
    badge: 'viewer',
    permissions: ['users:read', 'roles:read'],
    userCount: 17,
    isSystem: true,
  },
  {
    key: 'auditor',
    name: '稽核員',
    description: '可查看所有讀取性資料以及完整操作紀錄。',
    badge: 'info',
    permissions: ['users:read', 'roles:read', 'audit:read'],
    userCount: 0,
    isSystem: false,
  },
];

const wrap = <T,>(data: T) => ({ success: true, data });

export default {
  'GET /api/roles': (_req: Request, res: Response) => {
    setTimeout(() => res.json(wrap(roles)), 200);
  },
  'GET /api/permissions': (_req: Request, res: Response) => {
    setTimeout(() => res.json(wrap(allPermissions)), 200);
  },
};
