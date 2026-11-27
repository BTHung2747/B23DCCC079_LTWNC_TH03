import Link from 'next/link';
import { redirect } from 'next/navigation';
import type { Metadata } from 'next';
import PostForm from '@/components/bieu-mau-dang-tin';
import type { PostStatus, SearchParams } from '@/kieu-du-lieu';
import { auth } from '@/xac-thuc';
import { firstParam } from '@/lib/duong-dan';
import { formatDate } from '@/lib/dinh-dang';
import { can } from '@/lib/phan-quyen';
import { listMine, parseStatus } from '@/lib/tin-cua-toi';
import { createPostAction, resolvePostAction } from './hanh-dong';

export const metadata: Metadata = { title: 'Tin đăng của tôi', robots: { index: false } };
export const dynamic = 'force-dynamic';

const STATUS_LABELS: Record<PostStatus, string> = { pending: 'Chờ duyệt', approved: 'Đang hiển thị', hidden: 'Đã ẩn' };

export default async function MyPostsPage({ searchParams }: { searchParams: Promise<SearchParams> }) {
  const session = await auth();
  if (!session?.user.email) redirect('/login?callbackUrl=%2Fmy-posts');
  const params = await searchParams;
  const status = parseStatus(firstParam(params.status));
  const rawLimit = firstParam(params.limit);
  const parsedLimit = /^\d+$/.test(rawLimit) ? Number(rawLimit) : 8;
  const limit = Number.isSafeInteger(parsedLimit) && parsedLimit > 0 ? parsedLimit : 8;
  const { items, total, nextCursor } = listMine(session.user.email, status, 0, limit);
  const nextUrl = `/my-posts?${new URLSearchParams({ status: status ?? '', limit: String(limit + 8) })}`;
  return <>
    <div className="page-heading"><div><h1>Tin đăng của tôi</h1><p className="muted">Đăng tin mới và theo dõi việc tìm lại đồ của bạn.</p></div></div>
    <div className="member-grid">
      <section className="panel composer-panel"><div className="section-heading"><div><h2>Đăng tin mới</h2><p className="muted">Một vài thông tin để món đồ về đúng người.</p></div></div><PostForm action={createPostAction} /></section>
      <section className="panel table-panel own-posts-panel">
        <div className="section-heading"><h2>Tin của bạn</h2></div>
        <form action="/my-posts" method="get" className="own-filter"><div className="field"><label htmlFor="status">Trạng thái</label><select id="status" name="status" defaultValue={status ?? ''}><option value="">Tất cả</option><option value="pending">Chờ duyệt</option><option value="approved">Đang hiển thị</option><option value="hidden">Đã ẩn</option></select></div><button className="button button-secondary" type="submit">Lọc</button></form>
        <p className="result-count">Hiển thị {items.length} / {total} tin</p>
        {items.length > 0 ? <div className="table-scroll"><table className="own-posts-table"><caption className="sr-only">Tin đăng thuộc tài khoản của bạn</caption><thead><tr><th scope="col">Tiêu đề</th><th scope="col" className="number-cell">Ngày</th><th scope="col">Trạng thái</th></tr></thead><tbody>
          {items.map((post) => <tr key={post.id}>
            <td>{post.status === 'approved' && !post.resolved ? <Link href={`/posts/${post.id}`}>{post.title}</Link> : post.title}
              {post.status === 'approved' && !post.resolved && can(session.user.role, 'post:resolve') && <form action={resolvePostAction.bind(null, post.id)} className="row-action"><button type="submit" className="text-button">Đánh dấu đã nhận lại</button></form>}
            </td>
            <td className="number-cell">{formatDate(post.date)}</td>
            <td><span className={`status-label status-${post.resolved ? 'resolved' : post.status}`}>{post.resolved ? 'Đã nhận lại' : STATUS_LABELS[post.status]}</span></td>
          </tr>)}
        </tbody></table></div> : <p className="empty-state">Chưa có tin nào phù hợp.</p>}
        <div className="list-footer">{nextCursor !== null ? <Link href={nextUrl} className="button button-secondary">Xem thêm</Link> : <p className="muted">Đã hiển thị hết tin</p>}</div>
      </section>
    </div>
  </>;
}
