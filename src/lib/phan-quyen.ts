import type { Role } from '@/kieu-du-lieu';

export type Action = 'post:view' | 'post:create' | 'post:resolve' | 'post:moderate';

const PERMISSIONS: Record<Role | 'guest', readonly Action[]> = {
  guest: ['post:view'],
  member: ['post:view', 'post:create', 'post:resolve'],
  admin: ['post:view', 'post:moderate'],
};

export function can(role: Role | undefined, action: Action): boolean {
  return PERMISSIONS[role ?? 'guest']?.includes(action) ?? false;
}
