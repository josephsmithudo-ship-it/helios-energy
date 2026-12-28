import { useState } from 'react';

const slides = [
  {
    type: 'Solar',
    headline: 'Powering Cities With Solar Fields',
    sub: 'Utility-scale photovoltaic farms converting sunlight into grid-ready electricity at maximum efficiency.',
    bg: 'linear-gradient(135deg, #0b1437, #1a3a5c)',
    accent: '#f59e0b',
    icon: '🌞',
    stats: [
      { label: 'Panels Deployed', value: '2.4M' },
      { label: 'MW Capacity', value: '890' },
      { label: 'CO₂ Offset/yr', value: '540K tons' },
    ],
  },
  {
    type: 'Wind',
    headline: 'Harnessing Wind Energy at Scale',
    sub: 'Offshore and onshore turbine networks producing consistent renewable power across coastal zones.',
    bg: 'linear-gradient(135deg, #0b2437, #0e4d6e)',
    accent: '#38bdf8',
    icon: '🌬️',
    stats: [
      { label: 'Turbines Active', value: '1,100' },
      { label: 'MW Generated', value: '1,200' },
      { label: 'Homes Powered', value: '900K' },
    ],
  },
  {
    type: 'Battery',
    headline: 'Hydrogen Battery Storage Systems',
    sub: 'Next-generation hydrogen cell arrays storing surplus renewable energy for 24/7 grid stability.',
    bg: 'linear-gradient(135deg, #0b1437, #1a1a5c)',
    accent: '#a78bfa',
    icon: '🔋',
    stats: [
      { label: 'Storage Units', value: '340' },
      { label: 'GWh Stored', value: '18.6' },
      { label: 'Uptime', value: '99.9%' },
    ],
  },
  {
    type: 'Hydro',
    headline: 'Micro-Hydro River Grid Networks',
    sub: 'River-based micro-hydro installations delivering clean power to remote and off-grid communities.',
    bg: 'linear-gradient(135deg, #0b2e1a, #064e3b)',
    accent: '#10b981',
    icon: '💧',
    stats: [
      { label: 'Installations', value: '210' },
      { label: 'Rivers Utilized', value: '47' },
      { label: 'Villages Served', value: '1,800' },
    ],
  },
];

const statCardStyle = {
  background: 'rgba(255,255,255,0.08)',
  borderRadius: '8px',
  padding: '16px 24px',
  minWidth: '130px',
};

const arrowStyle = (side) => ({
  position: 'absolute',
  [side]: '20px',
  top: '50%',
  background: 'none',
  border: 'none',
  color: '#fff',
  fontSize: '2rem',
  cursor: 'pointer',
});

const wrapperStyle = (bg) => ({
  background: bg,
  color: '#fff',
  padding: '80px 40px 60px',
  textAlign: 'center',
  transition: 'background 0.5s ease',
  position: 'relative',
  minHeight: '460px',
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'center',
  alignItems: 'center',
});

function HeroSlider() {
  const [current, setCurrent] = useState(0);
  const slide = slides[current];

  return (
    <div style={wrapperStyle(slide.bg)}>
      <div style={{ fontSize: '3.5rem', marginBottom: '16px' }}>{slide.icon}</div>
      <h1 style={{ fontSize: '2.6rem', maxWidth: '800px', margin: '0 auto 16px', lineHeight: '1.25' }}>
        {slide.headline}
      </h1>
      <p style={{ color: '#cbd5e1', fontSize: '1.1rem', maxWidth: '600px', margin: '0 auto 36px' }}>
        {slide.sub}
      </p>

      <div style={{ display: 'flex', justifyContent: 'center', gap: '32px', flexWrap: 'wrap', marginBottom: '40px' }}>
        {slide.stats.map((stat, i) => (
          <div key={i} style={statCardStyle}>
            <div style={{ fontSize: '1.8rem', fontWeight: 'bold', color: slide.accent }}>
              {stat.value}
            </div>
            <div style={{ fontSize: '0.82rem', color: '#94a3b8', marginTop: '4px' }}>
              {stat.label}
            </div>
          </div>
        ))}
      </div>

      <div style={{ display: 'flex', justifyContent: 'center', gap: '10px' }}>
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            style={{
              width: '12px',
              height: '12px',
              borderRadius: '50%',
              border: 'none',
              cursor: 'pointer',
              background: i === current ? slide.accent : '#475569',
              transition: 'background 0.3s',
            }}
          />
        ))}
      </div>

      <button onClick={() => setCurrent((current - 1 + slides.length) % slides.length)} style={arrowStyle('left')}>
        ❮
      </button>
      <button onClick={() => setCurrent((current + 1) % slides.length)} style={arrowStyle('right')}>
        ❯
      </button>
    </div>
  );
}

export default HeroSlider;