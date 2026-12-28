const solutions = [
  {
    icon: '☀️',
    title: 'Solar Field Arrays',
    tag: 'Photovoltaic',
    desc: 'Utility-scale and rooftop PV installations designed for maximum energy yield across all climate zones.',
    color: '#f59e0b',
  },
  {
    icon: '🌬️',
    title: 'Wind Turbine Networks',
    tag: 'Onshore & Offshore',
    desc: 'High-efficiency wind turbines deployed in clusters for consistent base-load renewable generation.',
    color: '#38bdf8',
  },
  {
    icon: '💧',
    title: 'Micro-Hydro Systems',
    tag: 'River Power',
    desc: 'Small-scale hydro installations that power remote communities with minimal ecological disruption.',
    color: '#10b981',
  },
  {
    icon: '🔋',
    title: 'Hydrogen Battery Storage',
    tag: 'Grid Stability',
    desc: 'Large-scale hydrogen cell arrays that store surplus energy and release it on demand to prevent blackouts.',
    color: '#a78bfa',
  },
  {
    icon: '🧠',
    title: 'Smart Grid AI Management',
    tag: 'Technology Layer',
    desc: 'Our proprietary AI platform continuously balances load, predicts demand spikes, and optimizes all energy sources in real time.',
    color: '#f43f5e',
  },
];

function Solutions() {
  return (
    <div className="page-container">
      <h2 className="section-title">Our Green Energy Solutions</h2>
      <p className="subtitle">Purpose-built technologies for every renewable energy need.</p>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', marginTop: '20px' }}>
        {solutions.map((sol, i) => (
          <div
            key={i}
            style={{
              display: 'flex',
              alignItems: 'flex-start',
              gap: '24px',
              background: '#fff',
              padding: '28px',
              borderRadius: '10px',
              boxShadow: '0 4px 12px rgba(0,0,0,0.04)',
              borderLeft: `5px solid ${sol.color}`,
            }}
          >
            <div style={{ fontSize: '2.4rem' }}>{sol.icon}</div>
            <div>
              <span style={{
                fontSize: '0.78rem',
                fontWeight: '700',
                background: '#f0fdf4',
                color: '#059669',
                padding: '3px 10px',
                borderRadius: '20px',
              }}>
                {sol.tag}
              </span>
              <h3 style={{ color: '#0b1437', margin: '8px 0' }}>{sol.title}</h3>
              <p style={{ color: '#64748b', fontSize: '0.95rem' }}>{sol.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Solutions;