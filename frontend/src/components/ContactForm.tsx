'use client';
import { useState } from 'react';
import toast from 'react-hot-toast';
import { submitContact } from '@/lib/api';

const SERVICES = [
  'Veb Saytların Hazırlanması',
  'UI-UX Dizayn Xidməti',
  'Rəqəmsal Marketinq Xidməti',
  'Brendinq və Brendbook Xidməti',
  'SMM Xidməti',
  'ERP və CRM sistemlərinin hazırlanması',
];

export default function ContactForm() {
  const [form, setForm] = useState({
    first_name: '', last_name: '', email: '', phone: '', service: '', message: '',
  });
  const [loading, setLoading] = useState(false);

  const set = (k: string, v: string) => setForm(f => ({ ...f, [k]: v }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await submitContact(form);
      toast.success('Müraciətiniz qəbul edildi! Tezliklə əlaqə saxlayacağıq.');
      setForm({ first_name: '', last_name: '', email: '', phone: '', service: '', message: '' });
    } catch {
      toast.error('Xəta baş verdi. Yenidən cəhd edin.');
    } finally {
      setLoading(false);
    }
  };

  const inputStyle: React.CSSProperties = {
    background: '#111118', border: '1px solid rgba(255,255,255,0.07)',
    borderRadius: 10, padding: '14px 18px',
    color: '#f0f0f8', fontFamily: 'Poppins, sans-serif', fontSize: 15,
    outline: 'none', width: '100%', transition: 'border-color 0.3s',
  };

  return (
    <form onSubmit={handleSubmit} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, textAlign: 'left' }}>
      {[
        { key: 'first_name', label: 'Ad', type: 'text', placeholder: 'Adınız' },
        { key: 'last_name',  label: 'Soyad', type: 'text', placeholder: 'Soyadınız' },
        { key: 'email',      label: 'Email', type: 'email', placeholder: 'email@example.com' },
        { key: 'phone',      label: 'Telefon', type: 'tel', placeholder: '+994 XX XXX XX XX' },
      ].map(({ key, label, type, placeholder }) => (
        <div key={key} style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          <label style={{ fontSize: 11, fontWeight: 600, color: '#7a7a9a', letterSpacing: '0.8px', textTransform: 'uppercase' }}>{label}</label>
          <input
            type={type} placeholder={placeholder} value={(form as any)[key]}
            onChange={e => set(key, e.target.value)}
            required={key !== 'phone'}
            style={inputStyle}
            onFocus={e => (e.target.style.borderColor = '#6c63ff')}
            onBlur={e => (e.target.style.borderColor = 'rgba(255,255,255,0.07)')}
          />
        </div>
      ))}

      {/* Service select - full width */}
      <div style={{ gridColumn: '1/-1', display: 'flex', flexDirection: 'column', gap: 8 }}>
        <label style={{ fontSize: 11, fontWeight: 600, color: '#7a7a9a', letterSpacing: '0.8px', textTransform: 'uppercase' }}>Xidmət</label>
        <select value={form.service} onChange={e => set('service', e.target.value)}
          style={{ ...inputStyle, appearance: 'none' }}
          onFocus={e => (e.target.style.borderColor = '#6c63ff')}
          onBlur={e => (e.target.style.borderColor = 'rgba(255,255,255,0.07)')}
        >
          <option value="">Xidmət seçin</option>
          {SERVICES.map(s => <option key={s} value={s}>{s}</option>)}
        </select>
      </div>

      {/* Message - full width */}
      <div style={{ gridColumn: '1/-1', display: 'flex', flexDirection: 'column', gap: 8 }}>
        <label style={{ fontSize: 11, fontWeight: 600, color: '#7a7a9a', letterSpacing: '0.8px', textTransform: 'uppercase' }}>Mesaj</label>
        <textarea value={form.message} onChange={e => set('message', e.target.value)}
          placeholder="Layihəniz haqqında məlumat verin..."
          rows={4}
          style={{ ...inputStyle, resize: 'vertical' }}
          onFocus={e => (e.target.style.borderColor = '#6c63ff')}
          onBlur={e => (e.target.style.borderColor = 'rgba(255,255,255,0.07)')}
        />
      </div>

      <div style={{ gridColumn: '1/-1', display: 'flex', justifyContent: 'center' }}>
        <button type="submit" disabled={loading}
          style={{
            background: loading ? '#555' : '#6c63ff',
            color: '#fff', border: 'none',
            padding: '14px 40px', borderRadius: 100,
            fontSize: 15, fontWeight: 600, cursor: loading ? 'not-allowed' : 'pointer',
            fontFamily: 'Poppins, sans-serif',
            display: 'inline-flex', alignItems: 'center', gap: 8,
            transition: 'all 0.3s',
          }}
        >
          {loading ? 'Göndərilir...' : 'Göndər →'}
        </button>
      </div>
    </form>
  );
}
