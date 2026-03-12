import Navbar from '@/components/Navbar';
import { notFound } from 'next/navigation';

const API = process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:8000/api/v1';

export default async function BlogDetailPage({ params }: { params: { slug: string } }) {
  let blog: any = null;
  try {
    const res = await fetch(`${API}/blogs/${params.slug}`, { next: { revalidate: 60 } });
    if (!res.ok) notFound();
    blog = await res.json();
  } catch { notFound(); }

  return (
    <>
      <Navbar />
      <main style={{ padding: '140px 60px 80px', maxWidth: 800, margin: '0 auto', position: 'relative', zIndex: 1 }}>
        <span style={{ fontSize: 11, fontWeight: 600, color: '#6c63ff', letterSpacing: 1, textTransform: 'uppercase' }}>{blog.category}</span>
        <h1 style={{ fontFamily: 'Poppins, sans-serif', fontSize: 42, fontWeight: 800, lineHeight: 1.2, letterSpacing: -1.5, margin: '16px 0 24px' }}>{blog.title}</h1>
        {blog.published_at && (
          <p style={{ fontSize: 13, color: '#7a7a9a', marginBottom: 40 }}>
            {new Date(blog.published_at).toLocaleDateString('az-AZ')}
          </p>
        )}
        <div style={{ fontSize: 16, lineHeight: 1.8, color: '#c0c0d0' }} dangerouslySetInnerHTML={{ __html: blog.content }} />
      </main>
    </>
  );
}
