// App.jsx
import React from 'react';

// Import de Estilos Globais
import './App.css';
// REMOVA ESTA LINHA: import { root } from 'lucid-react';

// Import de Componentes de Interface
import Navbar from './components/Navbar';
import WhatsAppFloat from './components/WhatsAppFloat';

// Import das Seções da Landing Page
import Hero from './sections/Hero';
import Authority from './sections/Sobre'; // Diferenciais da clínica
import Services from './sections/Services';
import CTASection from './sections/CTA'; // Chamada final
import Contact from './sections/Contact'; // Informações de contato
import Footer from './sections/Footer';

function App() {
  return (
    <div className="app-wrapper">
      {/* Componentes fixos/navegação */}
      <Navbar />
      <WhatsAppFloat />

      {/* Conteúdo da Página */}
      <main>
        <Hero />
        
        {/* Seção de Autoridade: Fotos do consultório e diferenciais */}
        <Authority />
        
        {/* Seção de Serviços: Lista de tratamentos */}
        <Services />
        
        {/* Seção CTA: Chamada forte para o WhatsApp */}
        <CTASection />
        
        {/* Seção Contato: Endereço e mapa/info */}
        <Contact />
      </main>

      {/* Rodapé com links e copyright fictício */}
      <Footer />
    </div>
  );
}

export default App;