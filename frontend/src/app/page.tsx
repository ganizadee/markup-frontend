import Navbar from '@/components/Navbar';
import ContactForm from '@/components/ContactForm';
import Link from 'next/link';

const API = process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:8000/api/v1';

async function fetchData(endpoint: string) {
  try {
    const res = await fetch(`${API}${endpoint}`, { next: { revalidate: 60 } });
    if (!res.ok) return [];
    const data = await res.json();
    return data;
  } catch {
    return [];
  }
}

export default async function Home() {
  const [services, projects, blogs, stats] = await Promise.all([
    fetchData('/services'),
    fetchData('/projects'),
    fetchData('/blogs'),
    fetchData('/stats'),
  ]);

  const statMap: Record<string, any> = {};
  (stats as any[]).forEach((s: any) => (statMap[s.key] = s));

  return (
    <>
      <Navbar />

      {/* ── HERO ─────────────────────────────────────────────────── */}
      <section style={{
        minHeight: '100vh', display: 'flex', flexDirection: 'column',
        alignItems: 'center', justifyContent: 'center',
        textAlign: 'center', padding: '120px 40px 80px',
        position: 'relative', overflow: 'hidden', zIndex: 1,
      }}>
        {/* Orbs */}
        {[
          { size: 600, color: '#6c63ff', top: -100, left: -100, delay: '0s' },
          { size: 400, color: '#ff6b6b', bottom: -80, right: -80, delay: '-3s' },
          { size: 300, color: '#00d9a3', top: '40%', left: '50%', delay: '-5s' },
        ].map((o, i) => (
          <div key={i} style={{
            position: 'absolute', borderRadius: '50%',
            width: o.size, height: o.size,
            background: o.color,
            filter: 'blur(120px)', opacity: 0.18,
            top: o.top, left: (o as any).left, right: (o as any).right, bottom: (o as any).bottom,
            animation: `orbFloat 8s ease-in-out ${o.delay} infinite`,
          }} />
        ))}

        {/* Grid */}
        <div style={{
          position: 'absolute', inset: 0,
          backgroundImage: 'linear-gradient(rgba(255,255,255,0.025) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,0.025) 1px,transparent 1px)',
          backgroundSize: '60px 60px',
          WebkitMaskImage: 'radial-gradient(ellipse at center,black 20%,transparent 75%)',
        }} />

        <style>{`
          @keyframes orbFloat { 0%,100%{transform:translate(0,0) scale(1);} 33%{transform:translate(30px,-20px) scale(1.05);} 66%{transform:translate(-20px,30px) scale(0.95);} }
          @keyframes gradientShift { 0%,100%{background-position:0% 50%;} 50%{background-position:100% 50%;} }
          @keyframes pulseAnim { 0%,100%{opacity:1;transform:scale(1);} 50%{opacity:0.5;transform:scale(1.4);} }
        `}</style>

        <div style={{
          display: 'inline-flex', alignItems: 'center', gap: 8,
          background: 'rgba(108,99,255,0.12)', border: '1px solid rgba(108,99,255,0.3)',
          borderRadius: 100, padding: '8px 18px', marginBottom: 32,
          fontSize: 12, fontWeight: 600, letterSpacing: 1, textTransform: 'uppercase', color: '#6c63ff',
          position: 'relative', zIndex: 2,
        }}>
          <span style={{ width: 6, height: 6, background: '#00d9a3', borderRadius: '50%', animation: 'pulseAnim 2s ease infinite', display: 'inline-block' }} />
          Bakıda №1 Veb Agentliyi
        </div>

        <h1 style={{
          fontFamily: 'Poppins, sans-serif',
          fontSize: 'clamp(48px,8vw,96px)', fontWeight: 800,
          lineHeight: 1.0, letterSpacing: -3,
          position: 'relative', zIndex: 2, marginBottom: 28,
        }}>
          <span style={{ display: 'block' }}>Rəqəmsal{' '}
            <span style={{
              background: 'linear-gradient(135deg,#6c63ff 0%,#ff6b6b 50%,#00d9a3 100%)',
              WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
              backgroundSize: '200% 200%', animation: 'gradientShift 4s ease infinite',
            }}>Dünyada</span>
          </span>
          <span style={{ display: 'block' }}>Öz İzinizi Buraxın</span>
        </h1>

        <p style={{ maxWidth: 560, fontSize: 17, lineHeight: 1.7, color: '#7a7a9a', fontWeight: 300, position: 'relative', zIndex: 2 }}>
          Cəmi <strong style={{ color: '#f0f0f8' }}>15 gün</strong> ərzində tam funksional veb saytlar, UI/UX dizayn, rəqəmsal marketinq və brendinq xidmətləri. Brendinizin uğuru — bizim missiyamızdır.
        </p>

        <div style={{ display: 'flex', gap: 16, marginTop: 44, position: 'relative', zIndex: 2 }}>
          <a href="https://wa.me/994516989205" style={{
            background: '#6c63ff', color: '#fff', textDecoration: 'none',
            padding: '14px 32px', borderRadius: 100, fontSize: 15, fontWeight: 600,
          }}>Bizimlə əlaqə →</a>
          <a href="#projects" style={{
            background: 'transparent', color: '#f0f0f8', textDecoration: 'none',
            padding: '14px 32px', borderRadius: 100, fontSize: 15,
            border: '1px solid rgba(255,255,255,0.07)',
          }}>Portfolio bax</a>
        </div>

        {/* Stats */}
        <div style={{
          display: 'flex', gap: 60, marginTop: 80,
          paddingTop: 60, borderTop: '1px solid rgba(255,255,255,0.07)',
          position: 'relative', zIndex: 2,
        }}>
          {[
            { key: 'happy_clients',      fallback: '100+', label: 'Məmnun müştəri' },
            { key: 'completed_projects', fallback: '150+', label: 'Tamamlanmış layihə' },
            { key: 'delivery_days',      fallback: '15',   label: 'Gün çatdırılma' },
            { key: 'years_experience',   fallback: '5+',   label: 'İl təcrübə' },
          ].map(({ key, fallback, label }) => (
            <div key={key} style={{ textAlign: 'center' }}>
              <div style={{
                fontFamily: 'Poppins, sans-serif', fontSize: 48, fontWeight: 800,
                background: 'linear-gradient(135deg,#fff,#6c63ff)',
                WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
              }}>
                {statMap[key] ? `${statMap[key].value}+` : fallback}
              </div>
              <div style={{ fontSize: 13, color: '#7a7a9a', marginTop: 6 }}>
                {statMap[key]?.label ?? label}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── MARQUEE ──────────────────────────────────────────────── */}
      <div style={{ padding: '60px 0', borderTop: '1px solid rgba(255,255,255,0.07)', borderBottom: '1px solid rgba(255,255,255,0.07)', overflow: 'hidden', background: '#0d0d14', position: 'relative', zIndex: 1 }}>
        <style>{`@keyframes marquee{from{transform:translateX(0)}to{transform:translateX(-50%)}}`}</style>
        <div style={{ display: 'flex', animation: 'marquee 25s linear infinite', width: 'max-content' }}>
          {[...Array(2)].flatMap(() => ['Veb Sayt','UI/UX Dizayn','Rəqəmsal Marketinq','Brendinq','SMM','ERP & CRM','SEO'].map((item, i) => (
            <div key={`${item}-${i}`} style={{ display: 'flex', alignItems: 'center', gap: 20, padding: '0 40px', fontFamily: 'Poppins, sans-serif', fontSize: 18, fontWeight: 700, color: '#7a7a9a', whiteSpace: 'nowrap' }}>
              <span style={{ width: 6, height: 6, background: '#6c63ff', borderRadius: '50', display: 'inline-block' }} />
              {item}
            </div>
          )))}
        </div>
      </div>

      {/* ── SERVICES ─────────────────────────────────────────────── */}
      <section id="services" style={{ padding: '120px 60px', background: '#0d0d14', position: 'relative', zIndex: 1 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 64 }}>
          <div>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: 10, fontSize: 11, fontWeight: 700, letterSpacing: 2, textTransform: 'uppercase', color: '#6c63ff', marginBottom: 20 }}>
              <span style={{ width: 24, height: 1, background: '#6c63ff', display: 'inline-block' }} /> Xidmətlərimiz
            </div>
            <h2 style={{ fontFamily: 'Poppins, sans-serif', fontSize: 'clamp(32px,4vw,52px)', fontWeight: 800, lineHeight: 1.1, letterSpacing: -1.5 }}>
              Sizə nələr<br />təklif edirik?
            </h2>
          </div>
          <a href="/services" style={{ color: '#f0f0f8', textDecoration: 'none', padding: '14px 32px', borderRadius: 100, border: '1px solid rgba(255,255,255,0.07)', fontSize: 15 }}>Bütün xidmətlər →</a>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 2, background: 'rgba(255,255,255,0.07)', border: '1px solid rgba(255,255,255,0.07)', borderRadius: 20, overflow: 'hidden' }}>
          {(services as any[]).length > 0 ? (services as any[]).map((s: any) => (
            <div key={s.id} style={{ background: '#111118', padding: '40px 36px', cursor: 'pointer', transition: 'all 0.4s' }}
              onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = '#16162a'; }}
              onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = '#111118'; }}
            >
              <div style={{
                width: 52, height: 52, background: 'linear-gradient(135deg,rgba(108,99,255,0.2),rgba(108,99,255,0.05))',
                border: '1px solid rgba(108,99,255,0.2)', borderRadius: 14,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                marginBottom: 24, fontSize: 22,
              }}>{s.icon}</div>
              <h3 style={{ fontFamily: 'Poppins, sans-serif', fontSize: 18, fontWeight: 700, marginBottom: 12, lineHeight: 1.3 }}>{s.title}</h3>
              <p style={{ fontSize: 14, lineHeight: 1.7, color: '#7a7a9a', fontWeight: 300 }}>{s.short_desc}</p>
              <a href={`/services/${s.slug}`} style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: 12, fontWeight: 600, color: '#6c63ff', marginTop: 20, textDecoration: 'none' }}>Ətraflı öyrən →</a>
            </div>
          )) : (
            // Fallback static data
            [
              { icon: '🌐', title: 'Veb Saytların Hazırlanması', desc: '15 gün ərzində tam funksional veb saytlar.' },
              { icon: '🎨', title: 'UI-UX Dizayn Xidməti', desc: 'İstifadəçi interfeysi və təcrübəsi dizaynı.' },
              { icon: '📈', title: 'Rəqəmsal Marketinq', desc: 'SEO, SEM, məzmun marketinqi.' },
              { icon: '💎', title: 'Brendinq & Brendbook', desc: 'Güclü marka kimliyi yaradın.' },
              { icon: '📱', title: 'SMM Xidməti', desc: 'Sosial mediada güclü varlıq.' },
              { icon: '⚙️', title: 'ERP & CRM Sistemləri', desc: 'Xüsusi idarəetmə platformaları.' },
            ].map(s => (
              <div key={s.title} style={{ background: '#111118', padding: '40px 36px' }}>
                <div style={{ width: 52, height: 52, background: 'rgba(108,99,255,0.1)', borderRadius: 14, display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 24, fontSize: 22 }}>{s.icon}</div>
                <h3 style={{ fontFamily: 'Poppins, sans-serif', fontSize: 18, fontWeight: 700, marginBottom: 12 }}>{s.title}</h3>
                <p style={{ fontSize: 14, lineHeight: 1.7, color: '#7a7a9a' }}>{s.desc}</p>
              </div>
            ))
          )}
        </div>
      </section>

      {/* ── PROJECTS ─────────────────────────────────────────────── */}
      <section id="projects" style={{ padding: '120px 60px', position: 'relative', zIndex: 1 }}>
        <div style={{ marginBottom: 64 }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 10, fontSize: 11, fontWeight: 700, letterSpacing: 2, textTransform: 'uppercase', color: '#6c63ff', marginBottom: 20 }}>
            <span style={{ width: 24, height: 1, background: '#6c63ff', display: 'inline-block' }} /> Portfolio
          </div>
          <h2 style={{ fontFamily: 'Poppins, sans-serif', fontSize: 'clamp(32px,4vw,52px)', fontWeight: 800, lineHeight: 1.1, letterSpacing: -1.5 }}>
            Seçilmiş<br />layihələrimiz
          </h2>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 20 }}>
          {(projects as any[]).map((p: any) => (
            <div key={p.id} style={{
              borderRadius: 16, overflow: 'hidden',
              background: '#111118', border: '1px solid rgba(255,255,255,0.07)',
              transition: 'all 0.4s',
            }}
              onMouseEnter={e => { (e.currentTarget as HTMLElement).style.transform = 'translateY(-6px)'; (e.currentTarget as HTMLElement).style.borderColor = 'rgba(108,99,255,0.3)'; }}
              onMouseLeave={e => { (e.currentTarget as HTMLElement).style.transform = 'translateY(0)'; (e.currentTarget as HTMLElement).style.borderColor = 'rgba(255,255,255,0.07)'; }}
            >
              <div style={{ height: 220, background: 'linear-gradient(135deg,#1a1a2e,#16213e)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 56, position: 'relative' }}>
                <span style={{ position: 'absolute', top: 16, left: 16, background: 'rgba(108,99,255,0.9)', color: '#fff', fontSize: 11, fontWeight: 600, padding: '5px 12px', borderRadius: 100 }}>{p.category}</span>
                {p.emoji}
              </div>
              <div style={{ padding: 24 }}>
                <h4 style={{ fontFamily: 'Poppins, sans-serif', fontSize: 15, fontWeight: 700, lineHeight: 1.4 }}>{p.title}</h4>
                {p.client && <p style={{ fontSize: 12, color: '#7a7a9a', marginTop: 6 }}>{p.client}</p>}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── BLOGS ────────────────────────────────────────────────── */}
      {(blogs as any[]).length > 0 && (
        <section style={{ padding: '0 60px 120px', position: 'relative', zIndex: 1 }}>
          <h2 style={{ fontFamily: 'Poppins, sans-serif', fontSize: 'clamp(32px,4vw,52px)', fontWeight: 800, letterSpacing: -1.5, marginBottom: 40 }}>Son Bloqlar</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 20 }}>
            {(blogs as any[]).slice(0, 3).map((b: any) => (
              <Link key={b.id} href={`/blogs/${b.slug}`} style={{ textDecoration: 'none', color: 'inherit' }}>
                <div style={{ borderRadius: 16, background: '#111118', border: '1px solid rgba(255,255,255,0.07)', overflow: 'hidden', transition: 'all 0.3s' }}
                  onMouseEnter={e => { (e.currentTarget as HTMLElement).style.borderColor = 'rgba(108,99,255,0.3)'; }}
                  onMouseLeave={e => { (e.currentTarget as HTMLElement).style.borderColor = 'rgba(255,255,255,0.07)'; }}
                >
                  <div style={{ height: 180, background: 'linear-gradient(135deg,#1a1a2e,#16213e)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 48 }}>📝</div>
                  <div style={{ padding: 24 }}>
                    <span style={{ fontSize: 11, fontWeight: 600, color: '#6c63ff', letterSpacing: 1, textTransform: 'uppercase' }}>{b.category}</span>
                    <h4 style={{ fontFamily: 'Poppins, sans-serif', fontSize: 16, fontWeight: 700, marginTop: 8, lineHeight: 1.4 }}>{b.title}</h4>
                    {b.excerpt && <p style={{ fontSize: 13, color: '#7a7a9a', marginTop: 8, lineHeight: 1.6 }}>{b.excerpt}</p>}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* ── CONTACT ──────────────────────────────────────────────── */}
      <section id="contact" style={{ padding: '120px 60px', background: '#0d0d14', position: 'relative', zIndex: 1 }}>
        <div style={{ maxWidth: 800, margin: '0 auto', textAlign: 'center' }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 10, fontSize: 11, fontWeight: 700, letterSpacing: 2, textTransform: 'uppercase', color: '#6c63ff', marginBottom: 16, justifyContent: 'center' }}>
            <span style={{ width: 24, height: 1, background: '#6c63ff', display: 'inline-block' }} /> Əlaqə
          </div>
          <h2 style={{ fontFamily: 'Poppins, sans-serif', fontSize: 'clamp(36px,5vw,64px)', fontWeight: 800, letterSpacing: -2, marginBottom: 20 }}>
            Layihənizi<br />bizimlə başlayın
          </h2>
          <p style={{ color: '#7a7a9a', fontSize: 17, lineHeight: 1.7, fontWeight: 300 }}>
            Formu doldurun, komandamız 24 saat ərzində sizinlə əlaqə saxlayacaq.
          </p>
          <div style={{ marginTop: 56 }}>
            <ContactForm />
          </div>
        </div>
      </section>

      {/* ── FOOTER ───────────────────────────────────────────────── */}
      <footer style={{ padding: '80px 60px 40px', borderTop: '1px solid rgba(255,255,255,0.07)', position: 'relative', zIndex: 1 }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr 1fr 1.2fr', gap: 60, marginBottom: 60 }}>
          <div>
            <div style={{ fontFamily: 'Poppins, sans-serif', fontSize: 24, fontWeight: 800, background: 'linear-gradient(135deg,#fff,#6c63ff)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>markup.</div>
            <p style={{ fontSize: 14, color: '#7a7a9a', lineHeight: 1.7, margin: '16px 0 24px', fontWeight: 300 }}>Bakıda fəaliyyət göstərən yaradıcı veb agentliyi.</p>
            <div style={{ display: 'flex', gap: 12 }}>
              {[
                { label: 'fb', href: 'https://www.facebook.com/markupagencyAZ' },
                { label: 'ig', href: 'https://www.instagram.com/markup.agency/' },
                { label: 'in', href: 'https://www.linkedin.com/company/77033043/' },
                { label: 'yt', href: 'https://www.youtube.com/@markupaz' },
              ].map(s => (
                <a key={s.label} href={s.href} target="_blank" style={{ width: 38, height: 38, background: '#111118', border: '1px solid rgba(255,255,255,0.07)', borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 13, textDecoration: 'none', color: '#7a7a9a', transition: 'all 0.3s' }}
                  onMouseEnter={e => { (e.currentTarget as HTMLElement).style.borderColor = '#6c63ff'; (e.currentTarget as HTMLElement).style.color = '#6c63ff'; }}
                  onMouseLeave={e => { (e.currentTarget as HTMLElement).style.borderColor = 'rgba(255,255,255,0.07)'; (e.currentTarget as HTMLElement).style.color = '#7a7a9a'; }}
                >{s.label}</a>
              ))}
            </div>
          </div>
          <div>
            <h5 style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 700, fontSize: 13, letterSpacing: 0.5, marginBottom: 20 }}>Keçidlər</h5>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 12 }}>
              {[['Ana Səhifə', '/'], ['Xidmətlər', '/#services'], ['Portfolio', '/#projects'], ['Bloqlar', '/blogs'], ['Əlaqə', '/#contact']].map(([l, h]) => (
                <li key={h}><a href={h} style={{ fontSize: 13, color: '#7a7a9a', textDecoration: 'none' }}>{l}</a></li>
              ))}
            </ul>
          </div>
          <div>
            <h5 style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 700, fontSize: 13, letterSpacing: 0.5, marginBottom: 20 }}>Xidmətlər</h5>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 12 }}>
              {['Veb Sayt', 'UI/UX Dizayn', 'Rəqəmsal Marketinq', 'Brendinq', 'SMM', 'ERP & CRM'].map(s => (
                <li key={s}><span style={{ fontSize: 13, color: '#7a7a9a' }}>{s}</span></li>
              ))}
            </ul>
          </div>
          <div>
            <h5 style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 700, fontSize: 13, letterSpacing: 0.5, marginBottom: 20 }}>Əlaqə</h5>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {[
                { icon: '📍', text: 'Bakı, Nərimanov ray. Əhməd Rəcəbli küç. 33, Esra Plaza Blok C' },
                { icon: '📧', text: 'office@markup.az', href: 'mailto:office@markup.az' },
                { icon: '📞', text: '+994 70 250 10 04', href: 'tel:+994702501004' },
                { icon: '📞', text: '+994 51 698 92 05', href: 'tel:+994516989205' },
              ].map(({ icon, text, href }) => (
                <div key={text} style={{ display: 'flex', gap: 10, alignItems: 'flex-start' }}>
                  <span>{icon}</span>
                  {href ? <a href={href} style={{ fontSize: 13, color: '#7a7a9a', textDecoration: 'none' }}>{text}</a> : <span style={{ fontSize: 13, color: '#7a7a9a' }}>{text}</span>}
                </div>
              ))}
            </div>
          </div>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', paddingTop: 30, borderTop: '1px solid rgba(255,255,255,0.07)', fontSize: 13, color: '#7a7a9a' }}>
          <span>© 2024 Markup Agency. Bütün hüquqlar qorunur.</span>
          <span>Bakı, Azərbaycan 🇦🇿</span>
        </div>
      </footer>
    </>
  );
}
