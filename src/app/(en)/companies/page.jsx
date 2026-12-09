import { companies } from '@/data/site';
import { CompanyCard } from '@/components/Cards';

export const metadata = {
  title: 'Companies',
  description: 'The companies of the Lovie Project: directories and services for active adults in Chicagoland.',
};

export default function CompaniesPage() {
  return (
    <>
      <section className="page-head">
        <div className="wrap">
          <p className="eyebrow">Companies</p>
          <h1>Small businesses, built with care</h1>
          <p className="lead">
            Each one started with a simple question: what would make life easier for people like me and my neighbors?
          </p>
        </div>
      </section>
      <section className="section">
        <div className="wrap grid grid-2">
          {companies.map((c) => <CompanyCard key={c.url} c={c} />)}
        </div>
      </section>
    </>
  );
}
