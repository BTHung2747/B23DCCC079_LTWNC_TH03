import { redirect } from 'next/navigation';
import type { Metadata } from 'next';
import { auth } from '@/xac-thuc';
import { can } from '@/lib/phan-quyen';
import { getModerationQueue } from '@/lib/kiem-duyet';
import { formatDate } from '@/lib/dinh-dang';
import { moderatePost } from './hanh-dong';

export const metadata: Metadata = { title: 'Kiểm duyệt tin đăng', robots: { index: false } };
export const dynamic = 'force-dynamic';

export default async function AdminPage() {
  const session = await auth();
  if (!session || !can(session.user.role, 'post:moderate')) redirect('/forbidden');
  const { counts, pending } = getModerationQueue();
  return <>
    <div className="page-heading"><div><h1>Kiểm duyệt tin đăng</h1><p className="muted">Xem xét tin mới trước khi hiển thị công khai.</p></div></div>
    <p className="moderation-summary">Chờ duyệt: {counts.pending} | Đang hiển thị: {counts.approved} | Đã ẩn: {counts.hidden}</p>
    <section className="panel table-panel"><div className="section-heading"><h2>Tin chờ duyệt</h2></div>
      {pending.length > 0 ? <div className="table-scroll"><table><caption className="sr-only">Các tin cần kiểm duyệt</caption><thead><tr><th scope="col">Tiêu đề</th><th scope="col" className="number-cell">Ngày</th><th scope="col">Người đăng</th><th scope="col">Thao tác</th></tr></thead><tbody>
        {pending.map((post) => <tr key={post.id}><td><span className="table-title">{post.title}</span><p className="table-subline">{post.kind} · {post.place}</p><p className="moderation-description">{post.description}</p></td><td className="number-cell">{formatDate(post.date)}</td><td>{post.authorEmail}</td><td><div className="row-actions"><form action={moderatePost.bind(null, post.id, 'approved')}><button type="submit" className="button button-secondary">Duyệt</button></form><form action={moderatePost.bind(null, post.id, 'hidden')}><button type="submit" className="text-button">Ẩn</button></form></div></td></tr>)}
      </tbody></table></div> : <p className="empty-state">Không còn tin chờ duyệt.</p>}
    </section>
  </>;
}
