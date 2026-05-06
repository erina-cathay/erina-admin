import type { CurrentUser } from './services/auth';

export default function access(initialState: { currentUser?: CurrentUser }) {
  const role = initialState?.currentUser?.role;
  return {
    canViewAdmin: role === 'admin' || role === 'editor' || role === 'viewer',
    canEditUsers: role === 'admin' || role === 'editor',
    canManageRoles: role === 'admin',
  };
}
