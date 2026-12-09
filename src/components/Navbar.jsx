import Link from 'next/link';

const links = {
  en: [
    { href: '/companies', label: 'Companies' },
    { href: '/books', label: 'Books' },
    { href: '/travel', label: 'Travel' },
    { href: '/stories', label: 'Stories' },
    { href: '/about', label: 'About' },
  ],
  ru: [
    { href: '/ru/travel', label: 'Путешествия' },
  ],
};

const switcher = {
  en: { href: '/ru/travel', label: 'RU', title: 'Русская версия', lang: 'ru' },
  ru: { href: '/', label: 'EN', title: 'English version', lang: 'en' },
};

export default function Navbar({ lang = 'en' }) {
  const sw = switcher[lang];
  return (
    <header className="nav">
      <div className="nav-inner">
        <Link href={lang === 'ru' ? '/ru/travel' : '/'} className="wordmark">
          Lovie <span>Project</span>
        </Link>
        <nav className="nav-links" aria-label={lang === 'ru' ? 'Главное меню' : 'Main'}>
          {links[lang].map((l) => (
            <Link key={l.href} href={l.href}>
              {l.label}
            </Link>
          ))}
          <Link className="nav-lang" href={sw.href} hrefLang={sw.lang} title={sw.title}>
            {sw.label}
          </Link>
        </nav>
      </div>
    </header>
  );
}
