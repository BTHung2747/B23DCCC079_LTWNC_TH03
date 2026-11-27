import { describe, expect, it } from 'vitest';
import { can } from './phan-quyen';

describe('Phân quyền theo vai trò', () => {
  it('khách chỉ được xem tin', () => {
    expect(can(undefined, 'post:view')).toBe(true);
    expect(can(undefined, 'post:create')).toBe(false);
    expect(can(undefined, 'post:resolve')).toBe(false);
    expect(can(undefined, 'post:moderate')).toBe(false);
  });

  it('thành viên được đăng tin và đánh dấu đã nhận lại, không được kiểm duyệt', () => {
    expect(can('member', 'post:view')).toBe(true);
    expect(can('member', 'post:create')).toBe(true);
    expect(can('member', 'post:resolve')).toBe(true);
    expect(can('member', 'post:moderate')).toBe(false);
  });

  it('quản trị viên được kiểm duyệt nhưng không được đăng tin hay đánh dấu đã nhận lại', () => {
    expect(can('admin', 'post:view')).toBe(true);
    expect(can('admin', 'post:moderate')).toBe(true);
    expect(can('admin', 'post:create')).toBe(false);
    expect(can('admin', 'post:resolve')).toBe(false);
  });
});
