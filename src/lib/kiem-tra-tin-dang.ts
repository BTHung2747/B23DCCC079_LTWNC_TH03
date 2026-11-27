import { CATEGORIES, KINDS, PLACES } from '@/data/tin-dang';
import type { PostErrors, PostInput } from '@/kieu-du-lieu';

export type { PostErrors, PostFormState, PostInput } from '@/kieu-du-lieu';

const FIELDS: (keyof PostInput)[] = [
  'title', 'kind', 'category', 'place', 'date', 'description', 'contactType', 'contact',
];

export function toPostInput(raw: FormData | Record<string, unknown>): PostInput {
  const input = {} as PostInput;
  for (const field of FIELDS) {
    const value = raw instanceof FormData ? raw.get(field) : raw[field];
    input[field] = typeof value === 'string' ? value : field === 'contactType' ? 'Zalo' : '';
  }
  return input;
}

export function today(): string {
  const parts = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Ho_Chi_Minh', year: 'numeric', month: '2-digit', day: '2-digit',
  }).formatToParts(new Date());
  const part = (name: Intl.DateTimeFormatPartTypes) =>
    parts.find((value) => value.type === name)?.value ?? '';
  return `${part('year')}-${part('month')}-${part('day')}`;
}

function isValidDate(value: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const date = new Date(`${value}T00:00:00Z`);
  return !Number.isNaN(date.getTime()) && date.toISOString().slice(0, 10) === value;
}

export function validatePost(input: PostInput): PostErrors {
  const errors: PostErrors = {};
  const title = input.title.trim();
  if (title.length < 5) errors.title = 'Tiêu đề tối thiểu 5 ký tự';
  else if (title.length > 80) errors.title = 'Tiêu đề tối đa 80 ký tự';

  if (!KINDS.some((kind) => kind === input.kind)) errors.kind = 'Hãy chọn loại tin';
  if (!CATEGORIES.some((category) => category === input.category)) errors.category = 'Hãy chọn danh mục';
  if (!PLACES.some((place) => place === input.place)) errors.place = 'Hãy chọn địa điểm';

  if (!isValidDate(input.date)) errors.date = 'Hãy chọn ngày';
  else if (input.date > today()) errors.date = 'Ngày không được ở tương lai';

  if (input.description.trim().length < 20) errors.description = 'Mô tả tối thiểu 20 ký tự';

  const contact = input.contact.trim();
  switch (input.contactType) {
    case 'Zalo':
      if (!/^0\d{9}$/.test(contact)) errors.contact = 'Số Zalo gồm 10 chữ số, bắt đầu bằng 0';
      break;
    case 'SĐT':
      if (!/^0\d{9}$/.test(contact)) errors.contact = 'Số điện thoại gồm 10 chữ số, bắt đầu bằng 0';
      break;
    case 'Email':
      if (!/^[^\s@]+@[^\s@.]+(?:\.[^\s@.]+)+$/.test(contact)) errors.contact = 'Email không hợp lệ';
      break;
    default:
      errors.contact = 'Hãy chọn loại liên hệ';
  }
  return errors;
}
