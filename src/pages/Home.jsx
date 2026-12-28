import HeroSlider from '../components/HeroSlider';

function Home({ setPage }) {
  return (
    <div>
      <HeroSlider />
      <div className="page-container">
        <h2 className="section-title">Why Choose Helios</h2>
        <p className="subtitle">Built for a planet that cannot afford to wait.</p>
        <div className="grid-3">
          <div className="card">
            <h3>🌿 Zero Carbon Footprint</h3>
            <p>All Helios installations operate on 100% renewable inputs — zero fossil fuel dependency across every grid system.</p>
          </div>
          <div className="card">
            <h3>⚡ Smart Grid Integration</h3>
            <p>Our AI-backed management layer continuously balances load across solar, wind, hydro, and battery outputs in real time.</p>
          </div>
          <div className="card">
            <h3>🛡️ Grid Resilience</h3>
            <p>Redundant energy pathways ensure zero blackout risk even during peak demand or extreme weather disruptions.</p>
          </div>
        </div>

        <div style={{
          marginTop: '60px',
          background: 'linear-gradient(to right, #0b1437, #132053)',
          padding: '48px 36px',
          borderRadius: '12px',
          textAlign: 'center',
          borderLeft: '6px solid #10b981',
        }}>
          <h2 style={{ color: '#fff', fontSize: '1.8rem', marginBottom: '12px' }}>
            Ready to Switch to Clean Energy?
          </h2>
          <p style={{ color: '#94a3b8', marginBottom: '28px' }}>
            Use our interactive calculator or talk to our grid engineers directly.
          </p>
          <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <button className="btn-primary" onClick={() => setPage('calculators')}>
              Try the Calculator
            </button>
            <button
              onClick={() => setPage('inquiries')}
              style={{
                padding: '12px 28px',
                background: 'transparent',
                border: '2px solid #10b981',
                color: '#10b981',
                borderRadius: '6px',
                fontWeight: '700',
                cursor: 'pointer',
              }}
            >
              Contact Us
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Home;