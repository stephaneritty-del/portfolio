import SiteHeader from '../components/SiteHeader.jsx';
import SiteFooter, { ContactBand } from '../components/SiteFooter.jsx';
import { prototypes as apps } from '../content.js';
import ShipCatch from '../components/ShipCatch.jsx';

// The list of AI prototypes; each card opens that prototype's own page (AppPage).
export default function AppsPage() {
  return (
    <>
      <SiteHeader className="page-header" />
      <main>
        <header className="case-hero">
          <p className="kicker">Prototyping with AI</p>
          <h1 className="display-lg">The environment changes. <em>I still build.</em></h1>
          <p className="lead">
            I started building with AI before it was easy. Since Gemini 3 in November 2025, I have spent my spare time
            learning to build prototypes and cheap test artifacts that validate assumptions before the big spend, and
            some just for the pleasure of it. Most are prototypes, and these are only a few. Open one to try it on your
            phone or desktop.
          </p>
        </header>

        <section className="band">
          {/* Flies across the visible screen, so it stays in view while the visitor scrolls the list */}
          <ShipCatch place="ai prototypes page" screen />
          <ol className="work-list">
            {apps.map((a) => (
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
        </section>

        <ContactBand />
      </main>
      <SiteFooter />
    </>
  );
}
