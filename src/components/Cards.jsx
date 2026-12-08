export function CompanyCard({ c }) {
  return (
    <a
      className="card company"
      href={c.url}
      target="_blank"
      rel="noopener noreferrer"
      style={{ '--accent': c.accent }}
    >
      <span className="eyebrow">{c.kind}</span>
      <h3>{c.name}</h3>
      <p>{c.pitch}</p>
      <span className="stat">{c.stat}</span>
      <span className="visit">Visit {c.domain} →</span>
    </a>
  );
}

export function BookCard({ b }) {
  return (
    <article className="card book">
      <div className="cover" style={{ '--cover': b.color }} aria-hidden="true">
        <span className="cover-title">{b.title}</span>
        {b.note && <span className="cover-note">{b.note}</span>}
      </div>
      <div className="book-body">
        <h3>{b.title}</h3>
        {b.subtitle && <p className="subtitle">{b.subtitle}</p>}
        <p>{b.blurb}</p>
        <a className="btn" href={b.url} target="_blank" rel="noopener noreferrer">
          Buy on Amazon
        </a>
      </div>
    </article>
  );
}

export function PostCard({ p }) {
  const date = p.date
    ? new Date(p.date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })
    : '';
  return (
    <a className="card post" href={p.url} target="_blank" rel="noopener noreferrer">
      {p.image && (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={p.image} alt="" loading="lazy" />
      )}
      <div className="post-body">
        {date && <span className="eyebrow">{date}</span>}
        <h3>{p.title}</h3>
        <p>{p.excerpt}</p>
      </div>
    </a>
  );
}
