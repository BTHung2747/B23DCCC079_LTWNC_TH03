import { redirect } from 'next/navigation';
import type { Metadata } from 'next';
import type { SearchParams } from '@/kieu-du-lieu';
import { auth } from '@/xac-thuc';
import { firstParam, safeCallbackUrl } from '@/lib/duong-dan';
import BieuMauDangNhap from './bieu-mau-dang-nhap';

export const metadata: Metadata = { title: 'Đăng nhập', robots: { index: false } };

export default async function LoginPage({ searchParams }: { searchParams: Promise<SearchParams> }) {
  if (await auth()) redirect('/');
  const params = await searchParams;
  return <div className="login-layout"><section className="login-intro"><h2>Mỗi món đồ đều có người đang tìm.</h2><p>Kết nối với cộng đồng PTIT để tìm lại đồ thất lạc và giúp những món đồ nhặt được về đúng người.</p><div className="login-process"><p>Đăng tin với thông tin rõ ràng.</p><p>Chờ quản trị viên kiểm duyệt.</p><p>Kết nối và nhận lại món đồ.</p></div></section><section className="login-panel panel"><h1>Đăng nhập</h1><p className="muted">Đăng tin thất lạc, tin nhặt được và quản lý tin của bạn.</p><BieuMauDangNhap callbackUrl={safeCallbackUrl(firstParam(params.callbackUrl))} /></section></div>;
}
