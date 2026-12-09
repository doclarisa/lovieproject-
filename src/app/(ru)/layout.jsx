import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { APP_URL } from '@/lib/appUrl';
import '@/styles/globals.css';

export const metadata = {
  metadataBase: new URL(APP_URL),
  title: {
    default: 'Lovie Project · Путешествия',
    template: '%s · Lovie Project',
  },
  description: 'Рассказы о путешествиях от Lovie: места, люди и уроки дороги.',
  openGraph: { siteName: 'Lovie Project', type: 'website', locale: 'ru_RU' },
  icons: { icon: '/favicon.svg', shortcut: '/favicon.svg' },
};

export default function RuLayout({ children }) {
  return (
    <html lang="ru">
      <body>
        <Navbar lang="ru" />
        <main>{children}</main>
        <Footer lang="ru" />
      </body>
    </html>
  );
}
