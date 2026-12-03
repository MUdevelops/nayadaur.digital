import { useCallback, useEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import data from '../data/expansion.json'
import { prefersReducedMotion } from '../site.js'

const KEY = 'nd_expansion_offer'
const I = '/assets/images/expansion/'
const V = '?v=1'
const PAGE = '/services/international-expansion/'
const CONSULT = '/contact/'
const FOCUSABLE = 'a[href],button:not([disabled]),[tabindex]:not([tabindex="-1"])'

// Announcement shown once per browser session on the home page, only after the intro splash
// has finished (the splash signals this by removing `splash-on` from <html>). Nothing renders
// on the server or before it opens, so hydration and the splash itself are untouched.
export default function ExpansionOffer() {
  const { pathname } = useLocation()
  const [open, setOpen] = useState(false)
  const [leaving, setLeaving] = useState(false)
  const dialogRef = useRef(null)
  const returnFocus = useRef(null)
  const leaveTimer = useRef(0)

  // decide when to open
  useEffect(() => {
    if (pathname !== '/') return undefined
    try {
      if (sessionStorage.getItem(KEY)) return undefined
    } catch (e) {
      /* storage blocked: fall through and show once per page load */
    }
    const root = document.documentElement
    let timer = 0
    let observer = null
    let cancelled = false
    const show = () => {
      if (cancelled) return
      try {
        sessionStorage.setItem(KEY, '1')
      } catch (e) {
        /* ignore */
      }
      returnFocus.current = document.activeElement
      setOpen(true)
    }
    if (root.classList.contains('splash-on')) {
      observer = new MutationObserver(() => {
        if (root.classList.contains('splash-on')) return
        observer.disconnect()
        timer = window.setTimeout(show, 350)
      })
      observer.observe(root, { attributes: true, attributeFilter: ['class'] })
    } else {
      timer = window.setTimeout(show, 900)
    }
    return () => {
      cancelled = true
      if (observer) observer.disconnect()
      window.clearTimeout(timer)
    }
  }, [pathname])

  const close = useCallback((instant) => {
    if (instant || prefersReducedMotion()) {
      setOpen(false)
      setLeaving(false)
      return
    }
    setLeaving(true)
    window.clearTimeout(leaveTimer.current)
    leaveTimer.current = window.setTimeout(() => {
      setOpen(false)
      setLeaving(false)
    }, 480)
  }, [])

  const leaveForPage = () => {
    returnFocus.current = null // the new page takes focus itself
    close(true)
  }

  // while open: lock scroll, move focus in, Esc to close, keep Tab inside
  useEffect(() => {
    if (!open) return undefined
    const root = document.documentElement
    const el = dialogRef.current
    root.classList.add('xo-open')
    if (el) el.focus({ preventScroll: true })
    const onKey = (e) => {
      if (e.key === 'Escape') {
        close()
        return
      }
      if (e.key !== 'Tab' || !el) return
      const items = Array.from(el.querySelectorAll(FOCUSABLE)).filter((n) => n.offsetParent !== null)
      if (!items.length) return
      const first = items[0]
      const last = items[items.length - 1]
      if (e.shiftKey && (document.activeElement === first || document.activeElement === el)) {
        e.preventDefault()
        last.focus()
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault()
        first.focus()
      }
    }
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('keydown', onKey)
      window.clearTimeout(leaveTimer.current)
      root.classList.remove('xo-open')
      const back = returnFocus.current
      if (back && back.isConnected && typeof back.focus === 'function') back.focus({ preventScroll: true })
    }
  }, [open, close])

  if (!open) return null

  return (
    <div className={`xo${leaving ? ' is-leaving' : ''}`} onMouseDown={(e) => e.target === e.currentTarget && close()}>
      <div className="xo__bg" aria-hidden="true">
        <img src={`${I}xo-light.webp${V}`} alt="" decoding="async" />
        <span className="xo__orb xo__orb--a" />
        <span className="xo__orb xo__orb--b" />
      </div>
      <section
        className="xo__dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="xo-title"
        aria-describedby="xo-lead"
        tabIndex={-1}
        ref={dialogRef}
      >
        <button type="button" className="xo__close" aria-label="Close announcement" onClick={() => close()}>
          <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M6 6l12 12M18 6L6 18" /></svg>
        </button>

        <div className="xo__scroll">
          <div className="xo__banner">
            <img src={`${I}xo-world.webp${V}`} width="1916" height="821" alt="" decoding="async" />
            <p className="xo__eyebrow">New business division — now introducing</p>
          </div>

          <div className="xo__copy">
            <h2 id="xo-title" className="xo__title">
              <span>Expand Your Business Into Pakistan.</span>
              <span className="xo__grad">We’ll Build Your Local Operations.</span>
            </h2>
            <p id="xo-lead" className="xo__lead">
              Entering a new market shouldn’t mean dealing with unfamiliar regulations, infrastructure challenges,
              recruitment difficulties, and operational complexity. NayaDaur Digital helps international companies
              establish their business presence in Pakistan, from infrastructure and company setup coordination to
              recruitment, team management, and ongoing operations.
            </p>
          </div>

          <ul className="xo__grid" aria-label="International Expansion and Operations services">
            {data.services.map((s, i) => (
              <li key={s.id} style={{ '--i': i }}>
                <img src={`${I}xo-icon-${s.id}.webp${V}`} width="264" height="202" alt="" loading="lazy" decoding="async" />
                <span>{s.name}</span>
              </li>
            ))}
          </ul>

          <div className="xo__foot">
            <div className="xo__promise">
              <p className="xo__promise-line">Your Business. Your Assets. Your Revenue. <b>Our Local Management.</b></p>
              <p>
                Your company retains its ownership, assets, and business revenue. We provide the local execution and
                management services agreed upon in a formal contract.
              </p>
            </div>
            <p className="xo__note">
              All services are subject to legal eligibility, due diligence, project scope, client approval and a
              formal written agreement. Timelines and outcomes are not guaranteed.
            </p>
          </div>
        </div>

        <div className="xo__actions">
          <Link className="xo__btn xo__btn--primary" to={PAGE} onClick={leaveForPage}>
            Explore Expansion Services
            <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
          </Link>
          <Link className="xo__btn xo__btn--glass" to={CONSULT} onClick={leaveForPage}>
            Book a Consultation
          </Link>
          <button type="button" className="xo__skip" onClick={() => close()}>
            Continue to Website
          </button>
        </div>
      </section>
    </div>
  )
}
