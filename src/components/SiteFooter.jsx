import { EMAIL, LINKEDIN } from '../content.js';

// The closing block of every page. On the homepage (`intro`) it also says who you are about to contact.
export function ContactBand({ intro = false }) {
  return (
    <section id="contact" className={`contact-band${intro ? ' has-intro' : ''}`}>
      <div className="contact-text">
        <h2 className="display-md">Let’s talk</h2>
        {intro && (
          <div className="background-text">
            <p className="background-open">The titles changed. The work didn’t.</p>
            <p>
              Product director, program lead, product owner, portfolio lead, and most recently Head of Product for an
              AI-native health platform, built around an LLM companion and agentic orchestration. 15+ years building in small and large
              companies, from Thermo Fisher and Dow to my own AI products.
            </p>
            <p className="rugby">
              Like a rugby forward, I put my head where most people wouldn’t put their hands, so the team can move forward.
            </p>
          </div>
        )}
        <p className="lead">Email is the fastest way to reach me.</p>
      </div>
      <div className="button-row">
        <a href={`mailto:${EMAIL}`} className="btn btn-accent">{EMAIL}</a>
        <a href={LINKEDIN} className="btn btn-outline" target="_blank" rel="noopener noreferrer">LinkedIn</a>
      </div>
    </section>
  );
}

export default function SiteFooter() {
  return (
    <>
      <footer className="site-footer">
        <p suppressHydrationWarning>© {new Date().getFullYear()} Stephane Ritty</p>
        <nav aria-label="Footer">
          <a href={LINKEDIN} target="_blank" rel="noopener noreferrer">LinkedIn</a>
          <a href={`mailto:${EMAIL}`}>Email</a>
          <a href="/ai-apps">AI prototypes</a>
        </nav>
        <p className="footer-note">
          Visits are counted anonymously with Vercel Web Analytics and PostHog. Visitors in Switzerland and the US get one
          analytics cookie from this site; everyone else gets none. No personal data, no cross-site tracking.{' '}
          <a href="/?me=1">Don't count my visits</a>.
        </p>
      </footer>
    </>
  );
}
