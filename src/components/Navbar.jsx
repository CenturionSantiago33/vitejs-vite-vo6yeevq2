import React from 'react';
import { useNavigate } from 'react-router-dom';

const Navbar = () => {
  const navigate = useNavigate();

  const linkBase = {
    cursor: 'pointer',
    fontWeight: 500,
    fontSize: '1rem',
    transition: '0.2s ease',
    color: '#1f2937',
  };

  const hover = (e, color) => (e.target.style.color = color);

  return (
    <header className="navbar">
      <nav>
        <ul className="nav-list">
          <li
            style={linkBase}
            onClick={() => navigate('/')}
            onMouseOver={(e) => hover(e, '#4f46e5')}
            onMouseOut={(e) => hover(e, '#1f2937')}
          >
            Home
          </li>
          <li
            style={linkBase}
            onClick={() => navigate('/sobreNosotros')}
            onMouseOver={(e) => hover(e, '#4f46e5')}
            onMouseOut={(e) => hover(e, '#1f2937')}
          >
            Quiénes Somos
          </li>
          <li
            style={linkBase}
            onClick={() => navigate('/ataques')}
            onMouseOver={(e) => hover(e, '#4f46e5')}
            onMouseOut={(e) => hover(e, '#1f2937')}
          >
            Tipos de Ataques
          </li>
        </ul>
      </nav>
    </header>
  );
};

export default Navbar;
