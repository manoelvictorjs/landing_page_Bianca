import { formatWhatsAppMessage } from '../../lib/whatsapp';

export const FixedWhatsAppButton = () => (
  <a 
    href={formatWhatsAppMessage([])}
    target="_blank"
    rel="noopener noreferrer"
    className="md:hidden fixed bottom-6 right-6 z-50 bg-brand-gold text-brand-dark px-6 py-3 rounded-full shadow-lg font-semibold text-sm"
  >
    WhatsApp
  </a>
);
