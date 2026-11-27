'use client';

import { useActionState } from 'react';
import type { ReactNode } from 'react';
import { CATEGORIES, KINDS, PLACES } from '@/data/tin-dang';
import type { PostFormAction, PostFormState } from '@/kieu-du-lieu';

const INITIAL_STATE: PostFormState = { errors: {}, values: {} };

function Field({ name, label, error, children, wide = false }: {
  name: string; label: string; error?: string; children: ReactNode; wide?: boolean;
}) {
  return <div className={`field${wide ? ' field-wide' : ''}`}>
    <label htmlFor={`post-${name}`}>{label}</label>
    {children}
    {error && <p role="alert" id={`error-${name}`} className="field-error">{error}</p>}
  </div>;
}

export default function PostForm({ action }: { action: PostFormAction }) {
  const [state, formAction, pending] = useActionState(action, INITIAL_STATE);
  const attributes = (name: keyof PostFormState['values']) => ({
    id: `post-${name}`,
    name,
    defaultValue: state.values[name] ?? (name === 'contactType' ? 'Zalo' : ''),
    'aria-invalid': Boolean(state.errors[name]),
    'aria-describedby': state.errors[name] ? `error-${name}` : undefined,
  });

  return <form key={JSON.stringify(state)} action={formAction} noValidate className="post-form">
    <Field name="title" label="Tiêu đề" error={state.errors.title} wide>
      <input {...attributes('title')} placeholder="Ví dụ: Mất thẻ sinh viên tại thư viện" />
    </Field>
    <Field name="kind" label="Loại tin" error={state.errors.kind}>
      <select {...attributes('kind')}><option value="">-- Chọn --</option>{KINDS.map((item) => <option key={item}>{item}</option>)}</select>
    </Field>
    <Field name="category" label="Danh mục" error={state.errors.category}>
      <select {...attributes('category')}><option value="">-- Chọn --</option>{CATEGORIES.map((item) => <option key={item}>{item}</option>)}</select>
    </Field>
    <Field name="place" label="Địa điểm" error={state.errors.place}>
      <select {...attributes('place')}><option value="">-- Chọn --</option>{PLACES.map((item) => <option key={item}>{item}</option>)}</select>
    </Field>
    <Field name="date" label="Ngày" error={state.errors.date}>
      <input {...attributes('date')} type="date" />
    </Field>
    <Field name="description" label="Mô tả" error={state.errors.description} wide>
      <textarea {...attributes('description')} rows={4} placeholder="Đặc điểm món đồ, thời gian và nơi thất lạc hoặc nhặt được..." />
    </Field>
    <Field name="contactType" label="Loại liên hệ" error={state.errors.contactType}>
      <select {...attributes('contactType')}><option>Zalo</option><option>SĐT</option><option>Email</option></select>
    </Field>
    <Field name="contact" label="Thông tin liên hệ" error={state.errors.contact}>
      <input {...attributes('contact')} placeholder="Số điện thoại hoặc email" />
    </Field>
    <div className="form-footer field-wide">
      <button className="button" type="submit" disabled={pending}>{pending ? 'Đang gửi...' : 'Đăng tin'}</button>
      <span className="muted">Tin mới sẽ được kiểm duyệt trước khi công khai.</span>
    </div>
    {state.message && <p className={`form-message field-wide${state.ok ? ' is-success' : ''}`} role={state.ok ? 'status' : 'alert'}>{state.message}</p>}
  </form>;
}
