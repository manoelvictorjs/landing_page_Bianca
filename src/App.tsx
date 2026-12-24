import { Hero } from './features/hero/Hero';
import { GoldenBand } from './components/art/GoldenBand';
import { About } from './features/about/About';
import { Portfolio } from './features/portfolio/Portfolio';
import { Services } from './features/services/Services';
import { FAQ } from './features/faq/FAQ';
import { Testimonials } from './features/testimonials/Testimonials';
import { Contact } from './features/contact/Contact';
import { DripDivider } from './components/art/DripDivider';
import { FixedWhatsAppButton } from './components/ui/FixedWhatsAppButton';

function App() {
  return (
    <main className="min-h-screen selection:bg-brand-gold selection:text-brand-dark bg-brand-cream overflow-x-hidden">
      {/* 1. Hero */}
      <Hero />
      
      {/* 2. Faixa Dourada */}
      <GoldenBand />
      
      {/* 3. A Artista */}
      <About />
      
      {/* 4. Portfólio */}
      <div id="portfolio">
        <Portfolio />
      </div>

      {/* Divisor para Seção de Serviços (Creme -> Azul Escuro) */}
      <div className="bg-brand-cream text-brand-dark">
        <DripDivider fill="#0B162A" />
      </div>
      
      {/* 5. Serviços (Azul Escuro) */}
      <div id="servicos">
        <Services />
      </div>

      {/* Divisor para FAQ (Azul Escuro -> Creme) */}
      <div className="bg-brand-dark text-brand-cream">
        <DripDivider fill="#FBF1EC" className="rotate-180" />
      </div>
      
      {/* 6. FAQ (Creme) */}
      <FAQ />
      
      {/* Divisor para Depoimentos (Creme -> Azul Escuro) */}
      <div className="bg-brand-cream text-brand-dark">
        <DripDivider fill="#0B162A" />
      </div>

      {/* 7. Depoimentos (Azul Escuro) */}
      <Testimonials />
      
      {/* 8. Contato (Azul Escuro) */}
      <div id="contato">
        <Contact />
      </div>

      <FixedWhatsAppButton />
    </main>
  );
}

export default App;
