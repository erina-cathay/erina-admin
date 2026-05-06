export type Role = 'admin' | 'editor' | 'viewer';

export interface CurrentUser {
  id: string;
  name: string;
  email: string;
  role: Role;
  avatar?: string;
}

const STORAGE_KEY = 'erina-admin-user';

const fakeAccounts: Array<{ password: string; user: CurrentUser }> = [
  {
    password: 'admin',
    user: {
      id: 'u-001',
      name: '陳怡如',
      email: 'erina@cathaybk.com.tw',
      role: 'admin',
    },
  },
  {
    password: 'editor',
    user: {
      id: 'u-002',
      name: '王小明',
      email: 'wang.xm@cathaybk.com.tw',
      role: 'editor',
    },
  },
  {
    password: 'viewer',
    user: {
      id: 'u-003',
      name: '李大華',
      email: 'lee.dh@cathaybk.com.tw',
      role: 'viewer',
    },
  },
];

export async function login(
  email: string,
  password: string,
): Promise<CurrentUser> {
  await new Promise((r) => setTimeout(r, 300));
  const match = fakeAccounts.find(
    (a) => a.user.email === email && a.password === password,
  );
  if (!match) {
    throw new Error('帳號或密碼錯誤');
  }
  saveUser(match.user);
  return match.user;
}

export function logout(): void {
  localStorage.removeItem(STORAGE_KEY);
}

export function loadUser(): CurrentUser | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as CurrentUser) : null;
  } catch {
    return null;
  }
}

function saveUser(user: CurrentUser): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(user));
}
