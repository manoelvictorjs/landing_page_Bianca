import { siteContent } from '../../content/site';
import { SectionTitle } from '../../components/ui/SectionTitle';

export const Testimonials = () => {
  return (
    <section className="py-20 px-4 bg-brand-DEFAULT text-brand-cream text-center">
      <SectionTitle title="Depoimentos" />
      <div className="max-w-2xl mx-auto italic font-serif text-xl">
        "{siteContent.testimonials[0].text}"
        <p className="mt-4 font-sans text-sm not-italic uppercase tracking-widest">{siteContent.testimonials[0].author}</p>
      </div>
    </section>
  );
};
