import SiteHeader from '../components/SiteHeader.jsx';
import SiteFooter, { ContactBand } from '../components/SiteFooter.jsx';
import ScrollLine from '../components/ScrollLine.jsx';
import ShipCatch from '../components/ShipCatch.jsx';
import { prototypes, productRole, cases, heroFacts, beyondProduct, principles } from '../content.js';

const caseTitle = (slug) => cases.find((c) => c.slug === slug).title;

export default function Home() {
  return (
    <>
      <section className="home-hero">
        <div className="home-hero-photo">
          <img src="/portrait.jpg" alt="Stephane Ritty" width="930" height="1410" />
        </div>
        <SiteHeader className="home-hero-header" tracks={false} />
        <div className="home-hero-content">
          <p className="kicker">AI Strategy, Portfolio &amp; Product</p>
          <h1 className="display-xl">
            <span className="hl-line">Before it’s a business,</span> <span className="hl-line">it’s a mess.</span>{' '}
            <span className="hl-line">That’s where I start<span className="title-dot">.<span className="dot-anchor" /></span></span>
          </h1>
          <div className="hero-lead">
            <p className="lead">
              I build and run portfolios and products, with AI, in life sciences, where “move fast” means “call legal first.”
            </p>
            <p className="lead">I’ve done it inside Thermo Fisher and Dow, in health AI start-ups, and on my own.</p>
          </div>
          <ul className="hero-proof" aria-label="Results">
            {heroFacts.map(([value, label]) => (
              <li key={label}>
                <span className="hero-proof-value">{value}</span>
                <span className="hero-proof-label">{label}</span>
              </li>
            ))}
          </ul>
          <div className="button-row">
            <a href="#work" className="btn btn-light">Corporate portfolio</a>
            <a href="#product" className="btn btn-outline">Product work</a>
            <a href="#independent" className="btn btn-outline">AI prototypes</a>
          </div>
        </div>
      </section>

      <main>
        <section id="work" className="band work-band">
          <p id="shipped-mark" className="shipped-mark">Shipped.</p>
          <div className="section-head">
            <h2 className="display-md">Portfolio &amp; strategy</h2>
            <p className="section-note">
              Inside Thermo Fisher and Dow, with everything a large company brings: finance, legal, operations, politics.
            </p>
          </div>
          <ol className="work-list">
            {cases.map((c) => (
              <li key={c.slug}>
                <a href={`/work/${c.slug}`} className="work-row">
                  <span className="work-company">
                    {c.company}
                    <span className="work-type">{c.type}</span>
                  </span>
                  <span className="work-main">
                    <span className="work-title">{c.title}</span>
                    <span className="work-line">{c.line}</span>
                  </span>
                  <span className="work-status">
                    {c.status}
                    <span className="work-cta">Read the story</span>
                  </span>
                </a>
              </li>
            ))}
          </ol>
        </section>

        <section id="product" className="band">
          <div className="section-head">
            <h2 className="display-md">Head of Product</h2>
            <p className="section-note">Feb – Nov 2026, at a health AI start-up.</p>
          </div>
          <a href={`/ai-apps/${productRole.slug}`} className="product-feature">
            <span className="product-feature-head">
              <span className="work-type">{productRole.subtitle}</span>
              <span className="product-feature-title">{productRole.title}</span>
              <span className="work-line">{productRole.description}</span>
            </span>
            <span className="product-feature-results">
              {productRole.results.deliverables.map((d) => (
                <span key={d.name} className="product-feature-result">
                  <span className="product-feature-value">{d.value}</span>
                  <span className="product-feature-label">{d.name}</span>
                </span>
              ))}
            </span>
            <span className="work-status product-feature-status">
              {productRole.status}
              <span className="work-cta">See my role and results</span>
            </span>
          </a>
        </section>

        <section id="independent" className="band has-ship">
          <div className="section-head">
            <h2 className="display-md">Prototyping with AI</h2>
            <p className="section-note">
              <strong>The environment changes. I still build.</strong> I started building with AI before it was easy, and
              since Gemini 3 in November 2025 I have spent my spare time learning to build prototypes and cheap test
              artifacts that validate assumptions before the big spend. Some I build just for the pleasure of it. Here
              are a few; there are more.
            </p>
          </div>
          <blockquote className="mcluhan">
            <p>“Our Age of Anxiety is, in great part, the result of trying to do today’s jobs with yesterday’s tools.”</p>
            <cite>Attributed to Marshall McLuhan</cite>
          </blockquote>
          <ShipCatch place="homepage" />
          <ol className="work-list">
            {prototypes.map((a) => (
              <li key={a.id}>
                <a href={`/ai-apps/${a.slug}`} className="work-row">
                  <span className="work-company">
                    AI prototype
                    <span className="work-type">{a.subtitle}</span>
                  </span>
                  <span className="work-main">
                    <span className="work-title">{a.title}</span>
                    <span className="work-line">{a.description}</span>
                  </span>
                  <span className="work-status">
                    {a.status}
                    <span className="work-cta">{a.url ? 'Try it' : 'Read more'}</span>
                  </span>
                </a>
              </li>
            ))}
          </ol>
          <p className="section-more"><a href="/ai-apps">Try them in the browser</a></p>
        </section>

        <section id="how" className="band">
          <div className="section-head section-head-stack">
            <h2 className="display-md">Building 0→1</h2>
            <p className="lead">
              <strong>{beyondProduct[0]}</strong> {beyondProduct[1]}
            </p>
          </div>
          <ol className="practices">
            {principles.map((p, i) => (
              <li key={p.title} className="practice">
                <span className="practice-num">{String(i + 1).padStart(2, '0')}</span>
                <h3 className="practice-title">{p.title}</h3>
                <p className="practice-text">
                  {p.text} <a href={p.href || `/work/${p.slug}`}>{p.label || caseTitle(p.slug)}</a>
                </p>
              </li>
            ))}
          </ol>
        </section>

        <ContactBand intro />
      </main>

      <SiteFooter />
      <ScrollLine />
    </>
  );
}
