import React from 'react';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-section">
            <h3>Studio Lorran</h3>
            <p>Império Feminino</p>
            <p>Especialista em Furo Humanizado</p>
          </div>
          <div className="footer-section">
            <h3>Links Rápidos</h3>
            <a href="#inicio">Início</a>
            <a href="#sobre">Sobre</a>
            <a href="#servicos">Serviços</a>
            <a href="#depoimentos">Depoimentos</a>
            <a href="#contato">Contato</a>
          </div>
          <div className="footer-section">
            <h3>Redes Sociais</h3>
            <a href="https://www.instagram.com/isa_shaynna?utm_source=qr&igsh=Y2RleDA4a241YXZo" target="_blank" rel="noopener noreferrer">Instagram</a>
            <a href="#" target="_blank" rel="noopener noreferrer">WhatsApp</a>
          </div>
          <div className="footer-section">
            <h3>Contato</h3>
            <p>📱 (62) 996298392</p>
            <p>📧 999921530pEn@gmail.com</p>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; 2024 Studio Lorran – Império Feminino Todos os direitos reservados.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;