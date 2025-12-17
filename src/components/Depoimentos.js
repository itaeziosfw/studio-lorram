import React from 'react';

const Depoimentos = () => {
  const depoimentos = [
    {
      texto: "Experiência incrível! O cuidado e a atenção da Lorran fizeram toda a diferença. Me senti acolhida e segura durante todo o procedimento.",
      autor: "Maria Silva"
    },
    {
      texto: "Profissionalismo excepcional! O ambiente é acolhedor e a técnica é impecável. Recomendo para todas as mulheres que buscam qualidade.",
      autor: "Ana Costa"
    },
    {
      texto: "Minha filha ficou super tranquila durante o procedimento. A Lorran tem um dom especial para trabalhar com crianças. Muito obrigada!",
      autor: "Juliana Santos"
    },
    {
      texto: "Fiquei impressionada com o cuidado pós-procedimento. Recebi todas as orientações necessárias e o resultado ficou perfeito!",
      autor: "Carla Oliveira"
    },
    {
      texto: "Studio Lorran é sinônimo de excelência! Técnica impecável, higiene rigorosa e um atendimento que supera todas as expectativas.",
      autor: "Fernanda Lima"
    }
  ];

  return (
    <section id="depoimentos" className="section depoimentos">
      <div className="container">
        <h2 className="section-title">Depoimentos</h2>
        <div className="depoimentos-grid">
          {depoimentos.map((depoimento, index) => (
            <div key={index} className="depoimento">
              <p>{depoimento.texto}</p>
              <div className="depoimento-autor">- {depoimento.autor}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Depoimentos;