import SiteHeader from '../components/SiteHeader.jsx';
import SiteFooter, { ContactBand } from '../components/SiteFooter.jsx';
import { apps } from '../content.js';

// One AI prototype per page: what it is, how to try it, how it was built, with its own live demo.
export default function AppPage({ slug }) {
  const index = apps.findIndex((a) => a.slug === slug);
  const app = apps[index];
  const next = apps[(index + 1) % apps.length];

  return (
    <>
      <SiteHeader className="page-header" />
      <main>
        <header className="case-hero">
          <p className="kicker"><a href="/ai-apps">AI prototypes</a> · {app.subtitle}</p>
          <h1 className="display-lg">{app.title}</h1>
          <dl className="case-meta">
            <div>
              <dt>Status</dt>
              <dd>{app.status}</dd>
            </div>
            {app.builtWith && (
              <div>
                <dt>Built with</dt>
                <dd>{app.builtWith}</dd>
              </div>
            )}
            <div>
              <dt>Topics</dt>
              <dd>{app.tags.join(' · ')}</dd>
            </div>
          </dl>
        </header>

        <div className={`app-page${app.url ? '' : ' app-page-solo'}`}>
          <article className="case-body prose">
            <p>{app.description}</p>
            {app.tip && <p className="app-tip">{app.tip}</p>}
            {app.url && (
              <p className="app-open">
                <a href={app.url} className="btn btn-accent" target="_blank" rel="noopener noreferrer" data-app-play>
                  Open {app.title} →
                </a>
              </p>
            )}

            {app.build && (
              <>
                <h2>How I built it</h2>
                {app.build.map((p) => <p key={p}>{p}</p>)}
              </>
            )}

            {app.learned && (
              <>
                <h2>What I learned</h2>
                {app.learned.map(([lesson, detail]) => (
                  <p key={lesson}><strong>{lesson}</strong> {detail}</p>
                ))}
              </>
            )}
          </article>

          {app.url && (
            <div className="app-demo">
              <div className="phone">
                <div className="phone-screen">
                  <iframe
                    src={app.url}
                    title={`${app.title} live demo`}
                    loading="lazy"
                    allow="camera; microphone; accelerometer; gyroscope; autoplay; fullscreen"
                  />
                </div>
              </div>
              <p className="app-demo-caption">
                Live: {app.title} · <a href={app.url} target="_blank" rel="noopener noreferrer" data-app-play>open on your phone</a>
              </p>
            </div>
          )}
        </div>

        <nav className="case-next" aria-label="Next AI prototype">
          <span className="kicker">Next prototype</span>
          <a href={`/ai-apps/${next.slug}`} className="display-md">
            {next.title} <span aria-hidden="true">→</span>
          </a>
        </nav>

        <ContactBand />
      </main>
      <SiteFooter />
    </>
  );
}
