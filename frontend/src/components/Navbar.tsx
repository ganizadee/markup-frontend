'use client';
import Link from 'next/link';
import { useState, useEffect } from 'react';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handler);
    return () => window.removeEventListener('scroll', handler);
  }, []);

  return (
    <nav
      style={{
        position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100,
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        padding: '20px 60px',
        background: scrolled ? 'rgba(5,5,8,0.97)' : 'rgba(5,5,8,0.7)',
        backdropFilter: 'blur(20px)',
        borderBottom: '1px solid rgba(255,255,255,0.07)',
        transition: 'background 0.3s',
      }}
    >
      <Link href="/" style={{
        fontFamily: 'Poppins, sans-serif', fontSize: 22, fontWeight: 800,
        background: 'linear-gradient(135deg,#fff,#6c63ff)',
        WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
        textDecoration: 'none',
      }}>
        markup<span style={{ WebkitTextFillColor: '#6c63ff' }}>.</span>
      </Link>

      {/* Desktop menu */}
      <ul style={{ listStyle: 'none', display: 'flex', gap: 36, margin: 0 }}>
        {[
          ['Xidmətlər', '/#services'],
          ['Portfolio',  '/#projects'],
          ['Haqqımızda','/#about'],
          ['Bloqlar',   '/blogs'],
        ].map(([label, href]) => (
          <li key={href}>
            <Link href={href} style={{ color: '#7a7a9a', textDecoration: 'none', fontSize: 14, fontWeight: 500, transition: 'color 0.25s' }}
              onMouseEnter={e => (e.currentTarget.style.color = '#f0f0f8')}
              onMouseLeave={e => (e.currentTarget.style.color = '#7a7a9a')}
            >{label}</Link>
          </li>
        ))}
        <li>
          <Link href="/#contact" style={{
            background: '#6c63ff', color: '#fff', textDecoration: 'none',
            padding: '10px 22px', borderRadius: 100,
            fontSize: 13, fontWeight: 600, transition: 'all 0.25s',
            display: 'inline-block',
          }}
            onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background='#7c75ff'; (e.currentTarget as HTMLElement).style.boxShadow='0 8px 24px rgba(108,99,255,0.4)'; }}
            onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background='#6c63ff'; (e.currentTarget as HTMLElement).style.boxShadow='none'; }}
          >Əlaqə →</Link>
        </li>
      </ul>
    </nav>
  );
}
