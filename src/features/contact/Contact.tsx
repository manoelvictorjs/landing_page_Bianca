import { siteContent } from '../../content/site';

export const Contact = () => {
  return (
    <footer className="py-24 px-8 bg-brand-dark text-brand-cream text-center border-t border-brand-cream/5">
      <div className="max-w-4xl mx-auto space-y-12">
        <h2 className="text-5xl md:text-6xl font-serif leading-tight">
          Sua vez de <br />
          <span className="italic text-brand-gold">brilhar</span>
        </h2>

        <div className="space-y-2 font-sans opacity-80">
          <p>{siteContent.contact.address}</p>
          <p>{siteContent.contact.hours}</p>
          <p className="text-brand-gold">{siteContent.contact.instagram}</p>
        </div>

        <div className="pt-4">
          <a 
            href={`https://wa.me/${siteContent.contact.whatsapp.replace(/\D/g, '')}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block px-12 py-4 bg-brand-gold text-brand-dark font-bold rounded-full hover:scale-105 transition-transform text-lg"
          >
            Chamar no WhatsApp →
          </a>
        </div>
        
        <div className="pt-20 opacity-30 text-xs uppercase tracking-widest">
          © {new Date().getFullYear()} {siteContent.hero.name} • Todos os direitos reservados
        </div>
      </div>
    </footer>
  );
};
