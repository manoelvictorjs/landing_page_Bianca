import { siteContent } from '../../content/site';
import { ArcImage } from '../../components/ui/ArcImage';

export const About = () => {
  return (
    <section className="py-20 px-4 bg-brand-cream">
      <div className="max-w-4xl mx-auto flex flex-col md:flex-row items-center gap-12">
        <ArcImage src={siteContent.about.image} alt="Bianca S.B" className="w-72 h-72" />
        <div>
          <h2 className="text-4xl font-serif text-brand-dark mb-6 italic">Cada unha, <span className="not-italic text-brand-DEFAULT">um detalhe seu</span></h2>
          <p className="text-lg text-brand-dark/80 font-sans leading-relaxed">{siteContent.about.text}</p>
        </div>
      </div>
    </section>
  );
};
