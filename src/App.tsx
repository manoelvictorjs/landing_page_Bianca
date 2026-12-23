import { Hero } from './features/hero/Hero';
import { About } from './features/about/About';
import { Portfolio } from './features/portfolio/Portfolio';
import { Services } from './features/services/Services';

function App() {
  return (
    <main className="min-h-screen bg-brand-cream">
      <Hero />
      <About />
      <Portfolio />
      <Services />
    </main>
  );
}

export default App;
