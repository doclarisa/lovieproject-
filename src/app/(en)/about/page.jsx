import Link from 'next/link';

export const metadata = {
  title: 'About',
  description: 'Why it is called the Lovie Project: starting businesses and writing books as a grandmother.',
};

export default function AboutPage() {
  return (
    <>
      <section className="page-head">
        <div className="wrap narrow">
          <p className="eyebrow">About</p>
          <h1>Why “Lovie”?</h1>
        </div>
      </section>
      <section className="section">
        <div className="wrap narrow prose">
          <p>
            When I was looking through names for grandmother, one of them stayed with me: <strong>Lovie</strong>.
          </p>
          <p>
            I started my small businesses and began writing books when I was already a grandma. So everything I
            build now lives under one name, the Lovie Project.
          </p>
          <p>
            Here you will find the companies I have created, the books I have written and translated, and the
            stories from my travels.
          </p>
          <p className="about-links">
            <Link href="/companies" className="btn">My companies</Link>
            <Link href="/books" className="btn btn-ghost">My books</Link>
          </p>
        </div>
      </section>
    </>
  );
}
