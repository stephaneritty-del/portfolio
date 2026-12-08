import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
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
const DODGES = 2;         // it slips away twice, then lets itself be caught on the third try
const CATCH_WINDOW = 5000; // not caught within 5 s of that? it starts dodging again, from zero
const DODGE_GAP = 600;    // ms between two dodges, so one mouse movement can't use them all
const SPEED = 1.35;       // px per frame while cruising (25% faster than the first version)
const CALM = 0.75;        // slower once it has stopped dodging, so it can be caught
const DODGE = 8.75;       // speed of the hop away from the pointer
const TURN_MAX = 5000;    // it picks a new course after a random 0-5 s

// A small ship drifting through its section. Catch it and Cross Invasion opens full screen.
// `place` names where it flies (for analytics); `hint` adds the plain-text way in under it;
// `screen` lets it roam the whole visible screen instead of its own section.
export default function ShipCatch({ place = 'homepage', hint = true, screen = false }) {
  const area = useRef(null);
  const ship = useRef(null);

  // Drift around the section, bounce off its edges, dodge the pointer a couple of times
  useEffect(() => {
    const box = area.current, el = ship.current;
    if (!box || !el || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let x = 40, y = 40, vx = SPEED * 0.8, vy = SPEED * 0.6, dodges = 0, raf = 0, last = performance.now();
    let turnAt = last + Math.random() * TURN_MAX, lastDodge = 0, catchableSince = 0;
    const cruise = () => (dodges >= DODGES ? CALM : SPEED);
    const onMove = (e) => {
      const now = performance.now();
      if (dodges >= DODGES || e.pointerType !== 'mouse' || now - lastDodge < DODGE_GAP) return;
      const r = el.getBoundingClientRect();
      const dx = r.left + r.width / 2 - e.clientX, dy = r.top + r.height / 2 - e.clientY;
      const d = Math.hypot(dx, dy);
      if (d < 110) {                      // too close: dart away from the pointer
        vx = (dx / d) * DODGE; vy = (dy / d) * DODGE;
        // pinned near an edge? flee along it rather than into it
        const w = box.clientWidth - SIZE, h = box.clientHeight - SIZE * 0.75;
        if ((x < 60 && vx < 0) || (x > w - 60 && vx > 0)) vx = -vx;
        if ((y < 45 && vy < 0) || (y > h - 45 && vy > 0)) vy = -vy;
        dodges += 1; lastDodge = now;
        if (dodges === DODGES) catchableSince = now;
      }
    };
    const step = (now) => {
      const dt = Math.min(48, now - last) / 16; last = now;
      const w = box.clientWidth - SIZE, h = box.clientHeight - SIZE * 0.75;
      if (dodges >= DODGES && now - catchableSince > CATCH_WINDOW) dodges = 0;   // missed: start over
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

  return (
    <>
      <div className={`ship-area${screen ? ' ship-area-screen' : ''}`} ref={area}>
        <button type="button" className="ship-catch" ref={ship} onClick={() => { track('ship_caught', { place }); playGame(`flying ship, ${place}`); }} aria-label="Catch the ship to play Cross Invasion">
          <Ship />
        </button>
      </div>
      {hint && <p className="ship-hint">
        Catch the ship to play <strong>Cross Invasion</strong>, a game I built with my son. Or{' '}
        <button type="button" className="link-button" onClick={() => playGame(`hint link, ${place}`)}>just start it</button>.
      </p>}

    </>
  );
}

// A ship circling a link (the "AI prototypes" menu entry). It reverses course at random, every 0-5 s,
// and like the other ship it speeds away from the mouse three times before it can be caught.
export function OrbitShip({ place = 'menu' }) {
  const ship = useRef(null);
  useEffect(() => {
    const el = ship.current, link = el?.parentElement;
    if (!el || !link || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let a = Math.random() * Math.PI * 2, dir = 1, raf = 0, last = performance.now();
    let turnAt = last + Math.random() * TURN_MAX, boost = 0, dodges = 0, lastDodge = 0, catchableSince = 0;
    const onMove = (e) => {
      const now = performance.now();
      if (dodges >= DODGES || e.pointerType !== 'mouse' || now - lastDodge < DODGE_GAP) return;
      const r = el.getBoundingClientRect();
      if (Math.hypot(r.left + r.width / 2 - e.clientX, r.top + r.height / 2 - e.clientY) < 60) {
        boost = 9;                        // a burst of speed around the link
        dodges += 1; lastDodge = now;
        if (dodges === DODGES) catchableSince = now;
      }
    };
    const step = (now) => {
      const dt = Math.min(48, now - last) / 16; last = now;
      if (dodges >= DODGES && now - catchableSince > CATCH_WINDOW) dodges = 0;   // missed: start over
      if (now >= turnAt) { dir = -dir; turnAt = now + Math.random() * TURN_MAX; }
      const rx = link.offsetWidth / 2 + 16, ry = 22;          // an oval just outside the link text
      const pace = boost > 0.3 ? 1 + boost : dodges >= DODGES ? 0.5 : 1;   // burst, then slow and catchable after the third
      boost *= 0.9;
      a += dir * (SPEED / Math.max(rx, ry)) * pace * dt;
      const x = link.offsetWidth / 2 + Math.cos(a) * rx, y = link.offsetHeight / 2 + Math.sin(a) * ry;
      // nose along the direction of travel (the ship points up at 0deg)
      const heading = Math.atan2(Math.cos(a) * ry * dir, -Math.sin(a) * rx * dir) * 180 / Math.PI;
      el.style.transform = `translate(${x - 11}px, ${y - 8}px) rotate(${heading}deg)`;
      raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    window.addEventListener('pointermove', onMove);
    return () => { cancelAnimationFrame(raf); window.removeEventListener('pointermove', onMove); };
  }, []);
  return (
    <button type="button" className="orbit-ship" ref={ship} aria-label="Catch the ship to play Cross Invasion"
      onClick={(e) => { e.preventDefault(); e.stopPropagation(); track('ship_caught', { place }); playGame(`flying ship, ${place}`); }}>
      <Ship />
    </button>
  );
}

// The one game screen of the site. Any ship (or link) opens it with playGame().
const PLAY = 'cross-invasion:play';
export function playGame(from) {
  window.dispatchEvent(new CustomEvent(PLAY, { detail: { from } }));
}

export function GameOverlay() {
  const overlay = useRef(null);
  const openedAt = useRef(0);
  const wasFullscreen = useRef(false);
  const [playing, setPlaying] = useState(false);
  const [mounted, setMounted] = useState(false);

  const close = () => {
    if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
    setPlaying(false);
    track('game_closed', { app: 'Cross Invasion', seconds_played: Math.round((performance.now() - openedAt.current) / 1000) });
  };

  useEffect(() => {
    setMounted(true);
    const onPlay = (e) => {
      setPlaying(true);
      openedAt.current = performance.now();
      track('game_opened', { app: 'Cross Invasion', from: e.detail?.from });
      // Still inside the visitor's click, so full screen is allowed; iPhones refuse it and the overlay fills the screen instead
      try { overlay.current?.requestFullscreen?.({ navigationUI: 'hide' })?.catch(() => {}); } catch (err) { /* not supported */ }
    };
    window.addEventListener(PLAY, onPlay);
    return () => window.removeEventListener(PLAY, onPlay);
  }, []);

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

  if (!mounted) return null;   // browser only: the page is pre-rendered without it
  return createPortal(
    <div className="game-overlay" ref={overlay} hidden={!playing} role="dialog" aria-modal="true" aria-label="Cross Invasion">
      <div className="game-bar">
        <button type="button" onClick={close}><span aria-hidden="true">←</span> Back to Stephane's portfolio</button>
      </div>
      {playing && (
        <iframe src={game.url} title="Cross Invasion" allow="autoplay; fullscreen; accelerometer; gyroscope"
          onLoad={(e) => e.currentTarget.focus()} />
      )}
    </div>,
    document.body
  );
}
