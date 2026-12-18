import Link from 'next/link';
import { company, photos, sectors } from '@/lib/content';

export default function Footer() {
  return (
    <footer className="footer" id="contact">
      <div className="footer-top">
        <div>
          <p className="eyebrow">Contact</p>
          <h2 className="footer-title" data-reveal="lines">
            <span className="ln">
              <span>Let’s power</span>
            </span>
            <span className="ln">
              <span className="dim">what’s next.</span>
            </span>
          </h2>
          <div className="footer-actions" data-reveal="fade">
            <a className="btn btn-light press" href={company.consultMail}>
              Book a consultation
            </a>
            <a className="btn btn-ghost press" href={`mailto:${company.email}`}>
              {company.email}
            </a>
          </div>
        </div>
        <div className="footer-cols">
          <div>
            <p className="eyebrow">Visit</p>
            <address>
              {company.address.map((a) => (
                <span key={a}>{a}</span>
              ))}
            </address>
          </div>
          <div>
            <p className="eyebrow">Solutions</p>
            <ul>
              {sectors.map((s) => (
                <li key={s.slug}>
                  <Link href={`/${s.slug}`}>{s.name}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="eyebrow">Company</p>
            <ul>
              <li>
                <Link href="/services">All services</Link>
              </li>
              <li>
                <Link href="/#process">How we work</Link>
              </li>
              <li>
                <Link href="/#about">About us</Link>
              </li>
            </ul>
          </div>
        </div>
      </div>
      <div className="footer-base">
        <span>© {new Date().getFullYear()} Novis Energy. All rights reserved.</span>
        <details className="credits">
          <summary>Photo credits</summary>
          <p>
            Photos from Unsplash by{' '}
            {Object.values(photos)
              .map((p) => p.credit)
              .filter((c, i, a) => a.indexOf(c) === i)
              .join(', ')}
            .
          </p>
        </details>
      </div>
    </footer>
  );
}
