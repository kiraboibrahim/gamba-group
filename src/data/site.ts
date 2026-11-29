export const site = {
  name: 'GAMBA GROUP',
  tagline: 'Your trusted business partner',
  regions: ['East Africa', 'Middle East', 'Asia', 'Europe', 'USA'],
  founded: 2014,
  founder: 'Mr Alexandre KIGAMBINEZA',
  description:
    'GAMBA GROUP of Companies is a multi-sector business group operating across East Africa, the Middle East, Asia, Europe and the USA, in mining, food, real estate, construction, transport, petroleum, healthcare, finance, tourism and humanitarian work.',
  contact: {
    office: 'Plot 644, Kito-Kiganda, Mukono, Uganda',
    poBox: 'P.O Box 671 Mukono, Uganda',
    phone: '+256 783 605 183',
    whatsapp: '+250 788 359 535',
    email: 'gambabusinessgroup@gmail.com',
  },
};

export const whatsappLink = (message = 'Hello GAMBA GROUP, I would like to make an enquiry.') =>
  `https://wa.me/${site.contact.whatsapp.replace(/\D/g, '')}?text=${encodeURIComponent(message)}`;

export const telLink = (phone: string) => `tel:${phone.replace(/\s/g, '')}`;

export const nav = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About' },
  { href: '/divisions', label: 'Divisions' },
  { href: '/team', label: 'Team' },
  { href: '/gallery', label: 'Gallery' },
];
