import React from 'react';
import logo from '../assets/logo.png';

const Header = () => {
  return (
    <header className="header">
      <div className="nav-container">
        <a href="#inicio" className="logo">
          <img src={logo} alt="Studio Lorran" className="logo-img" />
          <span className="logo-text">Studio Lorran – Império Feminino</span>
        </a>
        <nav>
          <ul className="nav-links">
            <li><a href="#inicio">Início</a></li>
            <li><a href="#sobre">Sobre</a></li>
            <li><a href="#servicos">Serviços</a></li>
            <li><a href="#depoimentos">Depoimentos</a></li>
            <li><a href="#contato">Contato</a></li>
          </ul>
        </nav>
      </div>
    </header>
  );
};

export default Header;