import { beforeEach, describe, expect, it, vi } from 'vitest';
import type { Session } from 'next-auth';
import { generatePosts } from '@/data/tin-dang';
import { db } from '@/lib/kho-du-lieu';
import { getModerationQueue } from '@/lib/kiem-duyet';
import { moderatePost } from './hanh-dong';

const mocks = vi.hoisted(() => ({
  auth: vi.fn<() => Promise<Session | null>>(),
  revalidatePath: vi.fn(),
}));
vi.mock('@/xac-thuc', () => ({ auth: mocks.auth }));
vi.mock('next/cache', () => ({ revalidatePath: mocks.revalidatePath }));

const admin: Session = {
  user: { id: 'u3', name: 'Quản trị Chợ', email: 'admin@ptit.edu.vn', role: 'admin' },
  expires: '2099-01-01T00:00:00Z',
};

beforeEach(() => {
  vi.clearAllMocks();
  mocks.auth.mockResolvedValue(admin);
  db.posts.splice(0, db.posts.length, ...generatePosts(36));
  db.nextPostId = 37;
});

describe('Server Action kiểm duyệt bảo vệ quyền và trạng thái', () => {
  it('khách gọi trực tiếp action bị từ chối', async () => {
    mocks.auth.mockResolvedValue(null);
    await expect(moderatePost(5, 'approved')).rejects.toThrow('Không có quyền');
    expect(getModerationQueue().counts).toEqual({ pending: 6, approved: 24, hidden: 6 });
    expect(mocks.revalidatePath).not.toHaveBeenCalled();
  });

  it('thành viên không được kiểm duyệt dù bỏ qua giao diện và proxy', async () => {
    mocks.auth.mockResolvedValue({ ...admin, user: { ...admin.user, role: 'member' } });
    await expect(moderatePost(5, 'hidden')).rejects.toThrow('Không có quyền');
    expect(getModerationQueue().counts).toEqual({ pending: 6, approved: 24, hidden: 6 });
    expect(mocks.revalidatePath).not.toHaveBeenCalled();
  });

  it('admin duyệt tin chờ duyệt và làm mới toàn bộ trang liên quan', async () => {
    await moderatePost(5, 'approved');
    expect(getModerationQueue().counts).toEqual({ pending: 5, approved: 25, hidden: 6 });
    expect(db.posts.find((post) => post.id === 5)?.status).toBe('approved');
    expect(mocks.revalidatePath.mock.calls.map(([path]) => path)).toEqual(['/admin', '/my-posts', '/posts', '/', '/posts/5']);
  });

  it('admin ẩn tin chờ duyệt mà không tăng số tin đang hiển thị', async () => {
    await moderatePost(5, 'hidden');
    expect(getModerationQueue().counts).toEqual({ pending: 5, approved: 24, hidden: 7 });
    expect(db.posts.find((post) => post.id === 5)?.status).toBe('hidden');
  });

  it('không sửa lại tin đã duyệt, đã ẩn hoặc id không tồn tại', async () => {
    const before = db.posts.map((post) => ({ ...post }));
    for (const id of [2, 6, 999]) await moderatePost(id, 'approved');
    expect(db.posts).toEqual(before);
    expect(mocks.revalidatePath).not.toHaveBeenCalled();
  });

  it('từ chối giá trị trạng thái bị sửa thành giá trị ngoài hai lựa chọn', async () => {
    const invalidStatus = 'pending' as Parameters<typeof moderatePost>[1];
    await moderatePost(5, invalidStatus);
    expect(getModerationQueue().counts).toEqual({ pending: 6, approved: 24, hidden: 6 });
    expect(mocks.revalidatePath).not.toHaveBeenCalled();
  });
});
