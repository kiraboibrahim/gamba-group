import type { ImageMetadata } from 'astro';
import adoptionOfTheHeart from '../assets/logos/companies/adoption-of-the-heart.png';
import arianaTradingCongo from '../assets/logos/companies/ariana-trading-congo.png';
import arianaTradingInternational from '../assets/logos/companies/ariana-trading-international.png';
import baselineMinerals from '../assets/logos/companies/baseline-minerals.png';
import comap from '../assets/logos/companies/comap-cooperative-miniere.png';
import gambaBusinessGroupLtd from '../assets/logos/companies/gamba-business-group-ltd.png';
import gambaMiddleEast from '../assets/logos/companies/gamba-business-group-middle-east.png';
import gambaUsa from '../assets/logos/companies/gamba-business-group-usa.png';
import gambaid from '../assets/logos/companies/gambaid.png';
import gambaLogistic from '../assets/logos/companies/gamba-logistic.png';
import gambaMiningCongo from '../assets/logos/companies/gamba-mining-congo.png';
import gambiz from '../assets/logos/companies/gambiz-international.png';
import mineptro from '../assets/logos/companies/mineptro-tanzania.png';

export interface Company {
  name: string;
  /** Only set where the name or the client says what the company does. */
  sector?: string;
  country?: string;
  /** Division page the card links to. */
  division?: string;
  /** Emblem cropped from the company logo; the card shows the initials until it is added. */
  logo?: ImageMetadata;
}

// Order is the order shown on the home page. Logos come from the client's previous site;
// Ariagamba Trading Co. (U) Ltd was removed at the client's request.
// TODO: confirm sectors and countries left blank, and the telecom company from the client's logos.
export const companies: Company[] = [
  { name: 'GAMBA BUSINESS GROUP Ltd', logo: gambaBusinessGroupLtd },
  {
    name: 'GAMBA BUSINESS GROUP Mining Congo S.A',
    sector: 'Mining',
    country: 'DR Congo',
    division: 'mining',
    logo: gambaMiningCongo,
  },
  {
    name: 'GAMBA BUSINESS GROUP MINEPTRO Tanzania Ltd',
    sector: 'Mining & Petroleum',
    country: 'Tanzania',
    division: 'mining',
    logo: mineptro,
  },
  { name: 'Baseline Minerals Ltd', sector: 'Minerals', division: 'mining', logo: baselineMinerals },
  {
    name: 'Coopérative Minière Ariana pour le Développement du Peuple Congolais (C.O.M.A.P)',
    sector: 'Mining cooperative',
    country: 'DR Congo',
    division: 'mining',
    logo: comap,
  },
  { name: 'GAMBA BUSINESS GROUP USA LLC', country: 'USA', logo: gambaUsa },
  { name: 'GAMBA BUSINESS GROUP Middle East LLC', country: 'Middle East', logo: gambaMiddleEast },
  { name: 'Ariana Trading International', sector: 'Trading', logo: arianaTradingInternational },
  { name: 'Ariana Trading International Congo S.A', sector: 'Trading', country: 'DR Congo', logo: arianaTradingCongo },
  { name: 'GAMBIZ International Ltd', logo: gambiz },
  { name: 'GAMBA Logistic Co. Ltd', sector: 'Logistics', division: 'transport', logo: gambaLogistic },
  {
    name: 'ARIAGAMBA Investments Company (U) Ltd',
    sector: 'Food & household products',
    country: 'Uganda',
    division: 'food',
  },
  {
    name: 'ARIAGAMBA Adoption of the Heart ASBL',
    sector: 'Foundation',
    division: 'humanitarian',
    logo: adoptionOfTheHeart,
  },
  { name: 'GAMBAID', sector: 'Humanitarian aid', division: 'humanitarian', logo: gambaid },
];

/** Companies grouped by country, for the "where we operate" section; countryless ones are left out. */
export const companiesByCountry = Object.entries(
  Object.groupBy(
    companies.filter((company) => company.country),
    (company) => company.country!,
  ),
).map(([country, list]) => ({ country, companies: list ?? [] }));

// "the" reads naturally before these names in a sentence.
const withArticle = new Set(['USA', 'Middle East']);

/** Where the companies are, as a sentence list: "DR Congo, Tanzania, the USA, the Middle East and Uganda". */
export const placesList = (() => {
  const names = companiesByCountry.map(({ country }) => (withArticle.has(country) ? `the ${country}` : country));
  return names.length > 1 ? `${names.slice(0, -1).join(', ')} and ${names.at(-1)}` : (names[0] ?? '');
})();
