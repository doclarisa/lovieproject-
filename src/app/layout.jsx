import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import '@/styles/globals.css';

const APP_URL =
  process.env.NEXT_PUBLIC_APP_URL ||
  (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : 'http://localhost:3000');

export const metadata = {
  metadataBase: new URL(APP_URL),
  title: {
    default: 'Lovie Project · Businesses, books and travels',
    template: '%s · Lovie Project',
  },
  description:
    'The Lovie Project: the companies, books and travel stories of a grandmother who started her businesses and began writing later in life.',
  openGraph: { siteName: 'Lovie Project', type: 'website', locale: 'en_US' },
  icons: { icon: '/favicon.svg', shortcut: '/favicon.svg' },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
