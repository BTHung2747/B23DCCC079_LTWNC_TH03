import Link from 'next/link';

export default function NotFound() {
  return <section className="message-page"><h1>Không tìm thấy trang</h1><p className="muted">Đường dẫn bạn truy cập không tồn tại.</p><Link className="button" href="/">Về trang chủ</Link></section>;
}
