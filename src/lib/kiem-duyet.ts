import type { PostStatus } from '@/kieu-du-lieu';
import { db } from './kho-du-lieu';

export function getModerationQueue() {
  const counts: Record<PostStatus, number> = { pending: 0, approved: 0, hidden: 0 };
  for (const post of db.posts) counts[post.status]++;
  return { counts, pending: db.posts.filter((post) => post.status === 'pending') };
}

export function moderatePendingPost(id: number, status: 'approved' | 'hidden'): boolean {
  if (status !== 'approved' && status !== 'hidden') return false;
  const post = db.posts.find((item) => item.id === id);
  if (!post || post.status !== 'pending') return false;
  post.status = status;
  return true;
}
