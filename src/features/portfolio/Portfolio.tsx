import { siteContent } from '../../content/site';
import { SectionTitle } from '../../components/ui/SectionTitle';
import { ArcImage } from '../../components/ui/ArcImage';

export const Portfolio = () => {
  return (
    <section className="py-20 px-4 bg-brand-cream">
      <SectionTitle title="Trabalhos recentes" />
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-5xl mx-auto">
        {siteContent.portfolio.map((item) => (
          <ArcImage key={item.id} src={item.image} alt={`Nail Art ${item.category}`} className="h-48" />
        ))}
      </div>
    </section>
  );
};
