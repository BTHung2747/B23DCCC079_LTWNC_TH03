import Link from 'next/link';

export default function PostNotFound() {
  return <section className="message-page"><h1>Không tìm thấy tin đăng</h1><p className="muted">Tin không tồn tại hoặc hiện không được công khai.</p><Link href="/posts" className="button">Xem tin đang hiển thị</Link></section>;
}
