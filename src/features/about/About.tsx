import { siteContent } from '../../content/site';
import { ArcImage } from '../../components/ui/ArcImage';

export const About = () => {
  return (
    <section className="py-24 px-8 bg-brand-cream">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-center">
        {/* Imagem em arco */}
        <div className="relative">
          <ArcImage 
            src={siteContent.about.image} 
            alt="Bianca S.B" 
            className="w-full max-w-sm mx-auto shadow-2xl" 
          />
        </div>

        {/* Texto */}
        <div className="space-y-6">
          <p className="text-brand-dark/40 uppercase tracking-[0.2em] text-xs font-sans">A Artista</p>
          <h2 className="text-5xl md:text-6xl font-serif text-brand-dark leading-tight">
            Cada unha, <br />
            <span className="italic text-brand-DEFAULT">um detalhe seu</span>
          </h2>
          <p className="text-xl text-brand-dark/70 font-sans leading-relaxed max-w-lg">
            {siteContent.about.text}
          </p>
          <div className="pt-4">
             <p className="text-brand-dark/50 italic font-serif">Nail design autoral e exclusivo.</p>
          </div>
        </div>
      </div>
    </section>
  );
};
