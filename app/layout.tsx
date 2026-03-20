import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Purple Prism - Multi-Domain Research Intelligence',
  description: 'Where knowledge converges. Advanced AI-powered research engine with streaming intelligence across multiple domains.',
  keywords: ['research', 'AI', 'Claude', 'Purple Prism', 'automation', 'Notion', 'multi-domain intelligence'],
  authors: [{ name: 'Derayc' }],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        {children}
      </body>
    </html>
  );
}
