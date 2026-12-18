import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import PageHero from '@/components/PageHero';
import Photo from '@/components/Photo';
import { company, sectors } from '@/lib/content';

type Params = { slug: string };

export const dynamicParams = false;

export function generateStaticParams(): Params[] {
  return sectors.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const s = sectors.find((x) => x.slug === slug);
  if (!s) return {};
  return { title: s.name, description: s.lede };
}

export default async function SectorPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const i = sectors.findIndex((x) => x.slug === slug);
  if (i < 0) notFound();
  const s = sectors[i];
  const next = sectors[(i + 1) % sectors.length];

  return (
    <>
      <PageHero photo={s.hero} eyebrow={s.name} title={s.headline} />

      <section className="article">
        <p className="article-lede" data-reveal="fade">
          {s.lede}
        </p>
        <div className="article-grid">
          <div className="article-body">
            {s.body.map((p) => (
              <p key={p.slice(0, 24)} data-reveal="fade">
                {p}
              </p>
            ))}
          </div>
          <aside className="article-aside" data-reveal="fade">
            {s.fact && (
              <div className="fact">
                <b>{s.fact.value}</b>
                <span>{s.fact.label}</span>
              </div>
            )}
            {s.quote && <blockquote className="pull">“{s.quote}”</blockquote>}
            <a className="btn btn-light press" href={company.consultMail}>
              Talk to us about {s.name.toLowerCase()}
            </a>
          </aside>
        </div>

        <div className="duo">
          {s.gallery.map((g, j) => (
            <figure key={g} className={`duo-fig${j === 1 ? ' offset' : ''}`} data-reveal="fade">
              <Photo k={g} sizes="(max-width: 820px) 92vw, 46vw" max={2048} />
            </figure>
          ))}
        </div>
      </section>

      <Link href={`/${next.slug}`} className="next">
        <div className="next-img">
          <Photo k={next.hero} sizes="100vw" max={2048} />
        </div>
        <div className="next-copy">
          <span className="eyebrow">Next solution</span>
          <span className="next-name">
            {next.name} <span aria-hidden="true">→</span>
          </span>
        </div>
      </Link>
    </>
  );
}
