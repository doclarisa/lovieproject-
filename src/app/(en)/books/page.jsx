import { books } from '@/data/site';
import { BookCard } from '@/components/Cards';

export const metadata = {
  title: 'Books',
  description: "Children's books and Korney Chukovsky translations, available on Amazon.",
};

export default function BooksPage() {
  return (
    <>
      <section className="page-head">
        <div className="wrap">
          <p className="eyebrow">Books</p>
          <h1>Stories for grandchildren everywhere</h1>
          <p className="lead">
            The tales I grew up with, brought into English, plus new books of my own. All available on Amazon.
          </p>
        </div>
      </section>
      <section className="section">
        <div className="wrap grid grid-3">
          {books.map((b) => <BookCard key={b.url} b={b} />)}
        </div>
      </section>
    </>
  );
}
