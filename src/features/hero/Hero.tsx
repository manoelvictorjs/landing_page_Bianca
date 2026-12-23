import { siteContent } from '../../content/site';
import { Button } from '../../components/ui/Button';
import { ArcImage } from '../../components/ui/ArcImage';
import { LiquidBackground } from '../../components/art/LiquidBackground';

export const Hero = () => {
  return (
    <section className="relative min-h-[90vh] flex flex-col items-center justify-center pt-20 px-4 text-center">
      <LiquidBackground />
      <h1 className="text-5xl md:text-7xl font-serif text-brand-dark mb-4">
        {siteContent.hero.title}
      </h1>
      <p className="text-lg md:text-xl text-brand-dark/80 mb-8 max-w-md mx-auto">
        {siteContent.hero.subtitle}
      </p>
      <Button>{siteContent.hero.cta}</Button>
      
      <div className="mt-12 w-64 h-80">
        <ArcImage src="/images/portfolio/foto_de_unha_1.avif" alt="Nail Art destaque" />
      </div>
    </section>
  );
};
