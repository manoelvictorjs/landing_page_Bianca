import { siteContent } from '../../content/site';
import { Button } from '../../components/ui/Button';
import { formatWhatsAppMessage } from '../../lib/whatsapp';

export const Contact = () => {
  return (
    <footer className="py-20 px-4 bg-brand-dark text-brand-cream text-center">
      <h2 className="text-4xl font-serif mb-6">Sua vez de <span className="italic text-brand-gold">brilhar</span></h2>
      <p className="mb-2 font-sans">{siteContent.contact.address}</p>
      <p className="mb-2 font-sans">{siteContent.contact.hours}</p>
      <p className="mb-8 font-sans">{siteContent.contact.instagram}</p>
      <Button onClick={() => window.open(formatWhatsAppMessage([]), '_blank')}>
        Chamar no WhatsApp
      </Button>
    </footer>
  );
};
