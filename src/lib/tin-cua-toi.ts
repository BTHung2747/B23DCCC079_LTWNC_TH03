import type { Category, Kind, Place, Post, PostInput, PostStatus } from '@/kieu-du-lieu';
import { db } from './kho-du-lieu';

export function parseStatus(value: unknown): PostStatus | undefined {
  return value === 'pending' || value === 'approved' || value === 'hidden' ? value : undefined;
}

export function listMine(email: string, status?: string, cursor = 0, size = 8) {
  const selectedStatus = parseStatus(status);
  const posts = db.posts.filter((post) =>
    post.authorEmail === email && (!selectedStatus || post.status === selectedStatus),
  );
  const start = Number.isSafeInteger(cursor) && cursor >= 0 ? cursor : 0;
  const count = Number.isSafeInteger(size) && size > 0 ? size : 8;
  const items = posts.slice(start, start + count);
  return {
    items,
    nextCursor: start + items.length < posts.length ? start + items.length : null,
    total: posts.length,
  };
}

export function submitPost(email: string, input: PostInput): Post {
  const post: Post = {
    id: db.nextPostId++,
    title: input.title.trim(),
    kind: input.kind as Kind,
    category: input.category as Category,
    place: input.place as Place,
    date: input.date,
    description: `${input.description.trim()}\nLiên hệ: ${input.contactType} ${input.contact.trim()}`,
    authorEmail: email,
    status: 'pending',
    resolved: false,
  };
  db.posts.unshift(post);
  return post;
}

export function resolvePost(email: string, id: number) {
  const post = db.posts.find((item) => item.id === id);
  if (!post) return 'not-found';
  if (post.authorEmail !== email) return 'forbidden';
  if (post.status !== 'approved') return 'not-approved';
  post.resolved = true;
  return 'ok';
}
