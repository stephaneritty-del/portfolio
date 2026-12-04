import React from 'react'
import ReactDOM from 'react-dom/client'
import { matchRoute } from './routes.jsx'
import { inject } from '@vercel/analytics'
import { startTracking, connectPostHog } from './analytics.js'
import './styles.css'

const container = document.getElementById('root')
const route = matchRoute(window.location.pathname)
const app = <React.StrictMode>{route.render()}</React.StrictMode>

// In production every page is pre-rendered at build time (see prerender.js),
// so React attaches to the existing markup. In `npm run dev` it's empty.
if (container.hasChildNodes()) {
  ReactDOM.hydrateRoot(container, app)
} else {
  ReactDOM.createRoot(container).render(app)
}

// The owner's own visits are not counted: opening any page with ?me=1 marks this browser as the owner's
// (one flag on the owner's own device; visitors never get it), ?me=0 removes the mark.
const OWNER_KEY = 'sr-owner'
function isOwner() {
  try {
    // ?me=1, and also /me=1 (the "?" is easy to forget when typing it on a phone)
    const typed = window.location.pathname.match(/^\/\??me=([01])\/?$/)
    const me = typed ? typed[1] : new URLSearchParams(window.location.search).get('me')
    if (me === '1' || me === '0') {
      if (me === '1') localStorage.setItem(OWNER_KEY, '1')
      else localStorage.removeItem(OWNER_KEY)
      const url = new URL(window.location.href)
      url.searchParams.delete('me')
      if (typed) window.location.replace('/')   // /me=1 is not a page: go to the homepage once marked
      else history.replaceState(null, '', url.pathname + url.search + url.hash)
      showOwnerNote(me === '1' ? 'Your visits on this browser are no longer counted.' : 'Your visits on this browser are counted again.')
    }
    return localStorage.getItem(OWNER_KEY) === '1'
  } catch (e) {
    return false
  }
}
function showOwnerNote(text) {
  const note = document.createElement('div')
  note.className = 'owner-note'
  note.setAttribute('role', 'status')
  note.textContent = text
  document.body.appendChild(note)
  setTimeout(() => note.remove(), 5000)
}
const OWNER = isOwner()

// Cookieless page-view counting (no consent banner needed)
if (!OWNER) inject()

// PostHog product analytics, also cookieless: nothing is stored on the visitor's device. PostHog recognizes a visit
// on its servers from an anonymous hash that changes every day, so journeys across pages still connect.
// The project key is public by design; Vercel's VITE_POSTHOG_KEY / VITE_POSTHOG_HOST can override it.
const POSTHOG_KEY = import.meta.env.VITE_POSTHOG_KEY || 'phc_yX7Q9rPy6MV7ZR274L4Vde3XwTWBYHEzvK3berM46Fug'
if (POSTHOG_KEY && !OWNER) {
  startTracking()
  // Loaded separately so it never slows down the page itself
  import('posthog-js').then(({ default: posthog }) => {
    posthog.init(POSTHOG_KEY, {
      // Sent through our own subdomain (PostHog managed reverse proxy) so ad blockers don't drop visits
      api_host: import.meta.env.VITE_POSTHOG_HOST || 'https://e.stephaneritty.com',
      ui_host: 'https://eu.posthog.com',
      cookieless_mode: 'always',
      // Screen recordings would break the footer's "no personal data" promise
      disable_session_recording: true
    })
    connectPostHog(posthog)
  })
}
