import React from 'react';
import { MapPin, Clock, Phone, Navigation } from 'lucide-react';
import './Contact.css';

export default function Contact() {
  const handleOpenMaps = (e) => {
    e.preventDefault();
    const address = encodeURIComponent('Rua das Flores, 123 - Centro, Itajobi - SP');
    // Corrigi a URL para o formato padrão do Google Maps
    window.open(`https://www.google.com/maps/search/?api=1&query=${address}`, '_blank');
  };

  return (
    <section className="contact" id="contato">
      <div className="contact-container">
        <div className="contact-header" data-aos="fade-up">
          <h2>Fale <span>Conosco</span></h2>
          <p>Estamos prontos para cuidar do seu sorriso com o carinho que você merece.</p>
        </div>

        <div className="contact-main-grid">
          {/* Lado Esquerdo: Cards de Informação */}
          <div className="contact-cards" data-aos="fade-right">
            <div className="info-card">
              <div className="card-icon">
                <MapPin size={24} />
              </div>
              <div className="card-content">
                <h3>Localização</h3>
                <p>Rua das Flores, 123 - Centro</p>
                <span>Itajobi - SP | 17260-000</span>
                <small>Estacionamento gratuito no local</small>
              </div>
            </div>

            <div className="info-card">
              <div className="card-icon">
                <Clock size={24} />
              </div>
              <div className="card-content">
                <h3>Horários</h3>
                <p>Segunda a Sexta: 08h às 18h</p>
                <span>Sábados: 08h às 12h</span>
                <small className="urgency">Atendimento de urgência disponível</small>
              </div>
            </div>

            <div className="info-card">
              <div className="card-icon">
                <Phone size={24} />
              </div>
              <div className="card-content">
                <h3>Contato Direto</h3>
                <p>(11) 97064-3717</p>
                <span>WhatsApp disponível 24h</span>
              </div>
            </div>
          </div>

          {/* Lado Direito: Mapa Visual Moderno */}
          <div className="contact-map-visual" data-aos="fade-left">
            <div className="map-glass-card">
              <div className="map-header">
                <div className="dot"></div>
                <span>Google Maps Ativo</span>
              </div>
              <div className="map-body">
                <MapPin className="floating-pin" size={48} />
                <p>Clique abaixo para abrir a rota no seu GPS</p>
                <button onClick={handleOpenMaps} className="btn-maps">
                  <Navigation size={20} />
                  Ver Rota no Mapa
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* CTA Bottom */}
        <div className="contact-footer-cta" data-aos="zoom-in">
          <div className="cta-box">
            <div className="cta-text">
              <h3>Agende agora pelo WhatsApp</h3>
              <p>Resposta rápida e agendamento simplificado.</p>
            </div>
            <a 
              href="https://wa.me/5511970643717" 
              className="whatsapp-button"
              target="_blank"
              rel="noopener noreferrer"
            >
              {/* Ícone Oficial do WhatsApp */}
              <svg 
                width="22" 
                height="22" 
                viewBox="0 0 448 512" 
                fill="currentColor"
                xmlns="http://www.w3.org/2000/svg"
                style={{ marginRight: '10px' }}
              >
                <path d="M380.9 97.1C339 55.1 283.2 32 223.9 32c-122.4 0-222 99.6-222 222 0 39.1 10.2 77.3 29.6 111L0 480l117.7-30.9c32.4 17.7 68.9 27 106.1 27h.1c122.3 0 224.1-99.6 224.1-222 0-59.3-25.2-115-67.1-157zm-157 341.6c-33.1 0-65.6-8.9-94-25.7l-6.7-4-69.8 18.3L72 359.2l-4.4-7c-18.5-29.4-28.2-63.3-28.2-98.2 0-101.7 82.8-184.5 184.6-184.5 49.3 0 95.6 19.2 130.4 54.1 34.8 34.9 56.2 81.2 56.1 130.5 0 101.8-84.9 184.6-186.6 184.6zm101.2-138.2c-5.5-2.8-32.8-16.2-37.9-18-5.1-1.9-8.8-2.8-12.4 2.8-3.7 5.6-14.3 18-17.6 21.8-3.2 3.7-6.5 4.2-12 1.4-5.5-2.8-23.2-8.5-44.2-27.3-16.4-14.6-27.4-32.7-30.7-38.2-3.2-5.6-.4-8.6 2.4-11.4 2.6-2.5 5.5-6.5 8.3-9.8 2.8-3.3 3.7-5.6 5.5-9.3 1.9-3.7.9-6.9-.5-9.8-1.4-2.8-12.4-29.8-17-41-4.5-10.7-9.1-9.2-12.4-9.4h-10.6c-3.7 0-9.7 1.4-14.8 6.9-5.1 5.6-19.4 19-19.4 46.3 0 27.3 19.9 53.7 22.6 57.4 2.8 3.7 39.1 59.7 94.8 83.8 13.2 5.8 23.5 9.2 31.6 11.8 13.3 4.2 25.4 3.6 35 2.2 10.7-1.5 32.8-13.4 37.4-26.4 4.6-13 4.6-24.1 3.2-26.4-1.3-2.5-5-3.9-10.5-6.6z"/>
              </svg>
              Iniciar Conversa
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}