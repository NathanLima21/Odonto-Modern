import React from 'react';
import './Services.css';

const Services = () => {
  const services = [
    {
      icon: '✨',
      title: 'Clareamento Dental',
      description: 'Sistema avançado para um sorriso mais branco e natural em sessões rápidas e seguras.',
      features: ['Sessão única', 'Resultado imediato', 'Sem sensibilidade'],
      gradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
    },
    {
      icon: '🎯',
      title: 'Ortodontia Invisível',
      description: 'Alinhadores transparentes personalizados para correção discreta do sorriso.',
      features: ['Alinhadores transparentes', 'Conforto máximo', 'Higiene facilitada'],
      gradient: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)'
    },
    {
      icon: '💎',
      title: 'Implantes Dentários',
      description: 'Reposição de dentes perdidos com tecnologia 3D para precisão máxima.',
      features: ['Planejamento 3D', 'Garantia estendida', 'Recuperação rápida'],
      gradient: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)'
    },
    {
      icon: '🌟',
      title: 'Limpeza Profissional',
      description: 'Profilaxia completa com equipamentos de última geração para saúde bucal ideal.',
      features: ['Ultrassom', 'Profilaxia', 'Aplicação de flúor'],
      gradient: 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)'
    },
    {
      icon: '💫',
      title: 'Lentes de Contato Dental',
      description: 'Facetas ultra finas que corrigem imperfeições com mínimo desgaste dental.',
      features: ['0.2mm de espessura', 'Cor natural', 'Resistência superior'],
      gradient: 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)'
    },
    {
      icon: '🌈',
      title: 'Odontopediatria',
      description: 'Atendimento especializado para crianças com ambiente lúdico e acolhedor.',
      features: ['Ambiente lúdico', 'Prevenção completa', 'Acompanhamento'],
      gradient: 'linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)'
    }
  ];

  return (
    <section id="services" className="services">
      <div className="container">
        <div className="section-title">
          <span className="section-tag">SERVIÇOS PREMIUM</span>
          <h2>Cuidados Exclusivos para Seu Sorriso</h2>
          <p className="section-subtitle">
            Tecnologia avançada combinada com atendimento personalizado para resultados excepcionais
          </p>
          <div className="title-decoration">
            <div className="decoration-line"></div>
            <div className="decoration-dot"></div>
            <div className="decoration-line"></div>
          </div>
        </div>
        
        <div className="services-grid">
          {services.map((service, index) => (
            <div 
              key={index} 
              className="service-card"
              style={{ '--card-gradient': service.gradient }}
              data-aos="fade-up"
              data-aos-delay={index * 100}
            >
              <div className="card-border"></div>
              <div className="card-shine"></div>
              
              <div className="card-header">
                <div className="service-icon-wrapper">
                  <div className="icon-background" style={{ background: service.gradient }}>
                    <span className="service-icon">{service.icon}</span>
                  </div>
                  <div className="icon-pulse"></div>
                </div>
                <div className="service-title-wrapper">
                  <h3>{service.title}</h3>
                  <div className="title-underline"></div>
                </div>
              </div>
              
              <p className="service-description">{service.description}</p>
              
              <div className="features-list">
                {service.features.map((feature, idx) => (
                  <div key={idx} className="feature-item">
                    <div className="feature-check">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                        <path d="M9 16.17L4.83 12L3.41 13.41L9 19L21 7L19.59 5.59L9 16.17Z" fill="white"/>
                      </svg>
                    </div>
                    <span>{feature}</span>
                  </div>
                ))}
              </div>
              
              <div className="card-footer">
                <a 
                  href="https://wa.me/5511999999999" 
                  className="card-cta"
                  target="_blank" 
                  rel="noopener noreferrer"
                >
                  <span>Saiba mais</span>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                    <path d="M8.59 16.59L13.17 12L8.59 7.41L10 6L16 12L10 18L8.59 16.59Z" fill="currentColor"/>
                  </svg>
                </a>
                <div className="card-badge">
                  <span>PREMIUM</span>
                </div>
              </div>
              
              <div className="card-corner">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                  <path d="M18 6L6 18M6 6L18 18" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                </svg>
              </div>
            </div>
          ))}
        </div>
        
        <div className="services-cta">
  <a 
    href="https://wa.me/5511999999999" 
    className="btn btn-primary btn-large"
    target="_blank" 
    rel="noopener noreferrer"
  >
    {/* Ícone Oficial do WhatsApp */}
    <svg 
      width="20" 
      height="20" 
      viewBox="0 0 448 512" 
      fill="currentColor"
      xmlns="http://www.w3.org/2000/svg"
      style={{ marginRight: '10px' }}
    >
      <path d="M380.9 97.1C339 55.1 283.2 32 223.9 32c-122.4 0-222 99.6-222 222 0 39.1 10.2 77.3 29.6 111L0 480l117.7-30.9c32.4 17.7 68.9 27 106.1 27h.1c122.3 0 224.1-99.6 224.1-222 0-59.3-25.2-115-67.1-157zm-157 341.6c-33.1 0-65.6-8.9-94-25.7l-6.7-4-69.8 18.3L72 359.2l-4.4-7c-18.5-29.4-28.2-63.3-28.2-98.2 0-101.7 82.8-184.5 184.6-184.5 49.3 0 95.6 19.2 130.4 54.1 34.8 34.9 56.2 81.2 56.1 130.5 0 101.8-84.9 184.6-186.6 184.6zm101.2-138.2c-5.5-2.8-32.8-16.2-37.9-18-5.1-1.9-8.8-2.8-12.4 2.8-3.7 5.6-14.3 18-17.6 21.8-3.2 3.7-6.5 4.2-12 1.4-5.5-2.8-23.2-8.5-44.2-27.3-16.4-14.6-27.4-32.7-30.7-38.2-3.2-5.6-.4-8.6 2.4-11.4 2.6-2.5 5.5-6.5 8.3-9.8 2.8-3.3 3.7-5.6 5.5-9.3 1.9-3.7.9-6.9-.5-9.8-1.4-2.8-12.4-29.8-17-41-4.5-10.7-9.1-9.2-12.4-9.4h-10.6c-3.7 0-9.7 1.4-14.8 6.9-5.1 5.6-19.4 19-19.4 46.3 0 27.3 19.9 53.7 22.6 57.4 2.8 3.7 39.1 59.7 94.8 83.8 13.2 5.8 23.5 9.2 31.6 11.8 13.3 4.2 25.4 3.6 35 2.2 10.7-1.5 32.8-13.4 37.4-26.4 4.6-13 4.6-24.1 3.2-26.4-1.3-2.5-5-3.9-10.5-6.6z"/>
    </svg>
    Agende sua consulta agora
  </a>
  <p className="cta-note">Consultoria inicial gratuita via WhatsApp</p>
</div>
      </div>
    </section>
  );
};

export default Services;