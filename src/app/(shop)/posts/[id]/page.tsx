import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { formatDate, formatTime } from '@/lib/dinh-dang';
import { getPublicPost, listPublicPosts } from '@/lib/tin-dang';
import MinhHoaDoVat from '@/components/minh-hoa-do-vat';

export const revalidate = 30;
type Props = { params: Promise<{ id: string }> };

async function readPost(params: Props['params']) {
  const { id } = await params;
  if (!/^[1-9]\d*$/.test(id)) notFound();
  const post = await getPublicPost(Number(id));
  if (!post) notFound();
  return post;
}

export async function generateStaticParams() {
  return (await listPublicPosts()).slice(0, 10).map((post) => ({ id: String(post.id) }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = await readPost(params);
  const title = `${post.title} – ${post.place}`;
  return { title, description: post.description, openGraph: { title, description: post.description } };
}

export default async function PostDetailPage({ params }: Props) {
  const post = await readPost(params);
  const breadcrumb = {
    '@context': 'https://schema.org', '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Trang chủ', item: 'http://localhost:3000' },
      { '@type': 'ListItem', position: 2, name: 'Tin đăng', item: 'http://localhost:3000/posts' },
      { '@type': 'ListItem', position: 3, name: post.title, item: `http://localhost:3000/posts/${post.id}` },
    ],
  };
  return <>
    <nav aria-label="Đường dẫn" className="breadcrumbs"><Link href="/">Trang chủ</Link><span>/</span><Link href="/posts">Tin đăng</Link><span>/</span><span>Chi tiết tin</span></nav>
    <article className="post-detail panel">
      <div className="detail-intro"><div className="detail-art"><MinhHoaDoVat category={post.category} /></div><div className="detail-title"><div className="detail-meta"><span className={`kind-label${post.kind === 'Nhặt được' ? ' is-found' : ''}`}>{post.kind}</span><span className="post-reference">Tin #{post.id}</span></div><h1>{post.title}</h1><p className="timestamp">Cập nhật lúc: {formatTime()}</p></div></div>
      <dl className="post-facts">
        <div><dt>Loại tin:</dt><dd>{post.kind}</dd></div>
        <div><dt>Danh mục:</dt><dd>{post.category}</dd></div>
        <div><dt>Địa điểm:</dt><dd>{post.place}</dd></div>
        <div><dt>Ngày:</dt><dd>{formatDate(post.date)}</dd></div>
        <div><dt>Người đăng:</dt><dd>{post.authorEmail}</dd></div>
      </dl>
      <section className="post-description"><h2>Mô tả</h2><p>{post.description}</p></section>
      <Link href="/posts" className="button button-secondary">Về danh sách tin</Link>
    </article>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb).replace(/</g, '\\u003c') }} />
  </>;
}
