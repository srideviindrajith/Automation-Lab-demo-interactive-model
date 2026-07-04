import './globals.css';
import type { Metadata } from 'next';
import { Inter, Sora } from 'next/font/google';
import { Navbar } from '@/components/site/navbar';
import { Footer } from '@/components/site/footer';
import { AuroraBackground } from '@/components/site/aurora-background';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });
const sora = Sora({ subsets: ['latin'], variable: '--font-display', weight: ['400', '500', '600', '700', '800'] });

export const metadata: Metadata = {
  title: 'PhoenixAI Automation Lab — Real Automation Systems for Business',
  description:
    'PhoenixAI Automation Lab designs and ships production-grade automation systems — WhatsApp, Email, Lead, and Appointment workflows that run while you sleep.',
  keywords: ['automation', 'WhatsApp automation', 'email automation', 'lead workflow', 'appointment booking', 'business automation'],
  openGraph: {
    title: 'PhoenixAI Automation Lab',
    description: 'Real automation systems for businesses. Trigger → Action → Result.',
    type: 'website',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.variable} ${sora.variable} font-sans antialiased`}>
        <AuroraBackground />
        <div className="relative z-10 flex min-h-screen flex-col">
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
        </div>
      </body>
    </html>
  );
}
