import HeroRide from '@/components/HeroRide';
import SolutionsGallery from '@/components/SolutionsGallery';
import Process from '@/components/Process';
import Band from '@/components/Band';
import EnergyGlobe from '@/components/EnergyGlobe';
import { proofStats, values } from '@/lib/content';

export default function Home() {
  return (
    <>
      <HeroRide />

      <section className="proof" aria-labelledby="proof-h">
        <div className="proof-top">
          <h2 id="proof-h" className="h2" data-reveal="lines">
            <span className="ln">
              <span>The resources are here.</span>
            </span>
            <span className="ln">
              <span className="dim">
                The time is <em>now.</em>
              </span>
            </span>
          </h2>
          <p className="lead" data-reveal="fade">
            Africa has the sun, the wind, the heat underground and the feedstock. Novis Energy turns them into clean,
            bankable power for homes, businesses and communities.
          </p>
        </div>
        <dl className="stats">
          {proofStats.map((s, i) => (
            <div key={s.label} data-reveal="fade" style={{ transitionDelay: `${i * 80 + 150}ms` }}>
              <dt>{s.label}</dt>
              <dd>{s.value}</dd>
            </div>
          ))}
        </dl>
        <p className="fineprint" data-reveal="fade">
          Figures as cited in our sector briefs on wind, transport, waste-to-energy and geothermal.
        </p>
      </section>

      <SolutionsGallery />

      <Process />

      <EnergyGlobe />

      <section className="about" id="about" aria-labelledby="about-h">
        <div className="about-top">
          <p className="eyebrow" data-reveal="fade">
            About us
          </p>
          <h2 id="about-h" className="h2" data-reveal="lines">
            <span className="ln">
              <span>More than energy.</span>
            </span>
            <span className="ln">
              <span className="dim">An impact that lasts generations.</span>
            </span>
          </h2>
        </div>
        <div className="about-grid">
          <p className="lead big" data-reveal="fade">
            Headquartered in Abuja, Novis Energy provides solar and renewable energy solutions that power a sustainable
            future across Africa.
          </p>
          <div className="about-body" data-reveal="fade">
            <p>
              We deliver clean, climate-friendly and bankable energy systems, tailored to the needs of individuals,
              businesses and communities.
            </p>
            <p>
              With a growing portfolio of solar installations and off-grid projects, we are committed to bridging the
              energy gap with reliable, eco-friendly technology. Our mission is to accelerate the transition to clean
              energy for homes, enterprises and institutions.
            </p>
          </div>
        </div>

        <div className="tribe">
          <div className="tribe-head" data-reveal="fade">
            <p className="eyebrow">Core values</p>
            <p className="tribe-intro">
              We call ourselves the <strong>Green TRIBE</strong>: a team of engineers, strategists and innovators whose
              common thread is value creation and a commitment to a carbon-neutral world.
            </p>
          </div>
          <ol className="tribe-list">
            {values.map((v, i) => (
              <li key={v.word} data-reveal="fade" style={{ transitionDelay: `${i * 70}ms` }}>
                <span className="tribe-letter" aria-hidden="true">
                  {v.letter}
                </span>
                <span className="tribe-word">{v.word}</span>
                <span className="tribe-text">{v.text}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <div className="strip" />
      <Band
        photo="abujaSunset"
        lines={['Built for Africa.', 'Powered by the sun.']}
        stat={{ value: 'Jabi, Abuja', label: 'Headquarters' }}
      />
    </>
  );
}
