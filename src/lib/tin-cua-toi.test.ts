import { beforeEach, describe, expect, it } from 'vitest';
import { generatePosts } from '@/data/tin-dang';
import type { PostInput } from '@/kieu-du-lieu';
import { db } from './kho-du-lieu';
import { listMine, parseStatus, resolvePost, submitPost } from './tin-cua-toi';

beforeEach(() => {
  db.posts.splice(0, db.posts.length, ...generatePosts(36));
  db.nextPostId = 37;
});

describe('Danh sách tin của chính người đăng', () => {
  it('sv01 có 27 tin và trang đầu có 8 tin, con trỏ tiếp theo là 8', () => {
    const result = listMine('sv01@ptit.edu.vn');
    expect(result.total).toBe(27);
    expect(result.items).toHaveLength(8);
    expect(result.nextCursor).toBe(8);
    expect(result.items.every((post) => post.authorEmail === 'sv01@ptit.edu.vn')).toBe(true);
  });
  it('trang cuối có 3 tin và không còn con trỏ tiếp theo', () => {
    const result = listMine('sv01@ptit.edu.vn', '', 24);
    expect(result.items).toHaveLength(3);
    expect(result.nextCursor).toBeNull();
  });
  it('lọc chờ duyệt của sv01 còn 3 tin', () => {
    const result = listMine('sv01@ptit.edu.vn', 'pending');
    expect(result.total).toBe(3);
    expect(result.items.every((post) => post.status === 'pending')).toBe(true);
  });
  it('sv02 có 9 tin và không nhìn thấy tin của sv01', () => {
    const result = listMine('sv02@ptit.edu.vn', '', 0, 16);
    expect(result.items).toHaveLength(9);
    expect(result.items.every((post) => post.authorEmail === 'sv02@ptit.edu.vn')).toBe(true);
  });
  it('chỉ nhận ba trạng thái hợp lệ, giá trị rác được bỏ qua', () => {
    for (const status of ['pending', 'approved', 'hidden']) expect(parseStatus(status)).toBe(status);
    expect(parseStatus('resolved')).toBeUndefined();
    expect(listMine('sv01@ptit.edu.vn', 'không-hợp-lệ').total).toBe(27);
  });
});

describe('Đăng tin và đánh dấu đã nhận lại', () => {
  it('tạo tin chờ duyệt ở đầu mảng, tăng id và ghép liên hệ vào mô tả', () => {
    const input: PostInput = {
      title: '  Mất tai nghe không dây  ', kind: 'Thất lạc', category: 'Khác', place: 'Thư viện',
      date: '2020-01-01', description: 'Tai nghe màu đen để quên trong thư viện.', contactType: 'Zalo', contact: '0912345678',
    };
    const originalArray = db.posts;
    const post = submitPost('sv01@ptit.edu.vn', input);
    expect(post).toMatchObject({ id: 37, status: 'pending', resolved: false, title: 'Mất tai nghe không dây' });
    expect(post.description).toBe(`${input.description}\nLiên hệ: Zalo 0912345678`);
    expect(db.posts).toBe(originalArray);
    expect(db.posts[0]).toBe(post);
    expect(db.nextPostId).toBe(38);
    expect(listMine('sv01@ptit.edu.vn').total).toBe(28);
  });
  it('không tìm thấy id trả về not-found', () => expect(resolvePost('sv01@ptit.edu.vn', 999)).toBe('not-found'));
  it('không cho phép sửa tin của người khác', () => {
    expect(resolvePost('sv02@ptit.edu.vn', 2)).toBe('forbidden');
    expect(db.posts.find((post) => post.id === 2)?.resolved).toBe(false);
  });
  it('không cho đánh dấu tin chưa được duyệt hoặc đã ẩn', () => {
    expect(resolvePost('sv02@ptit.edu.vn', 5)).toBe('not-approved');
    expect(resolvePost('sv01@ptit.edu.vn', 6)).toBe('not-approved');
  });
  it('chủ tin đã duyệt đánh dấu thành công', () => {
    expect(resolvePost('sv01@ptit.edu.vn', 2)).toBe('ok');
    expect(db.posts.find((post) => post.id === 2)?.resolved).toBe(true);
  });
});
