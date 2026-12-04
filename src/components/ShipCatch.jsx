import { useEffect, useRef, useState } from 'react';
import { apps } from '../content.js';
import { track } from '../analytics.js';

// The player's ship from Cross Invasion, drawn from the game's own definition (js/01-formes.js):
// five "++" pieces, two cannons in front and three pieces behind, alternating white and light grey.
const PV = ['.#.', '###', '.#.', '###', '.#.'];
const PH = ['.#.#.', '#####', '.#.#.'];
const BASE = [
  { sh: PV, x: 1, y: 0 }, { sh: PV, x: 7, y: 0 },
  { sh: PH, x: 0, y: 4 }, { sh: PV, x: 4, y: 3 }, { sh: PH, x: 6, y: 4 }
];
const CELLS = BASE.flatMap((p, i) =>
  p.sh.flatMap((row, r) => [...row].map((ch, c) => (ch === '#' ? [p.x + c, p.y + r, i % 2 ? '#cfcfcf' : '#fff'] : null)))
).filter(Boolean);

export function Ship() {
  return (
    <svg viewBox="0 0 11 8" shapeRendering="crispEdges" aria-hidden="true">
      {CELLS.map(([x, y, fill]) => <rect key={`${x},${y}`} x={x} y={y} width="1" height="1" fill={fill} />)}
    </svg>
  );
}

const game = apps.find((a) => a.slug === 'cross-invasion');
const SIZE = 56;          // ship width in px
const DODGES = 2;         // it slips away this many times, then lets itself be caught
const SPEED = 1.35;       // px per frame while cruising (25% faster than the first version)
const CALM = 0.75;        // slower once it has stopped dodging, so it can be caught
const DODGE = 8.75;       // speed of the hop away from the pointer
const TURN_MAX = 5000;    // it picks a new course after a random 0-5 s

// A small ship drifting through its section. Catch it and Cross Invasion opens full screen.
// `place` names where it flies (for analytics); `hint` adds the plain-text way in under it.
export default function ShipCatch({ place = 'homepage', hint = true }) {
  const area = useRef(null);
  const ship = useRef(null);
  const overlay = useRef(null);
  const openedAt = useRef(0);
  const wasFullscreen = useRef(false);
  const [playing, setPlaying] = useState(false);

  // Drift around the section, bounce off its edges, dodge the pointer a couple of times
  useEffect(() => {
    const box = area.current, el = ship.current;
    if (!box || !el || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let x = 40, y = 40, vx = SPEED * 0.8, vy = SPEED * 0.6, dodges = 0, raf = 0, last = performance.now();
    let turnAt = last + Math.random() * TURN_MAX;
    const cruise = () => (dodges >= DODGES ? CALM : SPEED);
    const onMove = (e) => {
      if (dodges >= DODGES || e.pointerType !== 'mouse') return;
      const r = el.getBoundingClientRect();
      const dx = r.left + r.width / 2 - e.clientX, dy = r.top + r.height / 2 - e.clientY;
      const d = Math.hypot(dx, dy);
      if (d < 110) {                      // too close: dart away from the pointer
        vx = (dx / d) * DODGE; vy = (dy / d) * DODGE;
        dodges += 1;
      }
    };
    const step = (now) => {
      const dt = Math.min(48, now - last) / 16; last = now;
      const w = box.clientWidth - SIZE, h = box.clientHeight - SIZE * 0.75;
      if (now >= turnAt) {                // new random course, same speed
        const angle = Math.random() * Math.PI * 2, s = Math.max(cruise(), Math.hypot(vx, vy));
        vx = Math.cos(angle) * s; vy = Math.sin(angle) * s;
        turnAt = now + Math.random() * TURN_MAX;
      }
      x += vx * dt; y += vy * dt;
      if (x < 0 || x > w) { vx = -vx; x = Math.max(0, Math.min(w, x)); }
      if (y < 0 || y > h) { vy = -vy; y = Math.max(0, Math.min(h, y)); }
      if (Math.hypot(vx, vy) > cruise()) { vx *= 0.92; vy *= 0.92; }   // calm down after a dodge
      el.style.transform = `translate(${x}px, ${y}px) rotate(${Math.max(-20, Math.min(20, vx * 6))}deg)`;
      raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    window.addEventListener('pointermove', onMove);
    return () => { cancelAnimationFrame(raf); window.removeEventListener('pointermove', onMove); };
  }, []);

  const open = (from) => {
    setPlaying(true);
    openedAt.current = performance.now();
    track('game_opened', { app: 'Cross Invasion', from });
    // Full screen has to be asked for inside the click itself; iPhones do not allow it, so the overlay still fills the screen
    const el = overlay.current;
    try { el?.requestFullscreen?.({ navigationUI: 'hide' })?.catch(() => {}); } catch (e) { /* not supported */ }
  };
  const close = () => {
    if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
    setPlaying(false);
    track('game_closed', { app: 'Cross Invasion', seconds_played: Math.round((performance.now() - openedAt.current) / 1000) });
  };

  useEffect(() => {
    if (!playing) return;
    document.body.style.overflow = 'hidden';
    const onKey = (e) => { if (e.key === 'Escape' && !document.fullscreenElement) close(); };
    // Leaving full screen (Esc, back gesture) closes the game too
    const onFs = () => {
      if (document.fullscreenElement) wasFullscreen.current = true;
      else if (wasFullscreen.current) { wasFullscreen.current = false; close(); }
    };
    window.addEventListener('keydown', onKey);
    document.addEventListener('fullscreenchange', onFs);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
      document.removeEventListener('fullscreenchange', onFs);
    };
  }, [playing]);

  return (
    <>
      <div className="ship-area" ref={area} aria-hidden={playing}>
        <button type="button" className="ship-catch" ref={ship} onClick={() => { track('ship_caught', { place }); open(`flying ship, ${place}`); }} aria-label="Catch the ship to play Cross Invasion">
          <Ship />
        </button>
      </div>
      {hint && <p className="ship-hint">
        Catch the ship to play <strong>Cross Invasion</strong>, a game I built with my son. Or{' '}
        <button type="button" className="link-button" onClick={() => open(`hint link, ${place}`)}>just start it</button>.
      </p>}

      <div className="game-overlay" ref={overlay} hidden={!playing} role="dialog" aria-modal="true" aria-label="Cross Invasion">
        <div className="game-bar">
          <button type="button" onClick={close}><span aria-hidden="true">←</span> Back to Stephane's portfolio</button>
        </div>
        {playing && (
          <iframe
            src={game.url}
            title="Cross Invasion"
            allow="autoplay; fullscreen; accelerometer; gyroscope"
            onLoad={(e) => e.currentTarget.focus()}
          />
        )}
      </div>
    </>
  );
}
