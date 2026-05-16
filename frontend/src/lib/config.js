// Central business config — edit these to change WhatsApp number, socials, etc.
export const BUSINESS = {
  name: 'Nova iPhone Store',
  tagline: 'Tu próximo iPhone empieza con una experiencia premium',
  // International format without + or spaces (used by wa.me)
  whatsappNumber: '5491123456789',
  whatsappDisplay: '+54 9 11 2345-6789',
  instagram: '@novaiphonestore',
  instagramUrl: 'https://instagram.com/novaiphonestore',
  email: 'hola@novaiphonestore.com',
  location: 'Showroom Buenos Aires, Argentina',
  hours: 'Lun a Sáb · 10:00 a 20:00 hs',
  stats: {
    sold: '+500',
    rating: '4.9',
    warranty: 'Garantía incluida',
  },
};

export const NAV = [
  { to: '/', label: 'Inicio' },
  { to: '/catalogo', label: 'Catálogo' },
  { to: '/comparador', label: 'Comparador' },
  { to: '/financiacion', label: 'Financiación' },
  { to: '/garantia', label: 'Garantía' },
  { to: '/contacto', label: 'Contacto' },
];
