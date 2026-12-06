import {
  AREAS,
  FAQS,
  GOOGLE_REVIEWS_URL,
  PHONE_DISPLAY,
  PHONE_LINK,
  SERVICES,
  TRUST_POINTS,
} from "./content";

export default function App() {
  return (
    <div className="page">

      <header className="hero" id="top">
        <nav className="nav">
          <span className="brand" aria-label="X91 Plumbing">
            <img src="/logo.png" alt="X91 Plumbing logo" width="622" height="390" />
          </span>
          <div className="nav-links">
            <a href="#services">Services</a>
            <a href="#areas">Areas</a>
            {GOOGLE_REVIEWS_URL && <a href="#reviews">Reviews</a>}
            <a href="#faqs">FAQs</a>
            <a href="#contact">Contact</a>
          </div>
        </nav>

        <div className="hero-content">
          <p className="eyebrow">
            Available 24/7 • Emergency &amp; general plumbing
          </p>
          <h1>24/7 Emergency Plumber in Waterford</h1>
          <p className="hero-subtitle">
            Burst pipe? Leak? No hot water? Get a local 24/7 emergency plumber
            in Waterford on site fast, day or night. We also handle general
            plumbing jobs like toilet replacements and bathroom upgrades.
          </p>
          <div className="hero-cta">
            <a className="btn btn-primary" href={`tel:${PHONE_LINK}`}>
              Call Now: {PHONE_DISPLAY}
            </a>
          </div>
          <div className="hero-trust">
            {TRUST_POINTS.map((point) => (
              <span key={point} className="trust-pill">
                {point}
              </span>
            ))}
          </div>
          <div className="response-card">
            <div>
              <p className="response-title">Typical response</p>
              <p className="response-time">Within 60 minutes</p>
            </div>
          </div>
        </div>
      </header>

      <main>
        <section className="section services-section" id="services">
          <div className="section-header">
            <h2>Emergency plumbing services</h2>
            <p>
              We specialise in urgent call-outs and fast fixes. If it’s leaking,
              overflowing, or broken, we can help.
            </p>
            <p>
              Need non-emergency work? We also take on general plumbing jobs,
              replacements, and maintenance across Waterford.
            </p>
          </div>
          <div className="grid service-grid">
            {SERVICES.map((service) => (
              <div key={service.title} className="card">
                <h3>{service.title}</h3>
                <p>{service.description}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="section highlight" id="areas">
          <div className="section-header">
            <h2>Areas we cover</h2>
            <p>
              We serve Waterford City and nearby towns, with fast dispatch for
              emergency plumbing needs.
            </p>
          </div>
          <div className="pill-list">
            {AREAS.map((area) => (
              <span key={area} className="pill">
                {area}
              </span>
            ))}
          </div>
          <p className="areas-summary">
            Service areas include Waterford City, Tramore, Dungarvan, Dunmore
            East, Ferrybank, Passage East, Portlaw, Kilmacthomas and Mullinavat,
            plus nearby villages.
          </p>
        </section>

        <section className="section" id="why-us">
          <div className="section-header">
            <h2>Why choose us?</h2>
          </div>
          <div className="grid">
            <div className="card">
              <h3>24/7 emergency response</h3>
              <p>We’re available day and night for urgent plumbing issues.</p>
            </div>
            <div className="card">
              <h3>Local Waterford plumber</h3>
              <p>
                We know the area and can reach you quickly when you need us most.
              </p>
            </div>
            <div className="card">
              <h3>Clear, honest pricing</h3>
              <p>
                Upfront quotes and transparent work—no hidden surprises.
              </p>
            </div>
          </div>
        </section>

        {GOOGLE_REVIEWS_URL && (
        <section className="section" id="reviews">
          <div className="section-header">
            <h2>Customer reviews</h2>
            <p>
              Reviews help local customers find a trusted emergency plumber in
              Waterford. See our latest feedback and share your experience.
            </p>
          </div>
          <div className="review-cta">
            <div>
              <h3>Read our Google reviews</h3>
              <p>
                Check recent ratings and testimonials for our 24/7 plumbing
                call-out service in Waterford.
              </p>
            </div>
            <a
              className="btn btn-primary"
              href={GOOGLE_REVIEWS_URL}
              target="_blank"
              rel="noreferrer"
            >
              View Google Reviews
            </a>
          </div>
        </section>
        )}

        <section className="section highlight" id="faqs">
          <div className="section-header">
            <h2>Emergency plumbing FAQ</h2>
            <p>
              Quick answers to common questions about Waterford emergency
              plumbing call-outs.
            </p>
          </div>
          <div className="faq-list">
            {FAQS.map((item) => (
              <details key={item.question} className="faq-item">
                <summary>{item.question}</summary>
                <p>{item.answer}</p>
              </details>
            ))}
          </div>
        </section>

        <section className="section contact" id="contact">
          <div className="section-header">
            <h2>Contact us</h2>
            <p>
              For urgent issues or to book a job, call us any time, day or
              night.
            </p>
          </div>
          <div className="contact-grid">
            <div className="contact-card">
              <h3>Call us 24/7</h3>
              <p className="contact-phone">
                <a href={`tel:${PHONE_LINK}`}>{PHONE_DISPLAY}</a>
              </p>
              <div className="contact-details">
                <p>Service area: Waterford &amp; surrounding towns</p>
                <p>Availability: 24/7 call-outs</p>
                <p>Typical response: within 60 minutes</p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div>
          <p>X91 Plumbing • Emergency &amp; General Plumber • Waterford</p>
          <p>
            Call <a href={`tel:${PHONE_LINK}`}>{PHONE_DISPLAY}</a> • Open 24
            hours, 7 days
          </p>
          <p>Serving Waterford City and surrounding towns, County Waterford</p>
          <p>© {new Date().getFullYear()} X91 Plumbing</p>
        </div>
      </footer>

      <a className="sticky-call" href={`tel:${PHONE_LINK}`}>
        Call Now • 24/7 Emergency
      </a>
    </div>
  );
}

