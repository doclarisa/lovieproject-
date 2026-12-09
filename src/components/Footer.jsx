import Link from 'next/link';
import { companies, site } from '@/data/site';

export default function Footer({ lang = 'en' }) {
  const ru = lang === 'ru';
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div>
          <div className="wordmark wordmark-light">
            Lovie <span>Project</span>
          </div>
          <p className="footer-tag">
            {ru ? 'Бизнес, книги и путешествия, начатые в роли бабушки.' : site.tagline}
          </p>
        </div>
        <div>
          <h4>{ru ? 'Компании' : 'Companies'}</h4>
          <ul>
            {companies.map((c) => (
              <li key={c.url}>
                <a href={c.url} target="_blank" rel="noopener noreferrer">
                  {c.name}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h4>{ru ? 'Разделы' : 'Explore'}</h4>
          {ru ? (
            <ul>
              <li><Link href="/ru/travel">Путешествия</Link></li>
              <li><Link href="/travel" hrefLang="en">Travel (English)</Link></li>
              <li><Link href="/" hrefLang="en">Lovie Project (English)</Link></li>
            </ul>
          ) : (
            <ul>
              <li><Link href="/books">Books</Link></li>
              <li><Link href="/travel">Travel</Link></li>
              <li><Link href="/ru/travel" hrefLang="ru">Путешествия (по-русски)</Link></li>
              <li><Link href="/stories">Life Stories</Link></li>
              <li><Link href="/about">About Lovie</Link></li>
            </ul>
          )}
        </div>
      </div>
      <p className="footer-copy">© {new Date().getFullYear()} Lovie Project</p>
    </footer>
  );
}
