import { Link } from 'react-router-dom';

export function NotFoundPage() {
  return (
    <section className="panel empty-state">
      <span className="eyebrow">404</span>
      <h1>That page does not exist.</h1>
      <p>The route is missing or the link is out of date.</p>
      <Link className="button button-primary" to="/">
        Back to home
      </Link>
    </section>
  );
}

