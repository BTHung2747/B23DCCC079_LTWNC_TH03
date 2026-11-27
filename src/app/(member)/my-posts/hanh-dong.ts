'use server';

import { revalidatePath } from 'next/cache';
import { auth } from '@/xac-thuc';
import { can } from '@/lib/phan-quyen';
import { toPostInput, validatePost } from '@/lib/kiem-tra-tin-dang';
import { resolvePost, submitPost } from '@/lib/tin-cua-toi';
import type { PostFormState } from '@/kieu-du-lieu';

export async function createPostAction(prevState: PostFormState, formData: FormData): Promise<PostFormState> {
  void prevState;
  const values = toPostInput(formData);
  const session = await auth();
  if (!session?.user.email || !can(session.user.role, 'post:create')) {
    return { errors: {}, values, message: 'Không có quyền' };
  }
  const errors = validatePost(values);
  if (Object.keys(errors).length > 0) return { errors, values };
  submitPost(session.user.email, values);
  revalidatePath('/my-posts');
  return { errors: {}, values: {}, message: 'Đã gửi tin, chờ kiểm duyệt', ok: true };
}

export async function resolvePostAction(id: number): Promise<void> {
  const session = await auth();
  if (!session?.user.email || !can(session.user.role, 'post:resolve')) throw new Error('Không có quyền');
  const result = resolvePost(session.user.email, id);
  if (result !== 'ok') {
    const messages = { 'not-found': 'Không tìm thấy tin đăng', forbidden: 'Không có quyền', 'not-approved': 'Tin chưa được duyệt' };
    throw new Error(messages[result]);
  }
  for (const path of ['/my-posts', '/posts', '/', `/posts/${id}`]) revalidatePath(path);
}
