import React from 'react';

const Servicos = () => {
  const servicos = [
    {
      titulo: "Furo Humanizado Infantil",
      descricao: "Procedimento especializado para crianças, com técnicas lúdicas e ambiente acolhedor para garantir conforto e segurança.",
    },
    {
      titulo: "Furo Humanizado Adulto",
      descricao: "Técnica refinada para mulheres adultas, priorizando higiene, precisão e cuidado personalizado em cada detalhe.",
    },
    {
      titulo: "Consultoria de Cicatrização",
      descricao: "Acompanhamento especializado para garantir a cicatrização perfeita, com orientações e cuidados personalizados.",
    },
    {
      titulo: "Acompanhamento Pós-Procedimento",
      descricao: "Suporte completo após o procedimento, com orientações detalhadas e acompanhamento até a cicatrização completa.",
    }
  ];

  return (
    <section id="servicos" className="section servicos">
      <div className="container">
        <h2 className="section-title">Nossos Serviços</h2>
        <div className="servicos-grid">
          {servicos.map((servico, index) => (
            <div key={index} className="servico-card">
              <h3>{servico.titulo}</h3>
              <p>{servico.descricao}</p>
              <a href="#contato" className="saiba-mais">Saiba Mais</a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Servicos;