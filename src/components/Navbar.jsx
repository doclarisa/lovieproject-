import Link from 'next/link';

const links = [
  { href: '/companies', label: 'Companies' },
  { href: '/books', label: 'Books' },
  { href: '/travel', label: 'Travel' },
  { href: '/about', label: 'About' },
];

export default function Navbar() {
  return (
    <header className="nav">
      <div className="nav-inner">
        <Link href="/" className="wordmark">
          Lovie <span>Project</span>
        </Link>
        <nav className="nav-links" aria-label="Main">
          {links.map((l) => (
            <Link key={l.href} href={l.href}>
              {l.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
