import type { Request, Response } from 'express';

interface AuditLog {
  id: string;
  ts: string;
  actor: string;
  action: string;
  target: string;
  status: 'success' | 'warning' | 'error';
}

const logs: AuditLog[] = [
  { id: 'l-001', ts: '2026-05-06 10:32', actor: '陳怡如',  action: '新增使用者',     target: '陳冠廷',         status: 'success' },
  { id: 'l-002', ts: '2026-05-06 10:15', actor: '黃文傑',  action: '修改角色',       target: '王俊翔 → editor',status: 'success' },
  { id: 'l-003', ts: '2026-05-06 09:48', actor: '陳怡如',  action: '停用使用者',     target: '李大華',         status: 'warning' },
  { id: 'l-004', ts: '2026-05-06 09:32', actor: '陳怡如',  action: '登入',           target: '—',              status: 'success' },
  { id: 'l-005', ts: '2026-05-06 09:14', actor: '蔡明杰',  action: '修改系統設定',   target: '密碼策略',       status: 'success' },
  { id: 'l-006', ts: '2026-05-06 08:50', actor: '黃文傑',  action: '失敗登入嘗試',   target: '—',              status: 'error' },
  { id: 'l-007', ts: '2026-05-06 08:14', actor: '黃文傑',  action: '登入',           target: '—',              status: 'success' },
  { id: 'l-008', ts: '2026-05-05 18:22', actor: '陳怡如',  action: '匯出使用者列表', target: 'CSV',            status: 'success' },
  { id: 'l-009', ts: '2026-05-05 17:45', actor: '蔡明杰',  action: '登入',           target: '—',              status: 'success' },
  { id: 'l-010', ts: '2026-05-05 16:20', actor: '張嘉文',  action: '修改使用者',     target: '林佳蓉',         status: 'success' },
  { id: 'l-011', ts: '2026-05-05 15:48', actor: '陳冠廷',  action: '登入',           target: '—',              status: 'success' },
  { id: 'l-012', ts: '2026-05-05 14:50', actor: '劉建宏',  action: '新增使用者',     target: '楊承恩',         status: 'success' },
  { id: 'l-013', ts: '2026-05-05 13:30', actor: '陳怡如',  action: '刪除使用者',     target: '舊測試帳號',     status: 'warning' },
  { id: 'l-014', ts: '2026-05-05 11:33', actor: '許志偉',  action: '登入',           target: '—',              status: 'success' },
  { id: 'l-015', ts: '2026-05-04 18:40', actor: '吳美玲',  action: '修改使用者',     target: '楊淑芬',         status: 'success' },
];

interface DashboardStats {
  totalUsers: number;
  activeUsers: number;
  inactiveUsers: number;
  byRole: { admin: number; editor: number; viewer: number };
  byDepartment: Record<string, number>;
  loginsToday: number;
  loginsLast7Days: number;
  newThisMonth: number;
  trends: { totalUsers: number; activeUsers: number; loginsLast7Days: number };
}

const stats: DashboardStats = {
  totalUsers: 30,
  activeUsers: 25,
  inactiveUsers: 5,
  byRole: { admin: 3, editor: 10, viewer: 17 },
  byDepartment: {
    資訊部: 4, 業務部: 6, 風險管理部: 2, 財務部: 3,
    人力資源部: 3, 法務部: 3, 客戶服務部: 5, 企劃部: 4,
  },
  loginsToday: 8,
  loginsLast7Days: 21,
  newThisMonth: 4,
  trends: {
    totalUsers: 13.6,
    activeUsers: 8.2,
    loginsLast7Days: -4.5,
  },
};

const wrap = <T,>(data: T) => ({ success: true, data });

export default {
  'GET /api/dashboard/stats': (_req: Request, res: Response) => {
    setTimeout(() => res.json(wrap(stats)), 200);
  },
  'GET /api/audit-logs': (req: Request, res: Response) => {
    const limit = Number(req.query.limit ?? logs.length);
    setTimeout(() => res.json(wrap(logs.slice(0, limit))), 200);
  },
};
