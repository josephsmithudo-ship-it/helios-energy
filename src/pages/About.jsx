const milestones = [
  { year: '2001', event: 'Helios founded in Oslo, Norway with 3 solar pilot farms' },
  { year: '2008', event: 'Launched first offshore wind turbine cluster in the North Sea' },
  { year: '2014', event: 'Crossed 1GW total installed renewable capacity globally' },
  { year: '2019', event: 'Deployed hydrogen battery storage across 12 countries' },
  { year: '2023', event: 'Reached 900,000 homes powered through clean energy grids' },
  { year: '2026', event: 'Launched AI-optimized smart grid management platform' },
];

function About() {
  return (
    <div className="page-container">
      <h2 className="section-title">Our Story</h2>
      <p className="subtitle">25 years of building a cleaner energy future.</p>

      <div className="grid-3" style={{ marginBottom: '50px' }}>
        <div className="card">
          <h3>🌍 Our Mission</h3>
          <p>To make clean, affordable energy accessible to every community on earth — from urban megacities to remote off-grid villages.</p>
        </div>
        <div className="card">
          <h3>🔬 Our Technology</h3>
          <p>We engineer proprietary solar, wind, hydro, and hydrogen systems that integrate seamlessly into any existing power grid infrastructure.</p>
        </div>
        <div className="card">
          <h3>🤝 Our Promise</h3>
          <p>Every Helios installation comes with a 25-year performance guarantee and 24/7 remote monitoring support from our grid engineers.</p>
        </div>
      </div>

      <h2 className="section-title">Corporate Milestones</h2>
      <p className="subtitle">Key moments that shaped the Helios grid legacy.</p>
      <table>
        <thead>
          <tr>
            <th>Year</th>
            <th>Milestone</th>
          </tr>
        </thead>
        <tbody>
          {milestones.map((m, i) => (
            <tr key={i}>
              <td style={{ fontWeight: 'bold', color: '#10b981' }}>{m.year}</td>
              <td>{m.event}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default About;