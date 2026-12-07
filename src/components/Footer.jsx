import Link from 'next/link';
import { companies, site } from '@/data/site';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div>
          <div className="wordmark wordmark-light">
            Lovie <span>Project</span>
          </div>
          <p className="footer-tag">{site.tagline}</p>
        </div>
        <div>
          <h4>Companies</h4>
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
          <h4>Explore</h4>
          <ul>
            <li><Link href="/books">Books</Link></li>
            <li><Link href="/travel">Shoes in the Bag (travel blog)</Link></li>
            <li><Link href="/about">About Lovie</Link></li>
          </ul>
        </div>
      </div>
      <p className="footer-copy">© {new Date().getFullYear()} Lovie Project</p>
    </footer>
  );
}
