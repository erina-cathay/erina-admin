import type { Request, Response } from 'express';

type Role = 'admin' | 'editor' | 'viewer';
type Status = 'active' | 'inactive';

interface User {
  id: string;
  name: string;
  email: string;
  role: Role;
  status: Status;
  department: string;
  joinedAt: string;
  lastLogin: string;
}

const departments = [
  '資訊部',
  '業務部',
  '風險管理部',
  '財務部',
  '人力資源部',
  '法務部',
  '客戶服務部',
  '企劃部',
] as const;

let store: User[] = [
  // ─── 管理員（3 位）───
  { id: 'u-001', name: '陳怡如', email: 'erina@cathaybk.com.tw',     role: 'admin',  status: 'active',   department: '資訊部',     joinedAt: '2023-04-01', lastLogin: '2026-05-06 09:32' },
  { id: 'u-002', name: '黃文傑', email: 'huang.wj@cathaybk.com.tw', role: 'admin',  status: 'active',   department: '資訊部',     joinedAt: '2021-08-15', lastLogin: '2026-05-06 08:14' },
  { id: 'u-003', name: '蔡明杰', email: 'tsai.mj@cathaybk.com.tw',  role: 'admin',  status: 'active',   department: '風險管理部', joinedAt: '2020-03-22', lastLogin: '2026-05-05 17:45' },

  // ─── 編輯者（10 位）───
  { id: 'u-004', name: '王小明', email: 'wang.xm@cathaybk.com.tw',  role: 'editor', status: 'active',   department: '業務部',     joinedAt: '2022-07-11', lastLogin: '2026-05-06 09:11' },
  { id: 'u-005', name: '林佳蓉', email: 'lin.jr@cathaybk.com.tw',   role: 'editor', status: 'active',   department: '客戶服務部', joinedAt: '2023-01-09', lastLogin: '2026-05-06 10:02' },
  { id: 'u-006', name: '張嘉文', email: 'chang.jw@cathaybk.com.tw', role: 'editor', status: 'active',   department: '企劃部',     joinedAt: '2024-02-19', lastLogin: '2026-05-05 16:20' },
  { id: 'u-007', name: '劉建宏', email: 'liu.jh@cathaybk.com.tw',   role: 'editor', status: 'active',   department: '業務部',     joinedAt: '2022-11-03', lastLogin: '2026-05-05 14:50' },
  { id: 'u-008', name: '吳美玲', email: 'wu.ml@cathaybk.com.tw',    role: 'editor', status: 'active',   department: '人力資源部', joinedAt: '2021-05-28', lastLogin: '2026-05-04 18:40' },
  { id: 'u-009', name: '楊淑芬', email: 'yang.sf@cathaybk.com.tw',  role: 'editor', status: 'active',   department: '財務部',     joinedAt: '2020-09-14', lastLogin: '2026-05-04 11:15' },
  { id: 'u-010', name: '鄭佳穎', email: 'cheng.jy@cathaybk.com.tw', role: 'editor', status: 'active',   department: '法務部',     joinedAt: '2024-06-30', lastLogin: '2026-05-03 09:55' },
  { id: 'u-011', name: '林宛庭', email: 'lin.wt@cathaybk.com.tw',   role: 'editor', status: 'active',   department: '客戶服務部', joinedAt: '2023-09-18', lastLogin: '2026-05-02 15:24' },
  { id: 'u-012', name: '陳建志', email: 'chen.jz@cathaybk.com.tw',  role: 'editor', status: 'inactive', department: '業務部',     joinedAt: '2022-04-07', lastLogin: '2026-04-20 10:11' },
  { id: 'u-013', name: '李欣怡', email: 'li.xy@cathaybk.com.tw',    role: 'editor', status: 'active',   department: '企劃部',     joinedAt: '2025-01-13', lastLogin: '2026-05-05 13:08' },

  // ─── 檢視者（17 位）───
  { id: 'u-014', name: '李大華', email: 'lee.dh@cathaybk.com.tw',   role: 'viewer', status: 'inactive', department: '業務部',     joinedAt: '2019-12-05', lastLogin: '2026-04-28 16:50' },
  { id: 'u-015', name: '張志豪', email: 'chang.zh@cathaybk.com.tw', role: 'viewer', status: 'active',   department: '客戶服務部', joinedAt: '2024-08-22', lastLogin: '2026-05-03 18:24' },
  { id: 'u-016', name: '簡雅琪', email: 'chien.yc@cathaybk.com.tw', role: 'viewer', status: 'active',   department: '財務部',     joinedAt: '2023-11-30', lastLogin: '2026-05-06 09:00' },
  { id: 'u-017', name: '許志偉', email: 'hsu.zw@cathaybk.com.tw',   role: 'viewer', status: 'active',   department: '風險管理部', joinedAt: '2022-02-14', lastLogin: '2026-05-05 11:33' },
  { id: 'u-018', name: '周思婷', email: 'chou.st@cathaybk.com.tw',  role: 'viewer', status: 'active',   department: '人力資源部', joinedAt: '2024-03-01', lastLogin: '2026-05-04 17:12' },
  { id: 'u-019', name: '朱俊豪', email: 'chu.jh@cathaybk.com.tw',   role: 'viewer', status: 'active',   department: '資訊部',     joinedAt: '2025-02-26', lastLogin: '2026-05-06 08:45' },
  { id: 'u-020', name: '鄭國強', email: 'cheng.gq@cathaybk.com.tw', role: 'viewer', status: 'active',   department: '法務部',     joinedAt: '2021-06-19', lastLogin: '2026-05-02 16:00' },
  { id: 'u-021', name: '黃詠婷', email: 'huang.yt@cathaybk.com.tw', role: 'viewer', status: 'active',   department: '企劃部',     joinedAt: '2024-10-10', lastLogin: '2026-05-05 19:38' },
  { id: 'u-022', name: '王俊翔', email: 'wang.jx@cathaybk.com.tw',  role: 'viewer', status: 'active',   department: '業務部',     joinedAt: '2023-05-25', lastLogin: '2026-05-01 10:50' },
  { id: 'u-023', name: '吳承翰', email: 'wu.ch@cathaybk.com.tw',    role: 'viewer', status: 'active',   department: '客戶服務部', joinedAt: '2022-12-08', lastLogin: '2026-05-04 14:22' },
  { id: 'u-024', name: '楊承恩', email: 'yang.ce@cathaybk.com.tw',  role: 'viewer', status: 'active',   department: '財務部',     joinedAt: '2025-04-15', lastLogin: '2026-05-06 07:55' },
  { id: 'u-025', name: '林思妤', email: 'lin.sy@cathaybk.com.tw',   role: 'viewer', status: 'inactive', department: '客戶服務部', joinedAt: '2020-07-29', lastLogin: '2026-03-15 11:20' },
  { id: 'u-026', name: '何柏翰', email: 'ho.bh@cathaybk.com.tw',    role: 'viewer', status: 'active',   department: '資訊部',     joinedAt: '2024-11-04', lastLogin: '2026-05-05 09:17' },
  { id: 'u-027', name: '余宜珊', email: 'yu.ys@cathaybk.com.tw',    role: 'viewer', status: 'active',   department: '人力資源部', joinedAt: '2023-08-12', lastLogin: '2026-05-03 13:42' },
  { id: 'u-028', name: '賴怡君', email: 'lai.yj@cathaybk.com.tw',   role: 'viewer', status: 'inactive', department: '企劃部',     joinedAt: '2021-10-21', lastLogin: '2026-02-28 16:05' },
  { id: 'u-029', name: '廖家豪', email: 'liao.jh@cathaybk.com.tw',  role: 'viewer', status: 'active',   department: '法務部',     joinedAt: '2022-09-06', lastLogin: '2026-05-04 08:30' },
  { id: 'u-030', name: '陳冠廷', email: 'chen.gt@cathaybk.com.tw',  role: 'viewer', status: 'active',   department: '業務部',     joinedAt: '2025-03-17', lastLogin: '2026-05-05 15:48' },
];

