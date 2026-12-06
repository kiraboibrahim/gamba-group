export const site = {
  name: 'GAMBA GROUP',
  tagline: 'Your trusted business partner',
  // The client's wording and order (1 Dec 2026).
  regions: ['East Africa', 'Middle East', 'Europe', 'Asia', 'USA'],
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

/** "East Africa, the Middle East, Europe, Asia and the USA" */
export const regionsSentence = (() => {
  const names = site.regions.map((region) => (['Middle East', 'USA'].includes(region) ? `the ${region}` : region));
  return `${names.slice(0, -1).join(', ')} and ${names.at(-1)}`;
})();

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

// Accounts the client is setting up (6 Dec 2026). Each one shows on the site once its address is filled in.
export const socials = [
  { name: 'TikTok', url: '' },
  { name: 'Instagram', url: '' },
  { name: 'YouTube', url: '' },
] as const;
