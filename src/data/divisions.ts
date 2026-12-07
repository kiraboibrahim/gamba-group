import type { ImageMetadata } from 'astro';
import type { IconName } from '../lib/icons';
import humanitarianSchool from '../assets/gallery/humanitarian/photo-05.jpg';
import miningSite from '../assets/gallery/mining/photo-09.jpg';

export interface Division {
  slug: string;
  name: string;
  summary: string;
  icon: IconName;
  /** Division logo in src/assets/logos; the client sent these as one-page PDFs. */
  logo?: ImageMetadata;
  /** Gallery album to link from the division page, if it has one. */
  album?: string;
  /** Page heading when it differs from the name. */
  title?: string;
  /** Picture under the page heading. */
  image?: ImageMetadata;
  /** Picture behind the page heading. */
  background?: ImageMetadata;
  /** Opening line of the page; a general enquiry line when unset. */
  headline?: string;
  /** Paragraphs under the headline; a general paragraph when unset. */
  body?: string[];
  sections?: { title: string; body: string[] }[];
  /** Closing paragraphs after the sections. */
  notes?: string[];
}

// Mining, Food, Transport, Healthcare and Humanitarian text is the client's (1 and 3 Dec 2026); the other summaries are drafts.
export const divisions: Division[] = [
  {
    slug: 'mining',
    name: 'Mining',
    icon: 'Pickaxe',
    summary: 'Mineral exploration, mining, processing and mineral trading.',
    album: 'mining',
    title: 'Mining and Mineral Resources',
    image: miningSite,
    headline: "Unlocking the potential of Africa's mineral resources.",
    body: [
      'Gamba Group Mining Division is a diversified mining enterprise engaged in mineral exploration, mining, processing, and mineral trading.',
      'We are CEEC, ICGLR, ITSCI, and OCC conformity certified.',
    ],
    sections: [
      {
        title: 'Coltan',
        body: [
          'Coltan is an important mineral resource in the global supply chain for tantalum, a metal valued for its specialised applications across electronics, industrial technology, aerospace, and other advanced industries.',
          'We obtain coltan from our mines in Territoire Kalemie and Territoire Nyunzu, Tanganyika Province, DRC, where we hold mining concessions from the government of DRC.',
          'We have a monthly production capacity of 100 tons with a future projection of 500 tons per month.',
        ],
      },
      {
        title: 'Gold',
        body: [
          "Gold remains one of the world's most recognised precious metals, serving investment, industrial, jewellery, and financial markets.",
          'Our gold is sourced from our mines, over which we hold mining concessions from the government of DRC. Our mines are located in Kalemie, Tanganyika province, DRC.',
          'We aim to establish professional commercial relationships through transparent engagement, verifiable product information, appropriate documentation, and responsible mining practices.',
        ],
      },
    ],
    notes: [
      'Product form, purity specifications, assay documentation, availability, and commercial terms are provided for qualified commercial enquiries, subject to availability and applicable requirements.',
      'For supply enquiries and business discussions, please contact our commercial team.',
    ],
  },
  {
    slug: 'petroleum',
    name: 'Petroleum',
    icon: 'Fuel',
    summary: 'Supply and distribution of petroleum products across the region.',
  },
  {
    slug: 'food',
    name: 'Food',
    icon: 'Wheat',
    summary: 'Transforming agricultural resources into quality food products.',
    album: 'food',
  },
  {
    slug: 'real-estate',
    name: 'Real Estate',
    icon: 'Building2',
    summary: 'Land, residential and commercial property development and management.',
  },
  {
    slug: 'construction-machinery',
    name: 'Construction & Machinery',
    icon: 'Construction',
    summary: 'Construction works and the supply and hire of heavy machinery.',
  },
  {
    slug: 'transport',
    name: 'Transport',
    icon: 'Truck',
    summary: 'Transportation solutions for industries, business, and regional markets.',
    headline: 'Moving business, connecting markets.',
    body: [
      'Gamba Group Transportation and Logistics Division was established to provide transportation solutions for industrial, agricultural, construction, and commercial markets.',
      'Operating its own fleet, the division focuses on the transportation of minerals, mining equipment, agricultural produce, food products, and general commercial cargo.',
      "Our operations are designed to support the group's diversified business interests while serving the transportation requirements of external customers across East Africa and expanding regional markets.",
    ],
  },
  {
    slug: 'healthcare',
    name: 'Healthcare',
    icon: 'HeartPulse',
    summary:
      'Delivering health care services focused on quality, professionalism, accessibility and improved health outcomes.',
    title: 'Health Care',
    body: [
      'Our health care service is committed to supporting the delivery of professional medical services and contributing to improved health care access.',
      'We seek to provide services that respond to the needs of individuals, families, businesses, and communities.',
      'Our approach is guided by professionalism, patient-centred care, responsible health care practices, and a commitment to improving health outcomes.',
    ],
  },
  {
    slug: 'finance',
    name: 'Finance',
    icon: 'Landmark',
    summary: 'Financial services that support businesses and individuals to grow.',
  },
  {
    slug: 'tourism',
    name: 'Tourism',
    icon: 'Plane',
    summary: 'Travel and hospitality services across East Africa and beyond.',
  },
  {
    slug: 'humanitarian',
    name: 'Humanitarian',
    icon: 'HandHeart',
    summary: 'Humanitarian assistance, community empowerment and sustainable development through the Adoption of the Heart Program.',
    album: 'humanitarian',
    background: humanitarianSchool,
    headline: 'Adoption of the Heart Program.',
    body: [
      'The Adoption of the Heart Program is a commitment to humanitarian assistance, community empowerment, and sustainable development, undertaken by Gamba Group.',
      '10% of the Net Profit of Gamba Business Group Mining S.A. is given to help children in Uganda and DRC. We have started with Uganda and DRC because of our presence in said countries, but we plan on spreading our footprint to South Sudan, Somalia, Central African Republic, Palestine, and Syria.',
      'We help through scholarships paid directly to the school accounts, school building, community medical outreach, health care access, and medical assistance activities. Food assistance, livelihood support, and initiatives that help vulnerable households.',
      'Community development through access to clean water, sanitation, community infrastructure, and sustainable development.',
    ],
  },
];