let nextId = store.length + 1;

const wrap = <T,>(data: T) => ({ success: true, data });

export default {
  'GET /api/users': (req: Request, res: Response) => {
    const q = String(req.query.q ?? '').toLowerCase();
    const role = String(req.query.role ?? '');
    const status = String(req.query.status ?? '');
    const department = String(req.query.department ?? '');

    let list = store;
    if (q) {
      list = list.filter(
        (u) =>
          u.name.toLowerCase().includes(q) ||
          u.email.toLowerCase().includes(q) ||
          u.id.toLowerCase().includes(q),
      );
    }
    if (role) list = list.filter((u) => u.role === role);
    if (status) list = list.filter((u) => u.status === status);
    if (department) list = list.filter((u) => u.department === department);

    setTimeout(() => res.json(wrap(list)), 200);
  },

  'GET /api/users/departments': (_req: Request, res: Response) => {
    res.json(wrap([...departments]));
  },

  'POST /api/users': (req: Request, res: Response) => {
    const body = req.body as Partial<User>;
    const newUser: User = {
      id: `u-${String(nextId++).padStart(3, '0')}`,
      name: body.name ?? '',
      email: body.email ?? '',
      role: (body.role ?? 'viewer') as Role,
      status: 'active',
      department: body.department ?? '資訊部',
      joinedAt: new Date().toISOString().slice(0, 10),
      lastLogin: '—',
    };
    store = [newUser, ...store];
    setTimeout(() => res.json(wrap(newUser)), 200);
  },

  'PUT /api/users/:id': (req: Request, res: Response) => {
    const { id } = req.params;
    const idx = store.findIndex((u) => u.id === id);
    if (idx < 0) {
      res.status(404).json({ success: false, message: 'not found' });
      return;
    }
    store[idx] = { ...store[idx], ...(req.body as Partial<User>) };
    setTimeout(() => res.json(wrap(store[idx])), 200);
  },

  'DELETE /api/users/:id': (req: Request, res: Response) => {
    const { id } = req.params;
    const before = store.length;
    store = store.filter((u) => u.id !== id);
    if (store.length === before) {
      res.status(404).json({ success: false, message: 'not found' });
      return;
    }
    setTimeout(() => res.json(wrap({ id })), 200);
  },
};
