import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <section className="section notfound">
      <div className="container notfound__inner reveal">
        <p className="notfound__code" aria-hidden="true">404</p>
        <h1 className="section__title">Page not found</h1>
        <p className="notfound__text">
          The page you were looking for doesn&apos;t exist or has moved.
        </p>
        <Link to="/" className="btn btn--primary btn--lg">
          Back to home
        </Link>
      </div>
    </section>
  )
}
