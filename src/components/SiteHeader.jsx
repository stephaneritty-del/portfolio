import { CV_URL } from '../content.js';
import { OrbitShip, GameOverlay } from './ShipCatch.jsx';

// Used inside the homepage hero and at the top of every other page.
export default function SiteHeader({ className = '' }) {
  return (
    <header className={`site-header ${className}`}>
      <a href="/" className="site-name">Stephane Ritty</a>
      <nav className="site-nav" aria-label="Main">
        <a href="/#work">Corporate</a>
        <a href="/#product">Product</a>
        <span className="nav-orbit">
          <a href="/ai-apps">AI prototypes</a>
          <OrbitShip place="menu" />
        </span>
        <a href="/#contact">Contact</a>
        {CV_URL && (
          <a href={CV_URL} className="btn btn-outline btn-small">CV</a>
        )}
      </nav>
      <GameOverlay />
    </header>
  );
}
