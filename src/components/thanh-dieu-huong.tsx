'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { signOut, useSession } from 'next-auth/react';
import { useState } from 'react';
import BieuTuong from './bieu-tuong';

export default function ThanhDieuHuong() {
  const { data: session, status } = useSession();
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const links = [
    { href: '/', label: 'Trang chủ' },
    { href: '/posts', label: 'Tin đăng' },
    ...(session ? [{ href: '/my-posts', label: 'Tin của tôi' }] : []),
    ...(session?.user.role === 'admin' ? [{ href: '/admin', label: 'Quản trị' }] : []),
  ];

  return <header className="site-header" onKeyDown={(event) => { if (event.key === 'Escape') setMenuOpen(false); }}>
    <div className="header-inner">
      <Link href="/" className="brand" aria-label="PTIT Found - Trang chủ" onClick={() => setMenuOpen(false)}>
        <svg aria-hidden="true" viewBox="0 0 40 40" width="40" height="40" fill="none"><rect width="40" height="40" rx="12" fill="#ac2335" /><path d="M10 10h13l8 8-13 13-8-8V10Z" stroke="#fff" strokeWidth="1.6" /><circle cx="16" cy="16" r="2" stroke="#fff" strokeWidth="1.6" /><path d="m20 25 6-6" stroke="#fff" strokeWidth="1.6" /></svg>
        <span>PTIT <strong>Found</strong><small>Tìm đồ thất lạc</small></span>
      </Link>
      <button type="button" className="menu-toggle" aria-expanded={menuOpen} aria-controls="main-navigation" onClick={() => setMenuOpen(!menuOpen)}>
        <BieuTuong name={menuOpen ? 'close' : 'menu'} /><span>{menuOpen ? 'Đóng menu' : 'Menu'}</span>
      </button>
      <div id="main-navigation" className={`header-navigation${menuOpen ? ' is-open' : ''}`}>
        <nav aria-label="Điều hướng chính">
          {links.map((link) => <Link key={link.href} href={link.href} aria-current={(link.href === '/' ? pathname === '/' : pathname.startsWith(link.href)) ? 'page' : undefined} onClick={() => setMenuOpen(false)}>{link.label}</Link>)}
        </nav>
        <div className="account-navigation">
          {session ? <>
            <span className="account-avatar" aria-hidden="true">{session.user.name?.trim().split(' ').at(-1)?.charAt(0) ?? 'P'}</span>
            <span className="account-name">Xin chào, {session.user.name} ({session.user.role})</span>
            <button type="button" className="text-button" onClick={() => { setMenuOpen(false); void signOut({ redirectTo: '/' }); }}>Đăng xuất</button>
          </> : status === 'loading' ? <span className="muted">Đang tải phiên...</span> : <>
            <span className="community-label">Cộng đồng sinh viên PTIT</span>
            <Link className="button button-secondary" href="/login" onClick={() => setMenuOpen(false)}>Đăng nhập</Link>
          </>}
        </div>
      </div>
    </div>
  </header>;
}
