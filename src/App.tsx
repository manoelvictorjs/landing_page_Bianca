import { Hero } from './features/hero/Hero';
import { GoldenBand } from './components/art/GoldenBand';
import { About } from './features/about/About';
import { Portfolio } from './features/portfolio/Portfolio';
import { Services } from './features/services/Services';
import { FAQ } from './features/faq/FAQ';
import { Testimonials } from './features/testimonials/Testimonials';
import { Contact } from './features/contact/Contact';
import { WaveDivider } from './components/art/WaveDivider';
import { FixedWhatsAppButton } from './components/ui/FixedWhatsAppButton';

function App() {
  return (
    <main className="min-h-screen overflow-x-hidden bg-brand-cream selection:bg-brand-gold selection:text-brand-dark">
      {/* 1. Hero */}
      <Hero />

      {/* 2. Faixa dourada */}
      <GoldenBand />

      {/* 3. A Artista */}
      <About />

      {/* 4. Portfólio */}
      <Portfolio />

      {/* Onda Creme -> Azul Escuro */}
      <WaveDivider className="bg-brand-cream" fill="#142B42" />

      {/* 5. Serviços (Azul Escuro) */}
      <Services />

      {/* 6. FAQ (Creme) */}
      <FAQ />

      {/* 7. Depoimentos (Azul) */}
      <Testimonials />

      {/* Onda Azul -> Azul Escuro */}
      <WaveDivider className="bg-brand-blue" fill="#142B42" />

      {/* 8. Contato (Azul Escuro) */}
      <div id="contato">
        <Contact />
      </div>

      <FixedWhatsAppButton />
    </main>
  );
}

export default App;
