import { AuthorProvider } from '@/context/AuthorContext';
import Link from 'next/link';
import './globals.css';

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <AuthorProvider>
          <nav style={{ padding: '20px', backgroundColor: '#eee', display: 'flex', gap: '20px' }}>
            <Link href="/authors">Authors List</Link>
            <Link href="/crear">Create Author</Link>
          </nav>
          <main style={{ padding: '20px' }}>{children}</main>
        </AuthorProvider>
      </body>
    </html>
  );
}