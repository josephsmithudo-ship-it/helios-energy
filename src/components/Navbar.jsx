const navStyles = {
  background: 'linear-gradient(to right, #0b1437, #132053)',
  padding: '18px 40px',
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  boxShadow: '0 4px 12px rgba(0,0,0,0.2)',
};

const pages = ['home', 'about', 'solutions', 'calculators', 'inquiries'];
const labels = {
  home: 'Home',
  about: 'About',
  solutions: 'Solutions',
  calculators: 'Calculators',
  inquiries: 'Inquiries',
};

function Navbar({ currentPage, setPage }) {
  const getLinkStyle = (page) => ({
    background: 'none',
    border: 'none',
    cursor: 'pointer',
    fontSize: '0.9rem',
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: '0.5px',
    paddingBottom: '4px',
    color: currentPage === page ? '#10b981' : '#94a3b8',
    borderBottom: currentPage === page ? '2px solid #10b981' : '2px solid transparent',
    transition: 'all 0.2s ease',
  });

  return (
    <nav style={navStyles}>
      <div style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#fff', letterSpacing: '1px' }}>
        ☀️ <span style={{ color: '#10b981' }}>Helios</span> Energy
      </div>
      <ul style={{ display: 'flex', listStyle: 'none', gap: '28px', margin: 0, padding: 0 }}>
        {pages.map((page) => (
          <li key={page}>
            <button onClick={() => setPage(page)} style={getLinkStyle(page)}>
              {labels[page]}
            </button>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export default Navbar;