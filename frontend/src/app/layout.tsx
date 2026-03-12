import type { Metadata } from 'next';
import { Poppins } from 'next/font/google';
import './globals.css';
import { Toaster } from 'react-hot-toast';

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700', '800'],
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Markup Agency — Veb Saytların Hazırlanması',
  description: 'Cəmi 15 gün ərzində tam funksional veb saytların hazırlanması, rəqəmsal marketinq, SEO, SMM xidmətləri.',
  keywords: 'veb sayt, web site, bakı, azerbaijan, markup agency, ui ux, digital marketing',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="az">
      <body className={poppins.className}>
        <Toaster
          position="top-right"
          toastOptions={{
            style: {
              background: '#111118',
              color: '#f0f0f8',
              border: '1px solid rgba(255,255,255,0.07)',
            },
          }}
        />
        {children}
      </body>
    </html>
  );
}
