import { siteContent } from '../../content/site';

export const Testimonials = () => {
  return (
    <section className="py-24 px-8 bg-brand-dark text-brand-cream text-center">
      <div className="max-w-4xl mx-auto">
        {/* Estrelas */}
        <div className="flex justify-center gap-1 mb-8">
          {[...Array(5)].map((_, i) => (
            <span key={i} className="text-brand-gold text-2xl">★</span>
          ))}
        </div>

        {/* Depoimento Único em destaque */}
        <blockquote className="space-y-6">
          <p className="text-3xl md:text-4xl font-serif italic leading-snug">
            "{siteContent.testimonials[0].text}"
          </p>
          <footer className="font-sans uppercase tracking-[0.3em] text-sm opacity-60">
            {siteContent.testimonials[0].author}
          </footer>
        </blockquote>
      </div>
    </section>
  );
};
