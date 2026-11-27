'use server';

import { AuthError } from 'next-auth';
import { signIn } from '@/xac-thuc';
import { safeCallbackUrl } from '@/lib/duong-dan';

export interface LoginState {
  message?: string;
  email?: string;
}

export async function loginAction(prevState: LoginState, formData: FormData): Promise<LoginState> {
  void prevState;
  const emailValue = formData.get('email');
  const passwordValue = formData.get('password');
  const email = typeof emailValue === 'string' ? emailValue.trim() : '';
  const password = typeof passwordValue === 'string' ? passwordValue : '';
  try {
    await signIn('credentials', {
      email, password, redirectTo: safeCallbackUrl(formData.get('callbackUrl')),
    });
    return {};
  } catch (error) {
    if (error instanceof AuthError) return { email, message: 'Email hoặc mật khẩu không đúng' };
    throw error;
  }
}
