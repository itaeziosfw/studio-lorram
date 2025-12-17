import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Sobre from './components/Sobre';
import Servicos from './components/Servicos';
import Depoimentos from './components/Depoimentos';
import Contato from './components/Contato';
import Footer from './components/Footer';
import WhatsAppButton from './components/WhatsAppButton';
import './styles.css';

function App() {
  return (
    <div className="App">
      <Header />
      <Hero />
      <Sobre />
      <Servicos />
      <Depoimentos />
      <Contato />
      <Footer />
      <WhatsAppButton />
    </div>
  );
}

export default App;