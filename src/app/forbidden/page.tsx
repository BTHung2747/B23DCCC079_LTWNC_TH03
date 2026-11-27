import Link from 'next/link';
import type { Metadata } from 'next';

export const metadata: Metadata = { title: 'Không có quyền truy cập', robots: { index: false } };

export default function ForbiddenPage() {
  return <section className="message-page"><h1>Bạn không có quyền truy cập trang này</h1><p className="muted">Tài khoản hiện tại không được phép thực hiện thao tác này.</p><Link href="/" className="button">Về trang chủ</Link></section>;
}
