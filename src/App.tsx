import { Hero } from './features/hero/Hero';
import { About } from './features/about/About';
import { Portfolio } from './features/portfolio/Portfolio';
import { Services } from './features/services/Services';
import { FAQ } from './features/faq/FAQ';
import { Testimonials } from './features/testimonials/Testimonials';
import { Contact } from './features/contact/Contact';
import { FixedWhatsAppButton } from './components/ui/FixedWhatsAppButton';

function App() {
  return (
    <main className="min-h-screen bg-brand-cream relative">
      <Hero />
      <About />
      <Portfolio />
      <Services />
      <FAQ />
      <Testimonials />
      <Contact />
      <FixedWhatsAppButton />
    </main>
  );
}

export default App;
