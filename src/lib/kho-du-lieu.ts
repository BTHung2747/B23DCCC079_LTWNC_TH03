import { generatePosts } from '../data/tin-dang';
import type { Post } from '../kieu-du-lieu';

interface Db {
  posts: Post[];
  nextPostId: number;
}

const g = globalThis as unknown as { __foundDb?: Db };

export const db: Db = (g.__foundDb ??= {
  posts: generatePosts(36),
  nextPostId: 37,
});
