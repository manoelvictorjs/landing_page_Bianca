export const formatWhatsAppMessage = (services: string[]) => {
  const message = services.length > 0 
    ? `Olá! Gostaria de agendar: ${services.join(', ')}`
    : 'Olá! Gostaria de mais informações sobre os serviços.';
  return `https://wa.me/554884611506?text=${encodeURIComponent(message)}`;
};
