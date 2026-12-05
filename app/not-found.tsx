
import Link from "next/link";
import "./not-found.css";

export default function NotFound() {
  return (
    <main className="not-found-page">
      <div className="not-found-container">

        <span className="not-found-label">
          PAGE NOT FOUND
        </span>

        <h1>
          404
        </h1>

        <div className="not-found-divider" />

        <h2>
          Looks like this page has moved.
        </h2>

        <p>
          The page you are looking for may have been
          removed, renamed, or is temporarily unavailable.
          Let's get you back on track.
        </p>

        <div className="not-found-actions">
          <Link href="/" className="not-found-home">
            Back to Home
            <span>→</span>
          </Link>

          <Link href="/contact-us" className="not-found-contact">
            Contact Us
          </Link>
        </div>

        <span className="not-found-brand">
          ACCESS MAINTENANCE
        </span>

      </div>
    </main>
  );
}
