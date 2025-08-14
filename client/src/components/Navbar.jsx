import React from 'react';
import { useNavigate } from 'react-router-dom';
import makersLogo from '../media/ico/makers.svg';
import cartIcon from '../media/ico/carrito-de-compras.png';
import '../styles/Navbar.css';

const Navbar = ({ onFilter }) => {
  const navigate = useNavigate();

  // Funciones para cada filtro
  const handleInicio = () => {
    if (onFilter) onFilter('all');
    navigate('/');
  };

  const handlePromociones = () => {
    if (onFilter) onFilter('promociones');
    navigate('/');
  };

  const handleMejores = () => {
    if (onFilter) onFilter('mejores');
    navigate('/');
  };

  return (
    <nav className="navbar">
      <div className="navbar-logo">
        <img src={makersLogo} alt="Logo Makers" />
      </div>
      <ul className="navbar-links">
        <li onClick={handleInicio}>Inicio</li>
        <li onClick={handlePromociones}>Promociones</li>
        <li onClick={handleMejores}>Mejores equipos del mes</li>
      </ul>
      <div className="navbar-cart">
        <img src={cartIcon} alt="Carrito" />
        <span className="navbar-cart-badge">2</span>
      </div>
    </nav>
  );
};

export default Navbar;