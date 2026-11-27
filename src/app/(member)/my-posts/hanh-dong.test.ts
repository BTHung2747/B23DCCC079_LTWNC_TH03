import { beforeEach, describe, expect, it, vi } from 'vitest';
import type { Session } from 'next-auth';
import { generatePosts } from '@/data/tin-dang';
import { db } from '@/lib/kho-du-lieu';
import { createPostAction, resolvePostAction } from './hanh-dong';

const mocks = vi.hoisted(() => ({
  auth: vi.fn<() => Promise<Session | null>>(),
  revalidatePath: vi.fn(),
}));
vi.mock('@/xac-thuc', () => ({ auth: mocks.auth }));
vi.mock('next/cache', () => ({ revalidatePath: mocks.revalidatePath }));

const member: Session = {
  user: { id: 'u1', name: 'Nguyễn Văn An', email: 'sv01@ptit.edu.vn', role: 'member' },
  expires: '2099-01-01T00:00:00Z',
};

function validForm(): FormData {
  const form = new FormData();
  const values = { title: 'Mất tai nghe không dây', kind: 'Thất lạc', category: 'Khác', place: 'Thư viện', date: '2020-01-01', description: 'Tai nghe màu đen để quên trong thư viện.', contactType: 'Email', contact: 'an@ptit.edu.vn' };
  for (const [key, value] of Object.entries(values)) form.set(key, value);
  return form;
}

beforeEach(() => {
  vi.clearAllMocks();
  mocks.auth.mockResolvedValue(member);
  db.posts.splice(0, db.posts.length, ...generatePosts(36));
  db.nextPostId = 37;
});

describe('Server Action tự kiểm tra phiên và quyền', () => {
  it('khách gọi trực tiếp action bị từ chối và không làm đổi dữ liệu', async () => {
    mocks.auth.mockResolvedValue(null);
    const result = await createPostAction({ errors: {}, values: {} }, validForm());
    expect(result.message).toBe('Không có quyền');
    expect(result.values.title).toBe('Mất tai nghe không dây');
    expect(db.posts).toHaveLength(36);
  });

  it('admin đăng tin bị từ chối dù dữ liệu hợp lệ và vẫn giữ dữ liệu nhập', async () => {
    mocks.auth.mockResolvedValue({ ...member, user: { ...member.user, role: 'admin' } });
    const result = await createPostAction({ errors: {}, values: {} }, validForm());
    expect(result).toMatchObject({ message: 'Không có quyền', values: { contactType: 'Email', title: 'Mất tai nghe không dây' } });
    expect(db.posts).toHaveLength(36);
    expect(mocks.revalidatePath).not.toHaveBeenCalled();
  });

  it('thành viên gửi lỗi không tạo tin', async () => {
    const result = await createPostAction({ errors: {}, values: {} }, new FormData());
    expect(result.errors.title).toBe('Tiêu đề tối thiểu 5 ký tự');
    expect(db.posts).toHaveLength(36);
  });

  it('thành viên gửi hợp lệ tạo tin chờ duyệt và làm mới danh sách cá nhân', async () => {
    const result = await createPostAction({ errors: {}, values: {} }, validForm());
    expect(result).toEqual({ errors: {}, values: {}, message: 'Đã gửi tin, chờ kiểm duyệt', ok: true });
    expect(db.posts[0]).toMatchObject({ id: 37, status: 'pending', authorEmail: member.user.email });
    expect(mocks.revalidatePath).toHaveBeenCalledWith('/my-posts');
  });

  it('không cho đánh dấu tin của người khác dù thành viên có quyền thao tác', async () => {
    await expect(resolvePostAction(1)).rejects.toThrow('Không có quyền');
    expect(db.posts.find((post) => post.id === 1)?.resolved).toBe(false);
    expect(mocks.revalidatePath).not.toHaveBeenCalled();
  });

  it('đánh dấu thành công làm mới đủ bốn trang liên quan', async () => {
    await resolvePostAction(2);
    expect(db.posts.find((post) => post.id === 2)?.resolved).toBe(true);
    expect(mocks.revalidatePath.mock.calls.map(([path]) => path)).toEqual(['/my-posts', '/posts', '/', '/posts/2']);
  });

  it('admin không có quyền đánh dấu đã nhận lại', async () => {
    mocks.auth.mockResolvedValue({ ...member, user: { ...member.user, role: 'admin' } });
    await expect(resolvePostAction(2)).rejects.toThrow('Không có quyền');
  });
});
