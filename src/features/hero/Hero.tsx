import { siteContent } from '../../content/site';
import { Button } from '../../components/ui/Button';
import { ArcImage } from '../../components/ui/ArcImage';
import { LiquidBackground } from '../../components/art/LiquidBackground';
import { RotatingSeal } from '../../components/art/RotatingSeal';

export const Hero = () => {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center bg-brand-dark text-brand-cream overflow-hidden">
      <LiquidBackground />
      
      {/* Header/Nav sutil conforme imagem */}
      <nav className="absolute top-0 w-full p-8 flex justify-between items-center max-w-7xl mx-auto z-20">
        <span className="font-serif italic text-xl">{siteContent.hero.name} <span className="not-italic text-sm opacity-60">Nail Designer</span></span>
        <div className="hidden md:flex gap-8 text-sm uppercase tracking-widest opacity-80 font-sans">
          <a href="#portfolio" className="hover:text-brand-gold transition-colors">Portfólio</a>
          <a href="#servicos" className="hover:text-brand-gold transition-colors">Menu</a>
          <a href="#contato" className="hover:text-brand-gold transition-colors">Contato</a>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto grid md:grid-cols-2 items-center gap-12 px-8 pt-20">
        {/* Texto */}
        <div className="text-left">
          <h1 className="text-6xl md:text-8xl font-serif mb-6 leading-tight">
            Arte na <br />
            <span className="italic">ponta</span> <br />
            dos dedos
          </h1>
          <p className="text-lg md:text-xl text-brand-cream/70 mb-10 max-w-sm font-sans leading-relaxed">
            {siteContent.hero.subtitle}
          </p>
          <Button className="!bg-brand-gold hover:scale-105 transition-transform">
            {siteContent.hero.cta} —
          </Button>
        </div>

        {/* Imagem com Selo */}
        <div className="relative w-full max-w-md mx-auto aspect-[3/4]">
          <RotatingSeal />
          <ArcImage 
            src="/images/portfolio/foto_de_unha_1.avif" 
            alt="Nail Art destaque" 
            className="w-full h-full border-4 border-brand-cream/10" 
          />
        </div>
      </div>
    </section>
  );
};
