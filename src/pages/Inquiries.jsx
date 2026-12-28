import { useState } from 'react';

function Inquiries() {
  const [form, setForm] = useState({ name: '', email: '', sector: '', message: '' });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = 'Full name is required.';
    if (!form.email.trim()) e.email = 'Email address is required.';
    else if (!/\S+@\S+\.\S+/.test(form.email)) e.email = 'Enter a valid email address.';
    if (!form.message.trim()) e.message = 'Please describe your inquiry.';
    return e;
  };

  const handleSubmit = () => {
    const e = validate();
    if (Object.keys(e).length > 0) { setErrors(e); return; }
    setErrors({});
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="page-container" style={{ textAlign: 'center' }}>
        <div style={{ fontSize: '4rem', marginBottom: '16px' }}>✅</div>
        <h2 style={{ color: '#0b1437', marginBottom: '12px' }}>Inquiry Submitted!</h2>
        <p style={{ color: '#64748b' }}>Our grid engineers will reach out within 24 hours.</p>
      </div>
    );
  }

  return (
    <div className="page-container">
      <h2 className="section-title">Submit an Inquiry</h2>
      <p className="subtitle">Connect directly with our renewable energy specialists.</p>

      <div style={{
        maxWidth: '580px',
        margin: '0 auto',
        background: '#fff',
        padding: '40px',
        borderRadius: '12px',
        boxShadow: '0 4px 16px rgba(0,0,0,0.06)',
      }}>
        <div className="form-group">
          <label>Full Name</label>
          <input
            type="text"
            placeholder="e.g. Amaka Obi"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            style={{ borderColor: errors.name ? '#ef4444' : '' }}
          />
          {errors.name && <p className="error-msg">{errors.name}</p>}
        </div>

        <div className="form-group">
          <label>Email Address</label>
          <input
            type="email"
            placeholder="e.g. amaka@company.com"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            style={{ borderColor: errors.email ? '#ef4444' : '' }}
          />
          {errors.email && <p className="error-msg">{errors.email}</p>}
        </div>

        <div className="form-group">
          <label>Energy Sector</label>
          <select value={form.sector} onChange={(e) => setForm({ ...form, sector: e.target.value })}>
            <option value="">Select a sector</option>
            <option>Residential Solar</option>
            <option>Commercial Wind</option>
            <option>Hydrogen Storage</option>
            <option>Micro-Hydro Installation</option>
            <option>Smart Grid Integration</option>
          </select>
        </div>

        <div className="form-group">
          <label>Inquiry Details</label>
          <textarea
            rows="5"
            placeholder="Describe your energy needs or project scope..."
            value={form.message}
            onChange={(e) => setForm({ ...form, message: e.target.value })}
            style={{ borderColor: errors.message ? '#ef4444' : '' }}
          />
          {errors.message && <p className="error-msg">{errors.message}</p>}
        </div>

        <button className="btn-primary" style={{ width: '100%' }} onClick={handleSubmit}>
          Submit Inquiry
        </button>
      </div>
    </div>
  );
}

export default Inquiries;