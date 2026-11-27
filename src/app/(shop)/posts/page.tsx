import Link from 'next/link';
import type { Metadata } from 'next';
import type { SearchParams } from '@/kieu-du-lieu';
import { firstParam } from '@/lib/duong-dan';
import { formatDate, formatTime } from '@/lib/dinh-dang';
import { listPublicPosts } from '@/lib/tin-dang';
import MinhHoaDoVat from '@/components/minh-hoa-do-vat';
import BieuTuong from '@/components/bieu-tuong';

export const metadata: Metadata = { title: 'Tin đăng' };
export const dynamic = 'force-dynamic';

export default async function PostsPage({ searchParams }: { searchParams: Promise<SearchParams> }) {
  const params = await searchParams;
  const q = firstParam(params.q).trim();
  const rawKind = firstParam(params.kind);
  const kind = rawKind === 'Thất lạc' || rawKind === 'Nhặt được' ? rawKind : undefined;
  const rawSort = firstParam(params.sort);
  const sort = rawSort === 'date-desc' || rawSort === 'date-asc' ? rawSort : undefined;
  const posts = await listPublicPosts({ q, kind, sort });
  return <>
    <div className="page-heading posts-heading"><div><h1>Tin đang hiển thị</h1><p className="muted">Tìm đồ thất lạc và những món đồ đã được nhặt trong trường.</p></div><Link href="/my-posts" className="button"><BieuTuong name="plus" size={18} />Đăng tin</Link></div>
    <form action="/posts" method="get" className="filter-form">
      <div className="field search-field"><label htmlFor="query">Tìm kiếm</label><input id="query" name="q" defaultValue={q} placeholder="Tìm theo tiêu đề" /></div>
      <div className="field"><label htmlFor="kind">Loại tin</label><select id="kind" name="kind" defaultValue={kind ?? ''}><option value="">Tất cả</option><option>Thất lạc</option><option>Nhặt được</option></select></div>
      <div className="field"><label htmlFor="sort">Sắp xếp</label><select id="sort" name="sort" defaultValue={sort ?? ''}><option value="">Mặc định</option><option value="date-desc">Mới nhất</option><option value="date-asc">Cũ nhất</option></select></div>
      <button className="button" type="submit">Lọc</button>
    </form>
    <section className="panel table-panel">
      <div className="section-heading"><h2>Có {posts.length} tin đang hiển thị</h2><p className="timestamp">Render lúc: {formatTime()}</p></div>
      {posts.length > 0 ? <div className="table-scroll"><table><caption className="sr-only">Danh sách tin công khai</caption><thead><tr><th scope="col">Tiêu đề</th><th scope="col">Loại tin</th><th scope="col">Địa điểm</th><th scope="col" className="number-cell">Ngày</th></tr></thead><tbody>
        {posts.map((post) => <tr key={post.id}><td><div className="table-post"><div className="table-art"><MinhHoaDoVat category={post.category} /></div><div><Link href={`/posts/${post.id}`}>{post.title}</Link><p className="table-subline">{post.category} · Tin #{post.id}</p></div></div></td><td><span className={`kind-label${post.kind === 'Nhặt được' ? ' is-found' : ''}`}>{post.kind}</span></td><td>{post.place}</td><td className="number-cell">{formatDate(post.date)}</td></tr>)}
      </tbody></table></div> : <p className="empty-state">Không có tin nào phù hợp.</p>}
    </section>
  </>;
}
