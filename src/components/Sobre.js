import React from 'react';
import Carousel from './Carousel';

const Sobre = () => {
  return (
    <section id="sobre" className="section sobre">
      <div className="container">
        <h2 className="section-title">Sobre o Estúdio</h2>
        <div className="sobre-content">
          <div className="sobre-text">
            <p>
              O <strong>Furo Humanizado</strong> é uma metodologia especializada que vai além da técnica tradicional. 
              Nosso foco está no cuidado integral, priorizando a higiene rigorosa, o acolhimento emocional e 
              o bem-estar feminino em cada procedimento.
            </p>
            <p>
              No Studio Lorran – Império Feminino, cada cliente é tratada com atenção personalizada, 
              em um ambiente seguro e acolhedor. Utilizamos técnicas avançadas de assepsia, 
              materiais de primeira qualidade e um protocolo de cuidados que garante não apenas 
              a beleza do resultado, mas principalmente a saúde e o conforto de cada mulher.
            </p>
            <p>
              Nossa missão é empoderar mulheres através de um serviço que combina excelência técnica 
              com sensibilidade humana, criando uma experiência única e transformadora.
            </p>
          </div>
          <Carousel />
        </div>
      </div>
    </section>
  );
};

export default Sobre;