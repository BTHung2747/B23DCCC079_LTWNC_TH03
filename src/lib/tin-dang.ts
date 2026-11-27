import type { Kind, Post } from '@/kieu-du-lieu';
import { db } from './kho-du-lieu';

export interface PublicPostFilters {
  q?: string;
  kind?: Kind;
  sort?: 'date-desc' | 'date-asc';
}

export function isPublicPost(post: Post): boolean {
  return post.status === 'approved' && !post.resolved;
}

export async function listPublicPosts(filters: PublicPostFilters = {}): Promise<Post[]> {
  await new Promise((resolve) => setTimeout(resolve, 600));
  const query = filters.q?.trim().toLocaleLowerCase('vi-VN') ?? '';
  const posts = db.posts.filter((post) =>
    isPublicPost(post)
    && (!query || post.title.toLocaleLowerCase('vi-VN').includes(query))
    && (!filters.kind || post.kind === filters.kind),
  );
  if (filters.sort === 'date-desc') posts.sort((a, b) => b.date.localeCompare(a.date));
  else if (filters.sort === 'date-asc') posts.sort((a, b) => a.date.localeCompare(b.date));
  return posts;
}

export async function getPublicPost(id: number): Promise<Post | undefined> {
  return db.posts.find((post) => post.id === id && isPublicPost(post));
}
