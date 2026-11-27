import Link from 'next/link';
import { listPublicPosts } from '@/lib/tin-dang';
import { formatDate } from '@/lib/dinh-dang';
import BieuTuong from '@/components/bieu-tuong';
import MinhHoaDoVat from '@/components/minh-hoa-do-vat';

const QUICK_SEARCHES = [
  { label: 'Thẻ sinh viên', query: 'thẻ sinh viên' },
  { label: 'Ví', query: 'ví' },
  { label: 'Điện thoại', query: 'điện thoại' },
  { label: 'Chìa khóa', query: 'chìa khóa' },
];

export default async function HomePage() {
  const posts = await listPublicPosts();
  const lost = posts.filter((post) => post.kind === 'Thất lạc').length;
  const found = posts.filter((post) => post.kind === 'Nhặt được').length;

  return <>
    <section className="home-intro">
      <div className="intro-copy">
        <h1>PTIT Found – Tìm đồ thất lạc</h1>
        <p className="intro-description">Mất đồ? Có thể ai đó đang giữ giúp bạn.<br />Tìm lại món đồ của mình cùng cộng đồng PTIT.</p>
        <form action="/posts" method="get" className="home-search">
          <label htmlFor="home-query">Tìm kiếm</label>
          <div className="home-search-control"><BieuTuong name="search" /><input id="home-query" name="q" placeholder="Thẻ, ví, điện thoại..." /><button className="button" type="submit">Tìm tin đăng</button></div>
        </form>
        <div className="quick-searches"><span>Thử tìm:</span>{QUICK_SEARCHES.map((item) => <Link key={item.query} href={`/posts?${new URLSearchParams({ q: item.query })}`}>{item.label}</Link>)}</div>
      </div>
      <div className="intro-art"><MinhHoaDoVat scene /></div>
    </section>

    <section className="overview" aria-label="Tin đang hiển thị">
      <Link className="overview-total" href="/posts"><span className="overview-number">{posts.length}</span>{' '}<span>tin đang hiển thị<small>Tất cả tin công khai</small></span></Link>
      <Link href="/posts?kind=Th%E1%BA%A5t+l%E1%BA%A1c"><span className="overview-number">{lost}</span><span>Thất lạc<small>Những món đồ đang được tìm</small></span></Link>
      <Link href="/posts?kind=Nh%E1%BA%B7t+%C4%91%C6%B0%E1%BB%A3c"><span className="overview-number">{found}</span><span>Nhặt được<small>Có thể là món đồ của bạn</small></span></Link>
    </section>

    <section className="recent-section">
      <div className="section-heading"><div><h2>Tin đang hiển thị</h2><p className="muted">Một món đồ nhỏ, một sự giúp đỡ lớn.</p></div><Link href="/posts" className="button button-secondary">Xem tất cả tin</Link></div>
      <div className="post-card-grid">
        {posts.slice(0, 6).map((post) => <article className="post-card" key={post.id}>
          <Link href={`/posts/${post.id}`} aria-label={post.title} className="post-card-link">
            <div className={`post-card-art art-${post.category === 'Thẻ sinh viên' ? 'card' : post.category === 'Ví – giấy tờ' ? 'wallet' : post.category === 'Điện thoại' ? 'phone' : 'other'}`}><MinhHoaDoVat category={post.category} /><span className={`kind-label${post.kind === 'Nhặt được' ? ' is-found' : ''}`}>{post.kind}</span></div>
            <div className="post-card-body"><p className="post-category">{post.category}</p><h3>{post.title}</h3><div className="post-card-meta"><span><BieuTuong name="pin" size={15} />{post.place}</span><time dateTime={post.date}>{formatDate(post.date)}</time></div></div>
          </Link>
        </article>)}
      </div>
      {posts.length === 0 && <p className="empty-state">Chưa có tin đang hiển thị.</p>}
    </section>

    <section className="community-callout"><div><h2>Bạn nhặt được đồ của ai đó?</h2><p>Đăng một tin để người đang tìm có cơ hội nhận lại. Tin mới sẽ được kiểm duyệt trước khi công khai.</p></div><Link className="button" href="/my-posts"><BieuTuong name="plus" size={18} />Đăng tin nhặt được</Link></section>
    <ol className="community-steps"><li><BieuTuong name="posts" /><div><h3>Chia sẻ thông tin</h3><p>Mô tả món đồ, địa điểm và cách liên hệ.</p></div></li><li><BieuTuong name="admin" /><div><h3>Kiểm duyệt tin đăng</h3><p>Tin được duyệt mới xuất hiện công khai.</p></div></li><li><BieuTuong name="check" /><div><h3>Nhận lại món đồ</h3><p>Đánh dấu đã nhận lại khi tìm được đồ.</p></div></li></ol>
  </>;
}
