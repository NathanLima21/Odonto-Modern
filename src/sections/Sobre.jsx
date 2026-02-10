import React from 'react';
import './Sobre.css';

const Authority = () => {
  const stats = [
    { number: '5.000+', label: 'Pacientes', icon: '😊' },
    { number: '12+', label: 'Anos Experiência.', icon: '⭐' },
    { number: '24h', label: 'Suporte', icon: '⚡' },
    { number: '100%', label: 'Digital', icon: '💎' },
  ];

  return (
    <section className="authority" id="about">
      <div className="container">
        <div className="authority-content">
          
          {/* LADO ESQUERDO */}
          <div className="stats-grid">
            {stats.map((item, i) => (
              <div key={i} className="stat-card">
                <div className="stat-icon">{item.icon}</div>
                <h3 className="stat-number">{item.number}</h3>
                <p className="stat-label">{item.label}</p>
              </div>
            ))}
          </div>

          {/* LADO DIREITO */}
          <div className="main-image">
            <span className="image-corner">TECNOLOGIA</span>
            <div className="image-content">
              <h4>Inovação e Cuidado Humanizado</h4>
              <p>
                Utilizamos o que há de mais moderno na odontologia mundial 
                para garantir que seu tratamento seja indolor, rápido e 
                extremamente preciso.
              </p>
            </div>

            <div className="image-stats">
              <div className="stat-item">
                <span className="stat-item-number">98%</span>
                <span className="stat-item-text">EFICÁCIA</span>
              </div>
              <div className="stat-item">
                <span className="stat-item-number">0%</span>
                <span className="stat-item-text">DOR</span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Authority;