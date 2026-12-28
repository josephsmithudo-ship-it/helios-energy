import { useState } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import About from './pages/About';
import Solutions from './pages/Solutions';
import Calculators from './pages/Calculators';
import Inquiries from './pages/Inquiries';
import './index.css';

function App() {
  const [currentPage, setCurrentPage] = useState('home');

  const renderPage = () => {
    switch (currentPage) {
      case 'home': return <Home setPage={setCurrentPage} />;
      case 'about': return <About />;
      case 'solutions': return <Solutions />;
      case 'calculators': return <Calculators />;
      case 'inquiries': return <Inquiries />;
      default: return <Home setPage={setCurrentPage} />;
    }
  };

  return (
    <>
      <Navbar currentPage={currentPage} setPage={setCurrentPage} />
      <main>{renderPage()}</main>
      <Footer />
    </>
  );
}

export default App;