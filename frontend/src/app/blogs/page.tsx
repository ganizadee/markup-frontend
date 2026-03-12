import Navbar from '@/components/Navbar';
import Link from 'next/link';

const API = process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:8000/api/v1';

export default async function BlogsPage() {
  let blogs: any[] = [];
  try {
    const res = await fetch(`${API}/blogs`, { next: { revalidate: 60 } });
    blogs = await res.json();
  } catch {}

  return (
    <>
      <Navbar />
      <main style={{ padding: '140px 60px 80px', position: 'relative', zIndex: 1 }}>
        <h1 style={{ fontFamily: 'Poppins, sans-serif', fontSize: 56, fontWeight: 800, letterSpacing: -2, marginBottom: 60 }}>Bloqlar</h1>
        {blogs.length === 0 ? (
          <p style={{ color: '#7a7a9a' }}>Hələ bloq yoxdur.</p>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 20 }}>
            {blogs.map((b: any) => (
              <Link key={b.id} href={`/blogs/${b.slug}`} style={{ textDecoration: 'none', color: 'inherit' }}>
                <div style={{ borderRadius: 16, background: '#111118', border: '1px solid rgba(255,255,255,0.07)', overflow: 'hidden' }}>
                  <div style={{ height: 180, background: 'linear-gradient(135deg,#1a1a2e,#16213e)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 48 }}>📝</div>
                  <div style={{ padding: 24 }}>
                    <span style={{ fontSize: 11, fontWeight: 600, color: '#6c63ff', letterSpacing: 1, textTransform: 'uppercase' }}>{b.category}</span>
                    <h4 style={{ fontFamily: 'Poppins, sans-serif', fontSize: 16, fontWeight: 700, marginTop: 8, lineHeight: 1.4 }}>{b.title}</h4>
                    {b.excerpt && <p style={{ fontSize: 13, color: '#7a7a9a', marginTop: 8 }}>{b.excerpt}</p>}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </main>
    </>
  );
}
