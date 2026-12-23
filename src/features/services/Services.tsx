import { siteContent } from '../../content/site';
import { SectionTitle } from '../../components/ui/SectionTitle';

export const Services = () => {
  return (
    <section className="py-20 px-4 bg-brand-dark text-brand-cream">
      <SectionTitle title="Monte seu atendimento" />
      <div className="max-w-2xl mx-auto space-y-6">
        {siteContent.services.map((service) => (
          <div key={service.id} className="flex justify-between items-center border-b border-brand-cream/20 pb-4">
            <div>
              <h3 className="text-xl font-serif">{service.name}</h3>
              <p className="text-sm opacity-70">{service.duration}</p>
            </div>
            <span className="font-semibold text-brand-gold">{service.price}</span>
          </div>
        ))}
      </div>
    </section>
  );
};
