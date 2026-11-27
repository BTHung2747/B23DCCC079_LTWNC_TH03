'use server';

import { revalidatePath } from 'next/cache';
import { auth } from '@/xac-thuc';
import { can } from '@/lib/phan-quyen';
import { moderatePendingPost } from '@/lib/kiem-duyet';

export async function moderatePost(id: number, status: 'approved' | 'hidden'): Promise<void> {
  const session = await auth();
  if (!session || !can(session.user.role, 'post:moderate')) throw new Error('Không có quyền');
  if (!moderatePendingPost(id, status)) return;
  for (const path of ['/admin', '/my-posts', '/posts', '/', `/posts/${id}`]) revalidatePath(path);
}
