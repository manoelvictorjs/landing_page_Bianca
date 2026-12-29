import type { SiteContent } from '../types/index';

const nomeCidade = 'Florianópolis'; // troque aqui

const cidade = {
  nome: nomeCidade,
  mapaUrl: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(nomeCidade)}`,
};

export const siteContent: SiteContent = {
  hero: {
    name: 'Bianca S.B',
    title: 'Arte na ponta dos dedos',
    subtitle: 'Nail design autoral em',
    city: cidade,
    subtitleEnd: ', no seu horário.',
    cta: 'Reservar meu horário',
  },
  about: {
    text: 'Com anos de dedicação à arte das unhas, busco elevar a autoestima de cada cliente através de um atendimento personalizado. Especialista em técnicas modernas, prezo pela saúde, durabilidade e sofisticação em cada detalhe.',
    image: '/images/profile/foto_de_perfil.avif',
  },
  services: [
    { id: '1', name: 'Alongamento molde f1', price: 'R$ 110,00', duration: '3h 45min' },
    { id: '2', name: 'Banho de gel', price: 'R$ 80,00', duration: '1h 30min' },
    { id: '3', name: 'Blindagem', price: 'R$ 60,00', duration: '1h 30min' },
    { id: '4', name: 'Nail art', price: 'A partir de R$ 10,00', duration: '30min' },
  ],
  portfolio: [
    { id: '1', category: 'Alongamento', image: '/images/portfolio/foto_de_unha_1.avif' },
    { id: '11', category: 'Francesinha', image: '/images/portfolio/foto_de_unha_11.avif' },
    { id: '5', category: 'Nail art', image: '/images/portfolio/foto_de_unha_5.avif' },
    { id: '9', category: 'Cromado', image: '/images/portfolio/foto_de_unha_9.jpeg' },
    { id: '10', category: 'Alongamento', image: '/images/portfolio/foto_de_unha_10.avif' },
    { id: '7', category: 'Alongamento', image: '/images/portfolio/foto_de_unha_7.avif' },
    { id: '8', category: 'Francesinha', image: '/images/portfolio/foto_de_unha_8.avif' },
    { id: '3', category: 'Nail art', image: '/images/portfolio/foto_de_unha_3.avif' },
    { id: '6', category: 'Cromado', image: '/images/portfolio/foto_de_unha_6.avif' },
    { id: '4', category: 'Alongamento', image: '/images/portfolio/foto_de_unha_4.avif' },
  ],
  faq: [
    {
      question: 'Quanto tempo dura?',
      answer: 'Manutenção recomendada a cada 20 a 30 dias.',
    },
    {
      question: 'Precisa de sinal?',
      answer: 'Sim, solicitamos um sinal via Pix para garantir o seu horário na agenda.',
    },
    {
      question: 'Como cuidar em casa?',
      answer: 'Hidrate as cutículas diariamente, evite produtos abrasivos e não use as unhas como ferramentas.',
    },
  ],
  testimonials: [
    {
      text: 'A Bianca é impecável! Saí com as unhas dos sonhos.',
      author: 'Cliente Satisfeita',
    },
  ],
  contact: {
    address: 'Servidão Aali - Capoeiras, Florianópolis - SC, 88085-015',
    hours: 'Seg-Sáb: 09h às 19h',
    instagram: '@_nailsbsb',
    whatsapp: '+554884611506',
    mapEmbedUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3535.4851211181655!2d-48.59020962369796!3d-27.60946282136005!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x9527357065365555%3A0x673d3f9e9a4f4e7d!2sServid%C3%A3o%20Aali%2C%2088%20-%20Capoeiras%2C%20Florian%C3%B3polis%20-%20SC%2C%2088085-015!5e0!3m2!1spt-BR!2sbr!4v1703882745000!5m2!1spt-BR!2sbr',
  },
};
