import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { today, toPostInput, validatePost } from './kiem-tra-tin-dang';
import type { PostInput } from '@/kieu-du-lieu';

const valid: PostInput = {
  title: 'Mất tai nghe không dây', kind: 'Thất lạc', category: 'Khác', place: 'Thư viện',
  date: '2020-01-01', description: 'Tai nghe màu đen để quên trong thư viện.', contactType: 'Zalo', contact: '0912345678',
};

beforeEach(() => { vi.useFakeTimers(); vi.setSystemTime(new Date('2026-11-27T18:00:00Z')); });
afterEach(() => vi.useRealTimers());

describe('Chuyển đổi dữ liệu biểu mẫu', () => {
  it('điền chuỗi rỗng cho trường thiếu và mặc định liên hệ Zalo', () => {
    expect(toPostInput({})).toEqual({ title: '', kind: '', category: '', place: '', date: '', description: '', contactType: 'Zalo', contact: '' });
  });

  it('đọc FormData và không chuyển tệp đính kèm thành chuỗi', () => {
    const form = new FormData();
    form.set('title', valid.title);
    form.set('contactType', 'Email');
    form.set('description', new File(['text'], 'ghi-chu.txt'));
    expect(toPostInput(form)).toMatchObject({ title: valid.title, contactType: 'Email', description: '' });
  });

  it('lấy ngày hôm nay theo múi giờ Việt Nam', () => {
    expect(today()).toBe('2026-11-28');
  });
});

describe('Kiểm tra tin đăng', () => {
  it('tin hợp lệ trả về object rỗng', () => expect(validatePost(valid)).toEqual({}));

  it('form trống báo đủ lỗi theo từng trường', () => {
    expect(validatePost(toPostInput({}))).toEqual({
      title: 'Tiêu đề tối thiểu 5 ký tự', kind: 'Hãy chọn loại tin', category: 'Hãy chọn danh mục',
      place: 'Hãy chọn địa điểm', date: 'Hãy chọn ngày', description: 'Mô tả tối thiểu 20 ký tự',
      contact: 'Số Zalo gồm 10 chữ số, bắt đầu bằng 0',
    });
  });

  it('không cho phép ngày ở tương lai', () => expect(validatePost({ ...valid, date: '2026-11-29' }).date).toBe('Ngày không được ở tương lai'));
  it('cho phép ngày hôm nay', () => expect(validatePost({ ...valid, date: today() }).date).toBeUndefined());

  it.each(['2026-02-30', '2025-02-29', '27/11/2026', '2026-1-01'])('từ chối ngày không tồn tại hoặc sai định dạng: %s', (date) => {
    expect(validatePost({ ...valid, date }).date).toBe('Hãy chọn ngày');
  });

  it('chấp nhận ngày nhuận có thật', () => expect(validatePost({ ...valid, date: '2024-02-29' }).date).toBeUndefined());
  it('kiểm tra tối thiểu 5 ký tự sau khi bỏ khoảng trắng', () => expect(validatePost({ ...valid, title: '  abcd  ' }).title).toBe('Tiêu đề tối thiểu 5 ký tự'));
  it('từ chối tiêu đề trên 80 ký tự', () => expect(validatePost({ ...valid, title: 'a'.repeat(81) }).title).toBe('Tiêu đề tối đa 80 ký tự'));
  it('chấp nhận tiêu đề ở hai giới hạn 5 và 80 ký tự', () => {
    expect(validatePost({ ...valid, title: 'a'.repeat(5) }).title).toBeUndefined();
    expect(validatePost({ ...valid, title: 'a'.repeat(80) }).title).toBeUndefined();
  });
  it('từ chối loại tin không tồn tại', () => expect(validatePost({ ...valid, kind: 'Mua bán' }).kind).toBe('Hãy chọn loại tin'));
  it('từ chối danh mục và địa điểm không tồn tại', () => expect(validatePost({ ...valid, category: 'Laptop', place: 'Tòa Z' })).toMatchObject({ category: 'Hãy chọn danh mục', place: 'Hãy chọn địa điểm' }));
  it('bỏ khoảng trắng khi đo độ dài mô tả', () => expect(validatePost({ ...valid, description: '   ngắn   ' }).description).toBe('Mô tả tối thiểu 20 ký tự'));
  it('liên hệ Email sai định dạng trả lỗi dưới trường liên hệ', () => expect(validatePost({ ...valid, contactType: 'Email', contact: 'abc' }).contact).toBe('Email không hợp lệ'));
  it('liên hệ Email hợp lệ được chấp nhận', () => expect(validatePost({ ...valid, contactType: 'Email', contact: 'an@ptit.edu.vn' })).toEqual({}));
  it('liên hệ số điện thoại thiếu số bị từ chối', () => expect(validatePost({ ...valid, contactType: 'SĐT', contact: '09123' }).contact).toBe('Số điện thoại gồm 10 chữ số, bắt đầu bằng 0'));
  it('liên hệ số điện thoại đủ 10 chữ số bắt đầu bằng 0 hợp lệ', () => expect(validatePost({ ...valid, contactType: 'SĐT' })).toEqual({}));
  it('số Zalo không bắt đầu bằng 0 bị từ chối', () => expect(validatePost({ ...valid, contact: '1912345678' }).contact).toBe('Số Zalo gồm 10 chữ số, bắt đầu bằng 0'));
  it('loại liên hệ lạ bị từ chối', () => expect(validatePost({ ...valid, contactType: 'Telegram' }).contact).toBe('Hãy chọn loại liên hệ'));
});
