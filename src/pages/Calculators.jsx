import { useState } from 'react';

function Calculators() {
  const [usage, setUsage] = useState('');
  const [hours, setHours] = useState('');
  const [result, setResult] = useState(null);
  const [warning, setWarning] = useState(false);

  const calculate = () => {
    const kw = parseFloat(usage);
    const hr = parseFloat(hours);
    if (!kw || !hr || kw <= 0 || hr <= 0) return;

    const daily = kw * hr;
    const monthly = daily * 30;
    const panels = Math.ceil(monthly / 150);
    const isHigh = monthly > 1000;

    setWarning(isHigh);
    setResult({ daily: daily.toFixed(1), monthly: monthly.toFixed(0), panels });
  };

  return (
    <div className="page-container">
      <h2 className="section-title">Energy Grid Calculator</h2>
      <p className="subtitle">Estimate your solar panel requirements based on your power usage.</p>

      <div style={{
        maxWidth: '560px',
        margin: '0 auto',
        background: '#fff',
        padding: '40px',
        borderRadius: '12px',
        boxShadow: '0 4px 16px rgba(0,0,0,0.06)',
      }}>
        <div className="form-group">
          <label>Power Usage (kW)</label>
          <input
            type="number"
            placeholder="e.g. 3.5"
            value={usage}
            onChange={(e) => setUsage(e.target.value)}
          />
        </div>
        <div className="form-group">
          <label>Hours Used Per Day</label>
          <input
            type="number"
            placeholder="e.g. 8"
            value={hours}
            onChange={(e) => setHours(e.target.value)}
          />
        </div>

        <button className="btn-primary" style={{ width: '100%' }} onClick={calculate}>
          Calculate Grid Requirement
        </button>

        {result && (
          <div style={{
            marginTop: '28px',
            padding: '24px',
            borderRadius: '10px',
            background: warning ? '#fff1f2' : '#f0fdf4',
            border: `2px solid ${warning ? '#f43f5e' : '#10b981'}`,
          }}>
            {warning && (
              <p style={{ color: '#f43f5e', fontWeight: '700', marginBottom: '12px' }}>
                ⚠️ High usage detected — a large-scale grid installation is recommended.
              </p>
            )}
            <p><strong>Daily Consumption:</strong> {result.daily} kWh</p>
            <p><strong>Monthly Consumption:</strong> {result.monthly} kWh</p>
            <p style={{ marginTop: '10px', color: '#10b981', fontWeight: '700', fontSize: '1.1rem' }}>
              Estimated Solar Panels Needed: {result.panels} panels
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

export default Calculators;