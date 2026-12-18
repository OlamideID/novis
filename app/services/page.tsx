import type { Metadata } from 'next';
import PageHero from '@/components/PageHero';
import Photo from '@/components/Photo';
import { company, solutions } from '@/lib/content';

export const metadata: Metadata = {
  title: 'Services',
  description:
    'Smart mobility, electric vehicles, charging infrastructure, renewable systems, R&D and consultancy from Novis Energy.',
};

const slugify = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

export default function ServicesPage() {
  return (
    <>
      <PageHero
        photo="engineer"
        eyebrow="Our services"
        title="Everything it takes to switch Africa to clean power."
        lede="Renewable energy systems and sustainable transport, from first audit to 24/7 support."
      />

      <nav className="chips" aria-label="Services on this page">
        {solutions.map((s) => (
          <a key={s.kicker} href={`#${slugify(s.kicker)}`} className="chip press">
            {s.kicker}
          </a>
        ))}
      </nav>

      <div className="solutions">
        {solutions.map((s, i) => (
          <section key={s.kicker} id={slugify(s.kicker)} className={`sol${i % 2 ? ' flip' : ''}`}>
            <figure className="sol-fig" data-reveal="fade">
              <Photo k={s.photo} sizes="(max-width: 820px) 92vw, 50vw" max={2048} />
            </figure>
            <div className="sol-copy">
              <p className="eyebrow" data-reveal="fade">
                {String(i + 1).padStart(2, '0')} · {s.kicker}
              </p>
              <h2 className="h3" data-reveal="lines">
                <span className="ln">
                  <span>{s.title}</span>
                </span>
              </h2>
              {s.body.map((p) => (
                <p key={p.slice(0, 24)} data-reveal="fade">
                  {p}
                </p>
              ))}
            </div>
          </section>
        ))}
      </div>

      <section className="cta-block">
        <h2 className="h2" data-reveal="lines">
          <span className="ln">
            <span>Ready to transform</span>
          </span>
          <span className="ln">
            <span className="dim">your energy future?</span>
          </span>
        </h2>
        <p className="lead" data-reveal="fade">
          Partner with us to build sustainable, efficient and cost-effective energy for your business or community.
        </p>
        <a className="btn btn-light press" href={company.consultMail} data-reveal="fade">
          Book a consultation
        </a>
      </section>
    </>
  );
}
