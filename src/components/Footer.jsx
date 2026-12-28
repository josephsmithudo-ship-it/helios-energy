const footerStyle = {
  background: 'linear-gradient(to right, #0b1437, #132053)',
  color: '#94a3b8',
  textAlign: 'center',
  padding: '36px 20px',
  borderTop: '4px solid #10b981',
  marginTop: '3rem',
};

function Footer() {
  return (
    <footer style={footerStyle}>
      <p style={{ color: '#fff', fontWeight: 'bold', marginBottom: '6px', fontSize: '1.1rem' }}>
        ☀️ Helios Renewable Energy Grid
      </p>
      <p style={{ fontSize: '0.88rem' }}>
        © 2026 Helios Energy Systems. Building a cleaner planet, one grid at a time.
      </p>
    </footer>
  );
}

export default Footer;