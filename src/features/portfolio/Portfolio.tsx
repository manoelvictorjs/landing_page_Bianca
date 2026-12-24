import { siteContent } from '../../content/site';
import { SectionTitle } from '../../components/ui/SectionTitle';
import { ArcImage } from '../../components/ui/ArcImage';

export const Portfolio = () => {
  return (
    <section className="py-24 px-8 bg-brand-cream">
      <div className="max-w-6xl mx-auto">
        <div className="text-left mb-12">
          <p className="text-brand-dark/40 uppercase tracking-[0.2em] text-xs font-sans mb-2">Portfólio</p>
          <h2 className="text-5xl font-serif text-brand-dark">
            Trabalhos <br />
            <span className="italic text-brand-DEFAULT">recentes</span>
          </h2>
        </div>

        {/* Grid de 5 colunas conforme imagem desktop */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
          {siteContent.portfolio.map((item) => (
            <div key={item.id} className="group cursor-pointer">
              <div className="aspect-[3/4] overflow-hidden rounded-t-full rounded-b-full transition-transform duration-500 group-hover:scale-[1.02]">
                <img 
                  src={item.image} 
                  alt={`Nail Art ${item.category}`} 
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
