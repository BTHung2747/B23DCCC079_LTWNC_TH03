import { describe, expect, it } from 'vitest';
import { formatDate, formatTime } from './dinh-dang';

describe('Định dạng ngày và giờ', () => {
  it('đổi ngày ISO thành ngày tháng năm', () => expect(formatDate('2026-11-05')).toBe('05/11/2026'));
  it('hiển thị giờ theo múi giờ Việt Nam', () => expect(formatTime(new Date('2026-11-27T00:05:09Z'))).toBe('07:05:09'));
});
