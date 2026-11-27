import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import ThanhDieuHuong from '@/components/thanh-dieu-huong';
import CungCapPhien from './cung-cap-phien';
import './toan-cuc.css';

export const metadata: Metadata = {
  metadataBase: new URL('http://localhost:3000'),
  title: { default: 'PTIT Found', template: '%s | PTIT Found' },
  description: 'Tìm đồ thất lạc trong trường PTIT',
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="vi">
      <body>
        <CungCapPhien>
          <a className="skip-link" href="#noi-dung">Đến nội dung chính</a>
          <ThanhDieuHuong />
          <main id="noi-dung" className="main-container">{children}</main>
          <footer className="site-footer">
            <span>PTIT Found</span>
            <span>Một món đồ được tìm lại. Một người bớt lo.</span>
          </footer>
        </CungCapPhien>
      </body>
    </html>
  );
}
