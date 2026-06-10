import { useMemo, useState } from 'react';
import {
  journeyTabs,
  metrics,
  priorities,
  roadmap,
  services,
  stakeholderViews,
} from './data/platformData.js';

const categories = ['All', ...new Set(services.map((service) => service.category))];
const maturities = ['All maturity', ...new Set(services.map((service) => service.maturity))];

const categoryMeta = {
  Security: { icon: '◇', accent: 'Aqua' },
  Data: { icon: '◈', accent: 'Blue' },
  Engagement: { icon: '✦', accent: 'Violet' },
  Operations: { icon: '⬢', accent: 'Green' },
  Analytics: { icon: '◐', accent: 'Amber' },
  Experience: { icon: '✺', accent: 'Rose' },
};

const maturityTone = {
  Production: 'ready',
  Beta: 'beta',
  Pilot: 'pilot',
};

function App() {
  const [theme, setTheme] = useState('dark');
  const [activeCategory, setActiveCategory] = useState('All');
  const [activeMaturity, setActiveMaturity] = useState('All maturity');
  const [activeJourney, setActiveJourney] = useState(journeyTabs[0].label);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedService, setSelectedService] = useState(null);
  const [activationPlan, setActivationPlan] = useState(() => services.slice(0, 3));

  const filteredServices = useMemo(() => {
    const normalizedSearch = searchTerm.trim().toLowerCase();

    return services.filter((service) => {
      const matchesCategory = activeCategory === 'All' || service.category === activeCategory;
      const matchesMaturity = activeMaturity === 'All maturity' || service.maturity === activeMaturity;
      const matchesSearch =
        normalizedSearch.length === 0 ||
        [service.name, service.category, service.maturity, service.impact].some((value) =>
          value.toLowerCase().includes(normalizedSearch),
        );

      return matchesCategory && matchesMaturity && matchesSearch;
    });
  }, [activeCategory, activeMaturity, searchTerm]);

  const selectedServiceNames = useMemo(() => new Set(activationPlan.map((service) => service.name)), [activationPlan]);

  const activationReadiness = Math.min(
    96,
    54 + activationPlan.length * 7 + activationPlan.filter((service) => service.maturity === 'Production').length * 5,
  );

  const previewServices = activationPlan.length > 0 ? activationPlan : services.slice(0, 5);

  const resetDiscovery = () => {
    setActiveCategory('All');
    setActiveMaturity('All maturity');
    setSearchTerm('');
  };

  const togglePlanService = (service) => {
    setActivationPlan((currentPlan) => {
      if (currentPlan.some((item) => item.name === service.name)) {
        return currentPlan.filter((item) => item.name !== service.name);
      }

      return [...currentPlan, service];
    });
  };

  const currentJourney = journeyTabs.find((journey) => journey.label === activeJourney) ?? journeyTabs[0];
  const currentJourneyIndex = Math.max(
    journeyTabs.findIndex((journey) => journey.label === activeJourney),
    0,
  );

  return (
    <main className={`app app--${theme}`}>
      <div className="noise-layer" aria-hidden="true" />
      <div className="ambient ambient--cyan" aria-hidden="true" />
      <div className="ambient ambient--violet" aria-hidden="true" />
      <div className="ambient ambient--rose" aria-hidden="true" />

      <section className="hero section-shell" id="top">
        <nav className="nav" aria-label="Primary navigation">
          <a className="brand-mark" href="#top" aria-label="OnePlatform home">
            <span className="brand-logo">OP</span>
            <span>
              <strong>OnePlatform</strong>
              <small>Business command center</small>
            </span>
          </a>

          <div className="nav-actions">
            <a href="#workspace">Workspace</a>
            <a href="#services">Services</a>
            <a href="#journey">Journey</a>
            <button
              className="theme-toggle"
              type="button"
              aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
              onClick={() => setTheme((currentTheme) => (currentTheme === 'dark' ? 'light' : 'dark'))}
            >
              <span aria-hidden="true">{theme === 'dark' ? '☀' : '☾'}</span>
              {theme === 'dark' ? 'Light' : 'Dark'}
            </button>
          </div>
        </nav>

        <div className="hero-grid">
          <div className="hero-copy">
            <p className="eyebrow eyebrow--glow">Enterprise service orchestration</p>
            <h1>
              Command every service journey from one <span>stunning platform.</span>
            </h1>
            <p className="hero-lede">
              A premium operating layer where business sponsors, service owners, product teams, and leaders align
              reusable capabilities, launch journeys, and monitor value in real time.
            </p>
            <div className="hero-actions">
              <a href="#services" className="button button--primary">
                Explore the platform
              </a>
              <a href="#workspace" className="button button--secondary">
                View command center
              </a>
            </div>
            <div className="hero-proof" aria-label="Platform highlights">
              <span>
                <strong>90</strong> day launch cockpit
              </span>
              <span>
                <strong>42</strong> reusable services
              </span>
              <span>
                <strong>94%</strong> stakeholder confidence
              </span>
            </div>
          </div>

          <aside className="hero-visual" aria-label="Business showcase scenario">
            <div className="visual-shell">
              <div className="visual-header">
                <span />
                <span />
                <span />
                <strong>Journey launch cockpit</strong>
              </div>

              <div className="launch-status">
                <div>
                  <p className="eyebrow">Business showcase</p>
                  <h2>Unified onboarding</h2>
                  <span>Identity · Profile · Notifications · Workflow</span>
                </div>
                <div
                  className="readiness-ring"
                  style={{ '--readiness': `${activationReadiness}%` }}
                  aria-label={`Launch readiness ${activationReadiness} percent`}
                >
                  <span>{activationReadiness}%</span>
                </div>
              </div>

              <div className="capability-flow">
                {previewServices.slice(0, 5).map((service, index) => (
                  <div className="flow-node" style={{ '--delay': `${index * 80}ms` }} key={service.name}>
                    <span>{categoryMeta[service.category]?.icon ?? '✦'}</span>
                    <div>
                      <strong>{service.name}</strong>
                      <small>{service.category}</small>
                    </div>
                  </div>
                ))}
              </div>

              <div className="visual-footer">
                <span>
                  Risk posture <strong>Low</strong>
                </span>
                <span>
                  Launch path <strong>On track</strong>
                </span>
              </div>
            </div>

            <div className="floating-card floating-card--one">
              <span>Live portfolio signal</span>
              <strong>+36%</strong>
              <small>delivery acceleration</small>
            </div>
            <div className="floating-card floating-card--two">
              <span>Reusable capability match</span>
              <strong>{activationPlan.length} / {services.length}</strong>
              <small>services in plan</small>
            </div>
          </aside>
        </div>
      </section>

      <section className="metrics section-shell" aria-label="Platform metrics">
        {metrics.map((metric, index) => (
          <article className="metric-card" style={{ '--delay': `${index * 70}ms` }} key={metric.label}>
            <span className="metric-card__index">0{index + 1}</span>
            <strong>{metric.value}</strong>
            <span>{metric.label}</span>
            <p>{metric.detail}</p>
          </article>
        ))}
      </section>

      <section className="section-shell split-section" id="workspace">
        <div className="section-intro">
          <p className="eyebrow">Stakeholder views</p>
          <h2>Every role sees one platform through the lens they need.</h2>
          <p>
            Replace disconnected updates with a single elegant command center for strategy, service composition, and
            operational confidence.
          </p>
        </div>
        <div className="stakeholder-grid">
          {stakeholderViews.map((view, index) => (
            <article className="panel" key={view.role}>
              <span className="panel-number">0{index + 1}</span>
              <p className="pill">{view.role}</p>
              <h3>{view.headline}</h3>
              <p>{view.focus}</p>
              <div className="signal-list">
                {view.signals.map((signal) => (
                  <span key={signal}>{signal}</span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section-shell services-section" id="services">
        <div className="section-heading">
          <div className="section-intro">
            <p className="eyebrow">Shared services library</p>
            <h2>Composable capabilities with maturity, guardrails, and activation built in.</h2>
            <p>
              Filter the service catalog, inspect readiness, and request activation without leaving the product
              workspace.
            </p>
          </div>
          <div className="filters" aria-label="Filter services by category">
            {categories.map((category) => (
              <button
                className={category === activeCategory ? 'filter active' : 'filter'}
                type="button"
                key={category}
                onClick={() => setActiveCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        <div className="discovery-console" aria-label="Service discovery controls">
          <label className="search-field">
            <span>Search capability</span>
            <input
              type="search"
              value={searchTerm}
              placeholder="Try identity, workflow, production..."
              onChange={(event) => setSearchTerm(event.target.value)}
            />
          </label>

          <label className="select-field">
            <span>Maturity</span>
            <select value={activeMaturity} onChange={(event) => setActiveMaturity(event.target.value)}>
              {maturities.map((maturity) => (
                <option key={maturity} value={maturity}>
                  {maturity}
                </option>
              ))}
            </select>
          </label>

          <div className="result-summary" aria-live="polite">
            <strong>{filteredServices.length}</strong>
            <span>{filteredServices.length === 1 ? 'service found' : 'services found'}</span>
          </div>

          <button className="reset-button" type="button" onClick={resetDiscovery}>
            Reset discovery
          </button>
        </div>

        <div className="service-grid">
          {filteredServices.map((service) => (
            <article className="service-card" key={service.name}>
              <div className="service-card__glow" aria-hidden="true" />
              <div className="service-card__topline">
                <span className="category-chip">
                  <span>{categoryMeta[service.category]?.icon ?? '✦'}</span>
                  {service.category}
                </span>
                <span className={`maturity maturity--${maturityTone[service.maturity] ?? 'ready'}`}>
                  {service.maturity}
                </span>
              </div>
              <h3>{service.name}</h3>
              <p>{service.impact}</p>
              <div className="service-card__actions">
                <button
                  className={selectedServiceNames.has(service.name) ? 'plan-toggle active' : 'plan-toggle'}
                  type="button"
                  onClick={() => togglePlanService(service)}
                >
                  {selectedServiceNames.has(service.name) ? 'In launch plan' : 'Add to plan'}
                </button>
                <button className="text-button" type="button" onClick={() => setSelectedService(service)}>
                  <span>Details</span>
                  <span aria-hidden="true">→</span>
                </button>
              </div>
            </article>
          ))}
        </div>

        {filteredServices.length === 0 && (
          <div className="empty-state">
            <p className="eyebrow">No match found</p>
            <h3>Try a different keyword, category, or maturity filter.</h3>
            <button className="button button--secondary" type="button" onClick={resetDiscovery}>
              Clear filters
            </button>
          </div>
        )}
      </section>

      <section className="section-shell activation-board" aria-label="Activation plan">
        <div className="section-intro">
          <p className="eyebrow">Activation plan</p>
          <h2>Your launch plan updates as teams select reusable services.</h2>
          <p>
            This turns the catalog into an actionable workspace: selected capabilities flow into readiness, operating
            model, ownership, and launch planning.
          </p>
        </div>

        <div className="activation-panel">
          <div className="activation-score">
            <div className="readiness-ring readiness-ring--large" style={{ '--readiness': `${activationReadiness}%` }}>
              <span>{activationReadiness}%</span>
            </div>
            <div>
              <p className="eyebrow">Launch readiness</p>
              <h3>{activationPlan.length} capabilities selected</h3>
              <p>
                {activationPlan.length === 0
                  ? 'Select services from the catalog to assemble a launch plan.'
                  : 'Readiness improves as production-grade capabilities are added to the plan.'}
              </p>
            </div>
          </div>

          <div className="plan-stack">
            {activationPlan.map((service, index) => (
              <div className="plan-item" key={service.name}>
                <span>0{index + 1}</span>
                <div>
                  <strong>{service.name}</strong>
                  <small>{service.category} · {service.maturity}</small>
                </div>
                <button type="button" aria-label={`Remove ${service.name} from launch plan`} onClick={() => togglePlanService(service)}>
                  ×
                </button>
              </div>
            ))}

            {activationPlan.length === 0 && (
              <div className="plan-empty">
                <strong>No capabilities selected yet.</strong>
                <span>Add services from the catalog to build the launch plan.</span>
              </div>
            )}
          </div>
        </div>
      </section>

      <section className="section-shell workspace-grid" id="journey">
        <article className="panel progress-panel">
          <div className="panel-heading">
            <div>
              <p className="eyebrow">Product workspace</p>
              <h2>Business priorities stay connected to delivery.</h2>
            </div>
            <span className="status-badge">Live</span>
          </div>
          <div className="priority-list">
            {priorities.map((priority) => (
              <div className="priority" key={priority.title}>
                <div>
                  <strong>{priority.title}</strong>
                  <span>{priority.progress}%</span>
                </div>
                <p>
                  {priority.owner} · {priority.status}
                </p>
                <div className="progress-track" aria-label={`${priority.title} progress`}>
                  <span style={{ width: `${priority.progress}%` }} />
                </div>
              </div>
            ))}
          </div>
        </article>

        <article className="panel journey-panel">
          <p className="eyebrow">Interactive service journey</p>
          <div className="journey-tabs" role="tablist" aria-label="Service journey phases">
            {journeyTabs.map((journey) => (
              <button
                className={journey.label === activeJourney ? 'journey-tab active' : 'journey-tab'}
                type="button"
                key={journey.label}
                role="tab"
                aria-selected={journey.label === activeJourney}
                onClick={() => setActiveJourney(journey.label)}
              >
                {journey.label}
              </button>
            ))}
          </div>
          <div className="journey-content">
            <span className="journey-number">0{currentJourneyIndex + 1}</span>
            <div>
              <h2>{currentJourney.title}</h2>
              <p>{currentJourney.description}</p>
            </div>
          </div>
          <div className="roadmap-list" aria-label="Platform roadmap">
            {roadmap.map((item, index) => (
              <span key={item}>
                <strong>0{index + 1}</strong>
                {item}
              </span>
            ))}
          </div>
        </article>
      </section>

      <section className="section-shell final-cta">
        <p className="eyebrow">Ready to proceed</p>
        <h2>Built as a polished React + Vite experience that can grow into the real platform.</h2>
        <a href="#services" className="button button--primary">
          Start with the service catalog
        </a>
      </section>

      <footer className="section-shell footer">
        <p>OnePlatform POC · React + Vite</p>
        <a href="http://127.0.0.1:5173/index.html">Local preview</a>
      </footer>

      {selectedService && (
        <div className="modal-backdrop" role="presentation" onClick={() => setSelectedService(null)}>
          <section
            className="modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="activation-title"
            onClick={(event) => event.stopPropagation()}
          >
            <button className="modal-close" type="button" aria-label="Close activation dialog" onClick={() => setSelectedService(null)}>
              ×
            </button>
            <div className="modal-icon" aria-hidden="true">
              {categoryMeta[selectedService.category]?.icon ?? '✦'}
            </div>
            <p className="eyebrow">Composable activation flow</p>
            <h2 id="activation-title">Request {selectedService.name}</h2>
            <p>{selectedService.impact}</p>
            <div className="modal-meta">
              <span>{selectedService.category}</span>
              <span>{selectedService.maturity}</span>
            </div>
            <ol>
              <li>Confirm business outcome and target journey.</li>
              <li>Review service maturity, owner, and integration requirements.</li>
              <li>Create an activation plan with platform engineering and operations.</li>
            </ol>
            <button className="button button--primary" type="button" onClick={() => setSelectedService(null)}>
              Create activation request
            </button>
          </section>
        </div>
      )}
    </main>
  );
}

export default App;