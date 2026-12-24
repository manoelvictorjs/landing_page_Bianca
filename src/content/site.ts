import type { SiteContent } from '../types/index';

export const siteContent: SiteContent = {
  hero: {
    name: 'Bianca S.B',
    title: 'Arte na ponta dos dedos',
    subtitle: 'Nail design autoral em um espaço exclusivo, com foco na sua beleza.',
    cta: 'Reservar meu horário',
  },
  about: {
    text: 'Com anos de dedicação à arte das unhas, busco elevar a autoestima de cada cliente através de um atendimento personalizado. Especialista em técnicas modernas, prezo pela saúde, durabilidade e sofisticação em cada detalhe.',
    image: '/images/profile/foto_de_perfil.avif',
  },
  services: [
    { id: '1', name: 'Alongamento em gel', price: 'R$ 150,00', duration: '2h 30min' },
    { id: '2', name: 'Banho de gel', price: 'R$ 90,00', duration: '1h 30min' },
    { id: '3', name: 'Esmaltação em gel', price: 'R$ 60,00', duration: '1h' },
    { id: '4', name: 'Nail art', price: 'A partir de R$ 10,00', duration: '15min' },
  ],
  portfolio: [
    { id: '1', category: 'Alongamento', image: '/images/portfolio/foto_de_unha_1.avif' },
    { id: '2', category: 'Francesinha', image: '/images/portfolio/foto_de_unha_2.avif' },
    { id: '3', category: 'Nail art', image: '/images/portfolio/foto_de_unha_3.avif' },
    { id: '4', category: 'Cromado', image: '/images/portfolio/foto_de_unha_4.avif' },
    { id: '5', category: 'Alongamento', image: '/images/portfolio/foto_de_unha_5.avif' },
    { id: '6', category: 'Francesinha', image: '/images/portfolio/foto_de_unha_6.avif' },
    { id: '7', category: 'Nail art', image: '/images/portfolio/foto_de_unha_7.avif' },
    { id: '8', category: 'Cromado', image: '/images/portfolio/foto_de_unha_8.avif' },
    { id: '10', category: 'Alongamento', image: '/images/portfolio/foto_de_unha_10.avif' },
    { id: '11', category: 'Francesinha', image: '/images/portfolio/foto_de_unha_11.avif' },
  ],
  faq: [
    { question: 'Quanto tempo dura?', answer: 'A manutenção é recomendada a cada 20 a 30 dias.' },
    { question: 'Precisa de sinal?', answer: 'Sim, solicitamos um sinal para garantir o agendamento.' },
    { question: 'Como cuidar em casa?', answer: 'Evite produtos abrasivos e não use as unhas como ferramentas.' },
  ],
  testimonials: [
    { text: 'A Bianca é impecável! Nunca vi um trabalho tão detalhista.', author: 'Cliente Satisfeita' },
  ],
  contact: {
    address: 'Seu endereço aqui',
    hours: 'Seg-Sáb: 09h às 19h',
    instagram: '@biancasb_nails',
    whatsapp: '+554884611506',
  },
};
