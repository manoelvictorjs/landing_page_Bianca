import { siteContent } from '../content/site';

const DEFAULT_MESSAGE = 'Olá! Gostaria de mais informações sobre os serviços.';

export const formatWhatsAppMessage = (services: string[]) => {
  const message =
    services.length > 0
      ? `Olá! Gostaria de agendar: ${services.join(', ')}.`
      : DEFAULT_MESSAGE;
  const phone = siteContent.contact.whatsapp.replace(/\D/g, '');
  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
};
