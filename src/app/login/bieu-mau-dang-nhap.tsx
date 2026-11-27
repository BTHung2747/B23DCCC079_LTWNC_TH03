'use client';

import { useActionState } from 'react';
import { loginAction } from './hanh-dong';

export default function BieuMauDangNhap({ callbackUrl }: { callbackUrl: string }) {
  const [state, formAction, pending] = useActionState(loginAction, {});
  return <form key={JSON.stringify(state)} action={formAction} noValidate className="stack-form">
    <input type="hidden" name="callbackUrl" value={callbackUrl} />
    <div className="field"><label htmlFor="login-email">Email</label><input id="login-email" name="email" type="email" autoComplete="username" defaultValue={state.email ?? ''} /></div>
    <div className="field"><label htmlFor="login-password">Mật khẩu</label><input id="login-password" name="password" type="password" autoComplete="current-password" /></div>
    {state.message && <p role="alert" className="field-error">{state.message}</p>}
    <button className="button" type="submit" disabled={pending}>{pending ? 'Đang đăng nhập...' : 'Đăng nhập'}</button>
  </form>;
}
