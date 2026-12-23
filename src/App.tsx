import { useEffect, useState, type FormEvent } from 'react';
import { PROCESS_STEPS, SERVICES } from './data/services';

type Theme = 'dark' | 'light';

export function App() {
  const [theme, setTheme] = useState<Theme>('dark');
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const [selectedServices, setSelectedServices] = useState<string[]>([
    'Facebook & Google Ads',
  ]);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [website, setWebsite] = useState('');
  const [notes, setNotes] = useState('');
  const [snackbarMessage, setSnackbarMessage] = useState<string | null>(null);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!snackbarMessage) return;
    const timer = window.setTimeout(() => setSnackbarMessage(null), 5000);
    return () => window.clearTimeout(timer);
  }, [snackbarMessage]);

  const toggleService = (label: string) => {
    setSelectedServices((prev) =>
      prev.includes(label) ? prev.filter((item) => item !== label) : [...prev, label],
    );
  };

  const handleSelectServiceAndScroll = (label: string) => {
    setSelectedServices((prev) => (prev.includes(label) ? prev : [...prev, label]));
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) {
      setSnackbarMessage('Please enter your name and email address.');
      return;
    }
    const chosen =
      selectedServices.length > 0 ? selectedServices.join(', ') : 'General Inquiry';
    setSnackbarMessage(
      `Thanks ${name.trim()}! Request received for ${chosen}. We will reply to ${email.trim()}.`,
    );
    setName('');
    setEmail('');
    setWebsite('');
    setNotes('');
  };

  return (
    <>
      {/* Material 3 Top App Bar */}
      <header className={`m3-top-app-bar ${scrolled ? 'scrolled' : ''}`}>
        <div className="container top-bar-inner">
          <a href="#top" className="brand-link">
            <img src="/logo.jpg" alt="DevOps Creative logo" className="brand-avatar" />
            <div>
              <span className="brand-name">DevOps Creative</span>
              <span className="brand-domain">devopscreative.com</span>
            </div>
          </a>

          <nav className="nav-links" aria-label="Primary navigation">
            <a href="#services" className="nav-link">
              Services
            </a>
            <a href="#process" className="nav-link">
              Process
            </a>
            <a href="#why-us" className="nav-link">
              Why Us
            </a>
            <a href="#contact" className="nav-link">
              Contact
            </a>
          </nav>

          <div className="top-bar-actions">
            <button
              type="button"
              className="m3-icon-btn"
              onClick={() => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))}
              aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
              title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
            >
              <span className="material-symbols-outlined">
                {theme === 'dark' ? 'light_mode' : 'dark_mode'}
              </span>
            </button>

            <a href="#contact" className="m3-btn m3-btn-filled m3-btn-sm desktop-cta">
              Free Growth Audit
            </a>

            <button
              type="button"
              className="m3-icon-btn mobile-menu-btn"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label="Toggle navigation menu"
              aria-expanded={mobileMenuOpen}
            >
              <span className="material-symbols-outlined">
                {mobileMenuOpen ? 'close' : 'menu'}
              </span>
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        <div className={`mobile-drawer ${mobileMenuOpen ? 'open' : ''}`}>
          <a
            href="#services"
            className="nav-link"
            onClick={() => setMobileMenuOpen(false)}
          >
            Services
          </a>
          <a
            href="#process"
            className="nav-link"
            onClick={() => setMobileMenuOpen(false)}
          >
            Process
          </a>
          <a
            href="#why-us"
            className="nav-link"
            onClick={() => setMobileMenuOpen(false)}
          >
            Why Us
          </a>
          <a
            href="#contact"
            className="m3-btn m3-btn-filled m3-btn-sm"
            onClick={() => setMobileMenuOpen(false)}
          >
            Free Growth Audit
          </a>
        </div>
      </header>

      <main id="top">
        {/* Hero Section */}
        <section className="hero-section">
          <div className="hero-glow" aria-hidden="true" />
          <div className="container hero-grid">
            <div>
              <span className="m3-eyebrow-pill">
                <span className="material-symbols-outlined" style={{ fontSize: 18 }}>
                  bolt
                </span>
                Performance Marketing + Modern Web Engineering
              </span>

              <h1 className="hero-title">
                Turn Clicks Into Customers With{' '}
                <span className="gradient-text">Data &amp; Creative</span>
              </h1>

              <p className="hero-subtitle">
                DevOps Creative helps ambitious brands scale with high-ROI Facebook &amp;
                Google Ads, bullet-proof Google Analytics (GA4) tracking, and fast,
                conversion-focused websites.
              </p>

              <div className="hero-cta-row">
                <a href="#contact" className="m3-btn m3-btn-filled">
                  <span>Start Your Project</span>
                  <span className="material-symbols-outlined" style={{ fontSize: 20 }}>
                    arrow_forward
                  </span>
                </a>
                <a href="#services" className="m3-btn m3-btn-tonal">
                  <span>Explore Services</span>
                </a>
              </div>

              <div className="hero-metrics">
                <div className="metric-tile">
                  <div className="metric-value">Meta + Google</div>
                  <div className="metric-label">Full-Funnel Paid Acquisition</div>
                </div>
                <div className="metric-tile">
                  <div className="metric-value">100% GA4</div>
                  <div className="metric-label">Verified Conversion Tracking</div>
                </div>
                <div className="metric-tile">
                  <div className="metric-value">99+ Speed</div>
                  <div className="metric-label">React + Firebase Edge Hosting</div>
                </div>
              </div>
            </div>

            <div className="hero-showcase-card">
              <div className="hero-logo-frame">
                <img
                  src="/logo.jpg"
                  alt="DevOps Creative Infinity Brand Mark"
                  className="hero-logo-img"
                />
              </div>
              <div className="showcase-caption">
                <div>
                  <div style={{ fontWeight: 700, fontSize: '0.95rem' }}>
                    Where Engineering Meets Creative
                  </div>
                  <div
                    style={{
                      fontSize: '0.8rem',
                      color: 'var(--md-sys-color-on-surface-variant)',
                    }}
                  >
                    Ads • Analytics • Web Development
                  </div>
                </div>
                <span
                  className="material-symbols-outlined"
                  style={{ color: 'var(--md-sys-color-primary)' }}
                >
                  verified
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* Services Section */}
        <section id="services" className="section section-tonal">
          <div className="container">
            <div className="section-header">
              <span className="m3-eyebrow-pill">
                <span className="material-symbols-outlined" style={{ fontSize: 18 }}>
                  layers
                </span>
                Our Services
              </span>
              <h2 className="section-title">
                Three Connected Pillars for Predictable Growth
              </h2>
              <p className="section-desc">
                Great ads fail without accurate tracking, and great tracking means
                nothing if your website doesn&apos;t convert. We unify all three under one
                roof.
              </p>
            </div>

            <div className="services-grid">
              {SERVICES.map((service) => (
                <article key={service.id} className="m3-card">
                  <div className={`service-icon-badge ${service.badgeClass}`}>
                    <span className="material-symbols-outlined" style={{ fontSize: 28 }}>
                      {service.icon}
                    </span>
                  </div>
                  <h3 className="service-title">{service.title}</h3>
                  <p className="service-desc">{service.summary}</p>
                  <ul className="service-list">
                    {service.deliverables.map((item) => (
                      <li key={item}>
                        <span className="material-symbols-outlined">check_circle</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                  <button
                    type="button"
                    className="m3-btn m3-btn-outlined m3-btn-sm"
                    onClick={() => handleSelectServiceAndScroll(service.chipLabel)}
                  >
                    <span>Request {service.chipLabel}</span>
                    <span className="material-symbols-outlined" style={{ fontSize: 18 }}>
                      north_east
                    </span>
                  </button>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Process Section */}
        <section id="process" className="section">
          <div className="container">
            <div className="section-header">
              <span className="m3-eyebrow-pill">
                <span className="material-symbols-outlined" style={{ fontSize: 18 }}>
                  route
                </span>
                How We Work
              </span>
              <h2 className="section-title">From Audit to Scalable Revenue</h2>
              <p className="section-desc">
                A disciplined, transparent workflow borrowed from modern DevOps—ship
                cleanly, measure everything, and iterate fast.
              </p>
            </div>

            <div className="process-grid">
              {PROCESS_STEPS.map((item) => (
                <div key={item.step} className="process-card">
                  <div className="process-step">{item.step}</div>
                  <h3 className="process-title">{item.title}</h3>
                  <p className="process-desc">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Why Us Section */}
        <section id="why-us" className="section section-tonal">
          <div className="container">
            <div className="section-header">
              <span className="m3-eyebrow-pill">
                <span className="material-symbols-outlined" style={{ fontSize: 18 }}>
                  auto_awesome
                </span>
                Why DevOps Creative
              </span>
              <h2 className="section-title">
                One Team. Zero Handoff Friction.
              </h2>
              <p className="section-desc">
                Most agencies outsource code or guess at attribution. We build your site,
                instrument your analytics, and run your ad campaigns as a single
                integrated loop.
              </p>
            </div>

            <div className="services-grid">
              <div className="m3-card">
                <div className="service-icon-badge badge-primary">
                  <span className="material-symbols-outlined">speed</span>
                </div>
                <h3 className="service-title">Speed That Lowers Ad Costs</h3>
                <p className="service-desc">
                  Fast React pages hosted on Firebase&apos;s global CDN improve Quality
                  Score and conversion rates, making every ad click go further.
                </p>
              </div>
              <div className="m3-card">
                <div className="service-icon-badge badge-secondary">
                  <span className="material-symbols-outlined">query_stats</span>
                </div>
                <h3 className="service-title">Truth in Your Numbers</h3>
                <p className="service-desc">
                  Server-side tracking, clean UTM governance, and verified GA4 goals mean
                  you always know which campaigns actually drive profit.
                </p>
              </div>
              <div className="m3-card">
                <div className="service-icon-badge badge-tertiary">
                  <span className="material-symbols-outlined">palette</span>
                </div>
                <h3 className="service-title">Modern Material 3 Craft</h3>
                <p className="service-desc">
                  Clean typography, accessible contrast, and tactile UI components give
                  your brand instant credibility on desktop and mobile.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="section">
          <div className="container contact-grid">
            <div>
              <span className="m3-eyebrow-pill">
                <span className="material-symbols-outlined" style={{ fontSize: 18 }}>
                  mail
                </span>
                Let&apos;s Talk Growth
              </span>
              <h2 className="section-title">
                Ready to Scale on <span className="gradient-text">devopscreative.com</span>?
              </h2>
              <p className="section-desc">
                Tell us what you&apos;re working on. Whether you need a brand-new React
                website, a clean GA4 setup, or profitable Facebook &amp; Google Ads,
                we&apos;ll send back a tailored action plan.
              </p>

              <div className="hero-metrics" style={{ gridTemplateColumns: '1fr', marginTop: 28 }}>
                <div className="metric-tile" style={{ display: 'flex', gap: 14, alignItems: 'center' }}>
                  <span
                    className="material-symbols-outlined"
                    style={{ color: 'var(--md-sys-color-primary)', fontSize: 28 }}
                  >
                    language
                  </span>
                  <div>
                    <div style={{ fontWeight: 700 }}>devopscreative.com</div>
                    <div className="metric-label">Global Digital Marketing &amp; Web Studio</div>
                  </div>
                </div>
                <div className="metric-tile" style={{ display: 'flex', gap: 14, alignItems: 'center' }}>
                  <span
                    className="material-symbols-outlined"
                    style={{ color: 'var(--md-sys-color-secondary)', fontSize: 28 }}
                  >
                    schedule
                  </span>
                  <div>
                    <div style={{ fontWeight: 700 }}>Fast Response</div>
                    <div className="metric-label">Actionable audit &amp; reply within 1 business day</div>
                  </div>
                </div>
              </div>
            </div>

            <form className="contact-card" onSubmit={handleSubmit} noValidate>
              <div className="m3-field-group">
                <div className="m3-field">
                  <label>Services Needed</label>
                  <div className="chips-row">
                    {SERVICES.map((service) => {
                      const isSelected = selectedServices.includes(service.chipLabel);
                      return (
                        <button
                          key={service.id}
                          type="button"
                          className={`m3-chip ${isSelected ? 'selected' : ''}`}
                          onClick={() => toggleService(service.chipLabel)}
                        >
                          <span className="material-symbols-outlined" style={{ fontSize: 17 }}>
                            {isSelected ? 'check' : 'add'}
                          </span>
                          <span>{service.chipLabel}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="m3-field">
                  <label htmlFor="contact-name">Your Name *</label>
                  <input
                    id="contact-name"
                    type="text"
                    className="m3-input"
                    placeholder="Alex Morgan"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                  />
                </div>

                <div className="m3-field">
                  <label htmlFor="contact-email">Work Email *</label>
                  <input
                    id="contact-email"
                    type="email"
                    className="m3-input"
                    placeholder="alex@company.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>

                <div className="m3-field">
                  <label htmlFor="contact-website">Current Website (Optional)</label>
                  <input
                    id="contact-website"
                    type="url"
                    className="m3-input"
                    placeholder="https://yourcompany.com"
                    value={website}
                    onChange={(e) => setWebsite(e.target.value)}
                  />
                </div>

                <div className="m3-field">
                  <label htmlFor="contact-notes">Project Goals</label>
                  <textarea
                    id="contact-notes"
                    rows={3}
                    className="m3-textarea"
                    placeholder="Tell us about your target audience, ad budget, or website timeline..."
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                  />
                </div>

                <button type="submit" className="m3-btn m3-btn-filled" style={{ width: '100%' }}>
                  <span>Request Free Growth Audit</span>
                  <span className="material-symbols-outlined" style={{ fontSize: 20 }}>
                    send
                  </span>
                </button>
              </div>
            </form>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="footer">
        <div className="container footer-inner">
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <img
              src="/logo.jpg"
              alt="DevOps Creative"
              style={{ width: 28, height: 28, borderRadius: 6, objectFit: 'cover' }}
            />
            <span>
              &copy; {new Date().getFullYear()} <strong>DevOps Creative</strong> &bull;{' '}
              <a href="https://devopscreative.com" style={{ color: 'var(--md-sys-color-primary)' }}>
                devopscreative.com
              </a>
            </span>
          </div>
          <div>Facebook &amp; Google Ads &bull; GA4 Analytics &bull; React Websites</div>
        </div>
      </footer>

      {/* M3 Snackbar */}
      {snackbarMessage && (
        <div className="m3-snackbar" role="status" aria-live="polite">
          <span
            className="material-symbols-outlined"
            style={{ color: 'var(--md-sys-color-primary)' }}
          >
            check_circle
          </span>
          <span>{snackbarMessage}</span>
          <button
            type="button"
            onClick={() => setSnackbarMessage(null)}
            style={{
              background: 'none',
              border: 'none',
              color: 'var(--md-sys-color-primary)',
              fontWeight: 700,
              cursor: 'pointer',
            }}
          >
            Dismiss
          </button>
        </div>
      )}
    </>
  );
}

export default App;
