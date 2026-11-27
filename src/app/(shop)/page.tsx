import Link from 'next/link';
import { listPublicPosts } from '@/lib/tin-dang';
import { formatDate } from '@/lib/dinh-dang';
import BieuTuong from '@/components/bieu-tuong';

export default async function HomePage() {
  const posts = await listPublicPosts();
  const lost = posts.filter((post) => post.kind === 'Thất lạc').length;
  const found = posts.filter((post) => post.kind === 'Nhặt được').length;
  return (
    <>
      <section className="page-heading home-heading">
        <div><h1>PTIT Found – Tìm đồ thất lạc</h1><p className="muted">Tìm lại đồ đã mất, giúp đồ nhặt được về đúng người.</p></div>
        <Link className="button" href="/my-posts"><BieuTuong name="plus" size={18} />Đăng tin</Link>
      </section>
      <section className="overview" aria-label="Tin đang hiển thị">
        <Link className="overview-total" href="/posts"><span className="overview-number">{posts.length}</span>{' '}<span>tin đang hiển thị</span></Link>
        <Link href="/posts?kind=Th%E1%BA%A5t+l%E1%BA%A1c"><span className="overview-number">{lost}</span><span>Thất lạc</span></Link>
        <Link href="/posts?kind=Nh%E1%BA%B7t+%C4%91%C6%B0%E1%BB%A3c"><span className="overview-number">{found}</span><span>Nhặt được</span></Link>
      </section>
      <div className="home-grid">
        <section className="panel">
          <div className="section-heading"><h2>Tin đang hiển thị</h2><Link href="/posts">Xem tất cả tin</Link></div>
          <ul className="post-preview-list">
            {posts.slice(0, 5).map((post) => <li key={post.id}>
              <div><Link href={`/posts/${post.id}`}>{post.title}</Link><span className="muted">{post.category} · {post.place} · {formatDate(post.date)}</span></div>
              <span className={`kind-label${post.kind === 'Nhặt được' ? ' is-found' : ''}`}>{post.kind}</span>
            </li>)}
          </ul>
          {posts.length === 0 && <p className="empty-state">Chưa có tin đang hiển thị.</p>}
        </section>
        <aside className="home-aside">
          <section className="panel search-panel">
            <h2>Bạn đang tìm gì?</h2>
            <form action="/posts" method="get" className="stack-form">
              <div className="field"><label htmlFor="home-query">Tìm kiếm</label><input id="home-query" name="q" placeholder="Thẻ sinh viên, ví, điện thoại..." /></div>
              <button className="button button-secondary" type="submit"><BieuTuong name="search" size={18} />Tìm tin đăng</button>
            </form>
          </section>
          <section className="quiet-panel"><h2>Nhặt được đồ của ai đó?</h2><p>Một tin đăng của bạn có thể giúp người khác tìm lại món đồ đang mất.</p><p>Tin mới cần được kiểm duyệt trước khi xuất hiện trên bảng tin.</p><Link href="/my-posts">Đăng tin nhặt được</Link></section>
        </aside>
      </div>
    </>
  );
}
