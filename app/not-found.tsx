import Link from 'next/link';

export default function NotFound() {
  return (
    <section className="cta-block nf">
      <p className="eyebrow">404</p>
      <h1 className="h2">This page is off the grid.</h1>
      <p className="lead">The page you’re looking for doesn’t exist or has moved.</p>
      <Link className="btn btn-light press" href="/">
        Back to the homepage
      </Link>
    </section>
  );
}
