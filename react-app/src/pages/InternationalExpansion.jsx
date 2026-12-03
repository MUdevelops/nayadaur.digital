import { Link } from 'react-router-dom'
import data from '../data/expansion.json'
import { waLink } from '../site.js'

const I = '/assets/images/expansion/'
const V = '?v=1'
const CONSULT = '/contact/'
const WA = waLink('Assalam o Alaikum NayaDaur Digital! Mujhe International Expansion & Operations service ke baare mein consultation chahiye. Meherbani kar ke rabta karein.')

export default function InternationalExpansion() {
  return (
    <>
      <section className="phero xp-hero">
        <div className="container phero__row">
          <nav className="crumbs" aria-label="Breadcrumb">
            <ol>
              <li><Link to="/">Home</Link></li>
              <li><Link to="/services/">Services</Link></li>
              <li aria-current="page">International Expansion &amp; Operations</li>
            </ol>
          </nav>
          <span className="soon soon--inline rv">New business division</span>
          <h1 className="rv">International Expansion &amp; Operations in Pakistan</h1>
          <p className="phero__lead rv" style={{ '--i': '1' }}>
            We help successful international businesses establish and manage their presence in Pakistan, with an
            end-to-end local execution and operations management service, delivered under a formal contract.
          </p>
          <p className="actions rv" style={{ '--i': '2' }}>
            <Link className="btn" to={CONSULT}>Book a Consultation</Link>
            <a className="btn btn--line" href="#services">See the 9 services</a>
          </p>
          <figure className="phero__img rv" style={{ '--i': '2' }}>
            <img src={`${I}xo-globe.webp${V}`} width="1600" height="897" alt="Glowing network lines linking world regions to Pakistan on a globe" decoding="async" />
          </figure>
        </div>
      </section>

      <section className="section section--tint" id="services" aria-labelledby="xp-t">
        <div className="container">
          <div className="sec-head rv">
            <span className="eyebrow">What we coordinate and manage</span>
            <h2 id="xp-t">Nine services, one local partner</h2>
            <p>Use them together as a full market-entry programme, or pick the parts you need. Every engagement is scoped and agreed in writing first.</p>
          </div>
          <div className="grid grid--3">
            {data.services.map((s, i) => (
              <article className="card xp-card rv" style={{ '--i': String(i % 3) }} key={s.id}>
                <img className="xp-card__ic" src={`${I}xo-icon-${s.id}.webp${V}`} width="264" height="202" alt="" loading="lazy" decoding="async" />
                <h3>{s.name}</h3>
                <p>{s.detail}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--dark section--pattern on-dark" id="how" aria-labelledby="how-t">
        <div className="container">
          <div className="sec-head rv">
            <span className="eyebrow eyebrow--l">How an engagement works</span>
            <h2 id="how-t">Clear scope before any work starts</h2>
            <p>We would rather agree the details first than promise things that depend on authorities, markets and your approvals.</p>
          </div>
          <ol className="steps steps--4">
            <li className="rv"><b>Consultation</b><span>We learn your goals, structure and the roles you need.</span></li>
            <li className="rv" style={{ '--i': '1' }}><b>Due diligence</b><span>We check eligibility, requirements and what is realistic.</span></li>
            <li className="rv" style={{ '--i': '2' }}><b>Formal agreement</b><span>Scope, fees, duration and responsibilities go into a written contract.</span></li>
            <li className="rv" style={{ '--i': '3' }}><b>Local execution</b><span>We run the agreed work and report to you regularly.</span></li>
          </ol>
        </div>
      </section>

      <section className="section" aria-labelledby="promise-t">
        <div className="container">
          <div className="xp-promise rv">
            <img src={`${I}xo-promise.webp${V}`} width="1400" height="589" alt="" loading="lazy" decoding="async" />
            <div>
              <span className="eyebrow">Our brand promise</span>
              <h2 id="promise-t">Your Business. Your Assets. Your Revenue. Our Local Management.</h2>
              <p>Your company retains its ownership, assets, and business revenue. We provide the local execution and management services agreed upon in a formal contract.</p>
            </div>
          </div>
          <figure className="legal-banner rv">
            <img src={`${I}xo-office.webp${V}`} width="1536" height="1024" alt="Isometric illustration of a modern glass office building with workspaces and a server room" loading="lazy" decoding="async" />
          </figure>
        </div>
      </section>

      <section className="section section--tint" aria-labelledby="know-t">
        <div className="container container--narrow">
          <div className="sec-head rv"><h2 id="know-t">What to know before you start</h2></div>
          <ul className="xp-know rv">
            <li>Services are subject to legal eligibility, due diligence, project scope, client approval and a formal written agreement.</li>
            <li>We do not promise company registration within a fixed number of days.</li>
            <li>We do not guarantee property acquisition, or approval of any registration or trademark. Authorities and owners decide.</li>
            <li>Management is for the term in your contract. It is not unlimited or unconditional.</li>
          </ul>
        </div>
      </section>

      <section className="section" id="faq" aria-labelledby="faq-t">
        <div className="container container--narrow">
          <div className="sec-head rv"><h2 id="faq-t">Questions about International Expansion</h2></div>
          <div className="faq">
            {data.faq.map(([q, a]) => (
              <details key={q}>
                <summary>{q}</summary>
                <p>{a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="cta-band on-dark" aria-labelledby="cta-t">
        <div className="container">
          <div className="cta-band__box rv">
            <div>
              <h2 id="cta-t">Planning to enter the Pakistan market?</h2>
              <p>Book a consultation. We will discuss your goals and tell you honestly what is feasible.</p>
            </div>
            <p className="actions">
              <Link className="btn btn--lime" to={CONSULT}>Book a Consultation</Link>
              <a className="btn btn--ghost" href={WA} target="_blank" rel="noopener">
                <svg className="ic" aria-hidden="true" focusable="false"><use href="#i-wa" /></svg>WhatsApp us
              </a>
            </p>
          </div>
        </div>
      </section>
    </>
  )
}
