import { useState } from 'react';
import SiteHeader from '../components/SiteHeader.jsx';
import SiteFooter, { ContactBand } from '../components/SiteFooter.jsx';
import { apps, prototypes, PRODUCT_SLUG } from '../content.js';

// The shape of a platform: the players side by side, the shared layers underneath them
function Block({ name, owned, built, challenge }) {
  return (
    <div className="arch-block">
      <h3>{name}</h3>
      <p><span>I owned</span> {owned}</p>
      {built && <p><span>I built</span> {built}</p>}
      <p><span>Challenge</span> {challenge}</p>
    </div>
  );
}

function Architecture({ players, layers, across, core }) {
  return (
    <figure className="arch" aria-label="How the platform fits together">
      <div className="arch-players">
        {players.map((p) => <Block key={p.name} {...p} />)}
      </div>
      {layers.map((l) => (
        <div key={l.name} className="arch-layer"><Block {...l} /></div>
      ))}
      <figcaption>
        <strong>{core}</strong> {across}
      </figcaption>
    </figure>
  );
}

// Results, one row per deliverable: what was delivered, then what it achieved (big number first)
function Results({ intro, deliverables }) {
  return (
    <div className="results">
      <p className="results-intro">{intro}</p>
      {deliverables.map((d) => (
        <div key={d.name} className="arch-layer result-row">
          <div className="arch-block">
            <h3>{d.name}</h3>
            <p><span>Delivered</span> {d.delivered}</p>
            <p><span>Result</span> <strong className="result-value">{d.value}</strong> {d.result}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

// The role diagram and the results each fit one screen, so they share it as two tabs
function PlatformTabs({ architecture, results }) {
  const [tab, setTab] = useState('role');
  const tabs = [['role', 'My role and the architecture'], ['results', 'Results']];
  return (
    <>
      <div className="tabs" role="tablist" aria-label="About this platform">
        {tabs.map(([id, label]) => (
          <button key={id} type="button" role="tab" id={`tab-${id}`} aria-selected={tab === id} aria-controls={`panel-${id}`} onClick={() => setTab(id)}>
            {label}
          </button>
        ))}
      </div>
      <div role="tabpanel" id="panel-role" aria-labelledby="tab-role" hidden={tab !== 'role'}>
        <Architecture {...architecture} />
      </div>
      <div role="tabpanel" id="panel-results" aria-labelledby="tab-results" hidden={tab !== 'results'}>
        <Results {...results} />
      </div>
    </>
  );
}

// One AI prototype per page, on a single screen: what it is and how it was built on the left,
// its own live demo in a phone frame on the right.
export default function AppPage({ slug }) {
  const app = apps.find((a) => a.slug === slug);
  const isRole = slug === PRODUCT_SLUG; // the Head of Product role: no prototype list around it
  const index = prototypes.findIndex((a) => a.slug === slug);
  const prev = isRole ? null : prototypes[index - 1]; // none before the first prototype
  const next = isRole ? null : prototypes[index + 1]; // none after the last

  return (
    <>
      <SiteHeader className="page-header" />
      <main>
        <section className={`app-screen${app.url ? '' : ' app-screen-solo'}${app.architecture ? ' app-screen-dense' : ''}`}>
          <div className="app-info">
            <p className="kicker">{isRole ? <a href="/#product">Head of Product</a> : <a href="/ai-apps">AI prototypes</a>} · {app.subtitle}</p>
            <h1 className="app-name">{app.title}</h1>
            <dl className="case-meta app-meta">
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

            <div className="app-story">
              <p className="app-lead">{app.description}</p>
              {app.tip && <p className="app-tip">{app.tip}</p>}

              {app.architecture && (app.results
                ? <PlatformTabs architecture={app.architecture} results={app.results} />
                : <Architecture {...app.architecture} />)}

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
            </div>

            <div className="app-actions">
              {app.url && (
                <a href={app.url} className="btn btn-accent" target="_blank" rel="noopener noreferrer" data-app-play>
                  Open {app.title} →
                </a>
              )}
              <nav className="app-nav" aria-label="Other AI prototypes">
                {prev && (
                  <a href={`/ai-apps/${prev.slug}`}>
                    <span aria-hidden="true">←</span> Previous: {prev.title}
                  </a>
                )}
                {next && (
                  <a href={`/ai-apps/${next.slug}`}>
                    Next: {next.title} <span aria-hidden="true">→</span>
                  </a>
                )}
              </nav>
            </div>
          </div>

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
        </section>

        <ContactBand />
      </main>
      <SiteFooter />
    </>
  );
}
