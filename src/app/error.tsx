'use client';

export default function ErrorPage({ reset }: { reset: () => void }) {
  return <section className="message-page"><h1>Không thể hoàn tất yêu cầu</h1><p className="muted">Vui lòng thử lại để tải dữ liệu mới nhất.</p><button type="button" className="button" onClick={reset}>Thử lại</button></section>;
}
