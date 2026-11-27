'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { signOut, useSession } from 'next-auth/react';
import { useState } from 'react';
import BieuTuong from './bieu-tuong';

function NhanDien({ onClick }: { onClick: () => void }) {
  return <Link href="/" className="brand" aria-label="PTIT Found - Trang chủ" onClick={onClick}>
    <svg aria-hidden="true" viewBox="0 0 32 32" width="32" height="32" fill="none"><path d="M5 6h14l8 8-13 13-9-9V6Z" stroke="currentColor" strokeWidth="1.7" /><circle cx="11" cy="12" r="2" stroke="currentColor" strokeWidth="1.7" /><path d="m15 20 6-6M18 23l6-6" stroke="currentColor" strokeWidth="1.7" /></svg>
    <span>PTIT <strong>Found</strong></span>
  </Link>;
}

export default function ThanhDieuHuong() {
  const { data: session, status } = useSession();
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const links = [
    { href: '/', label: 'Trang chủ', icon: 'home' as const },
    { href: '/posts', label: 'Tin đăng', icon: 'posts' as const },
    ...(session ? [{ href: '/my-posts', label: 'Tin của tôi', icon: 'mine' as const }] : []),
    ...(session?.user.role === 'admin' ? [{ href: '/admin', label: 'Quản trị', icon: 'admin' as const }] : []),
  ];

  return (
    <>
      <aside id="main-navigation" className={`sidebar${menuOpen ? ' is-open' : ''}`} aria-label="Menu PTIT Found">
        <div className="sidebar-brand"><NhanDien onClick={() => setMenuOpen(false)} /><p>Tìm đồ thất lạc</p></div>
        <div className="sidebar-navigation">
          <p className="navigation-label">Cộng đồng sinh viên</p>
          <nav aria-label="Điều hướng chính">
            {links.map((link) => (
              <Link key={link.href} href={link.href} aria-current={(link.href === '/' ? pathname === '/' : pathname.startsWith(link.href)) ? 'page' : undefined} onClick={() => setMenuOpen(false)}>
                <BieuTuong name={link.icon} />{link.label}
              </Link>
            ))}
          </nav>
        </div>
        <div className="sidebar-note"><p>Một món đồ được tìm lại.</p><p>Một người bớt lo.</p></div>
        <div className="account-navigation">
            {session ? (
              <>
                <span className="account-name">Xin chào, {session.user.name} ({session.user.role})</span>
                <button type="button" className="text-button" onClick={() => { setMenuOpen(false); void signOut({ redirectTo: '/' }); }}>Đăng xuất</button>
              </>
            ) : status === 'loading' ? <span className="muted">Đang tải phiên...</span> : (
              <Link className="button button-secondary" href="/login" onClick={() => setMenuOpen(false)}>Đăng nhập</Link>
            )}
        </div>
      </aside>
      <header className="site-header">
        <div className="mobile-brand"><NhanDien onClick={() => setMenuOpen(false)} /></div>
        <p className="workspace-name">Bảng tin sinh viên <span>PTIT</span></p>
        <form action="/posts" method="get" className="header-search" role="search">
          <label className="sr-only" htmlFor="header-query">Tìm tin đăng</label>
          <input id="header-query" name="q" placeholder="Tìm một món đồ..." />
          <button type="submit" aria-label="Tìm kiếm tin đăng"><BieuTuong name="search" size={18} /></button>
        </form>
        <button type="button" className="menu-toggle" aria-expanded={menuOpen} aria-controls="main-navigation" onClick={() => setMenuOpen(!menuOpen)}>
          <BieuTuong name={menuOpen ? 'close' : 'menu'} /><span>{menuOpen ? 'Đóng menu' : 'Menu'}</span>
        </button>
      </header>
    </>
  );
}
