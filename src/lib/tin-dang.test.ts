import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { generatePosts } from '@/data/tin-dang';
import { db } from './kho-du-lieu';
import { getPublicPost, listPublicPosts } from './tin-dang';

beforeEach(() => {
  db.posts.splice(0, db.posts.length, ...generatePosts(36));
  db.nextPostId = 37;
  vi.useFakeTimers();
});
afterEach(() => vi.useRealTimers());

async function list(filters: Parameters<typeof listPublicPosts>[0] = {}) {
  const result = listPublicPosts(filters);
  await vi.advanceTimersByTimeAsync(600);
  return result;
}

describe('Tin công khai', () => {
  it('chờ đủ 600ms trước khi trả 24 tin công khai', async () => {
    let completed = false;
    const result = listPublicPosts().then((posts) => { completed = true; return posts; });
    await vi.advanceTimersByTimeAsync(599);
    expect(completed).toBe(false);
    await vi.advanceTimersByTimeAsync(1);
    expect(await result).toHaveLength(24);
  });
  it('lọc theo loại tin và tìm kiếm không phân biệt hoa thường', async () => {
    expect(await list({ kind: 'Thất lạc' })).toHaveLength(12);
    expect(await list({ kind: 'Nhặt được' })).toHaveLength(12);
    expect(await list({ q: 'THẺ' })).toHaveLength(5);
    expect(await list({ q: 'điện thoại', kind: 'Thất lạc' })).toHaveLength(3);
    expect(await list({ q: 'xyz' })).toHaveLength(0);
  });
  it('sắp xếp theo ngày mà không đổi thứ tự dữ liệu gốc', async () => {
    const originalIds = db.posts.map((post) => post.id);
    expect((await list({ sort: 'date-desc' }))[0]).toMatchObject({ title: 'Nhặt được thẻ ngân hàng', date: '2026-11-16' });
    expect((await list({ sort: 'date-asc' }))[0]).toMatchObject({ title: 'Mất thẻ sinh viên', date: '2026-11-01' });
    expect(db.posts.map((post) => post.id)).toEqual(originalIds);
  });
  it('chi tiết không trả về tin chờ duyệt, đã ẩn, đã nhận lại hoặc không tồn tại', async () => {
    expect(await getPublicPost(2)).toMatchObject({ id: 2 });
    for (const id of [5, 6, 999]) expect(await getPublicPost(id)).toBeUndefined();
    db.posts.find((post) => post.id === 2)!.resolved = true;
    expect(await getPublicPost(2)).toBeUndefined();
    expect(await list()).toHaveLength(23);
  });
});
