import type { ImageMetadata } from "astro";
import adoptionOfTheHeart from "../assets/logos/companies/ariagamba-adoption-of-the-heart.png";
import ariagambaInvestments from "../assets/logos/companies/ariagamba-investments.png";
import ariagambaTelecom from "../assets/logos/companies/ariagamba-telecom-congo.png";
import arianaTrading from "../assets/logos/companies/ariana-trading-international.png";
import cooperativeMiniere from "../assets/logos/companies/cooperative-miniere-ariagamba.png";
import gambaBusinessGroupLtd from "../assets/logos/companies/gamba-business-group-ltd.png";
import gambaMiddleEast from "../assets/logos/companies/gamba-business-group-middle-east.png";
import gambaCivilEngineering from "../assets/logos/companies/gamba-civil-engineering-congo.png";
import gambaLogistics from "../assets/logos/companies/gamba-logistics.png";
import gambaMiningCongo from "../assets/logos/companies/gamba-mining-congo.png";
import mineptro from "../assets/logos/companies/mineptro-tanzania.png";

export interface Company {
  name: string;
  /** Only set where the name or the client says what the company does. */
  sector?: string;
  /** Left out where the client doesn't want the company under a country. */
  country?: string;
  /** Division page the card links to. */
  division?: string;
  logo?: ImageMetadata;
}

// The client's list of 1 Dec 2026, grouped by country in the order they sent it.
export const companies: Company[] = [
  {
    name: "GAMBA Logistics Co. Ltd",
    sector: "Logistics",
    country: "Rwanda",
    division: "transport",
    logo: gambaLogistics,
  },
  {
    name: "GAMBA BUSINESS GROUP Ltd",
    sector: "Food processing",
    country: "Rwanda",
    division: "food",
    logo: gambaBusinessGroupLtd,
  },
  {
    name: "Ariana Trading International (Rwanda) Ltd",
    sector: "Trading",
    country: "Rwanda",
    logo: arianaTrading,
  },
  {
    name: "ARIAGAMBA Investments Company (U) Ltd",
    sector: "Food processing",
    country: "Uganda",
    division: "food",
    logo: ariagambaInvestments,
  },
  // Kept for its logo but not listed under DR Congo (client, 7 Dec 2026).
  {
    name: "ARIAGAMBA Adoption of the Heart",
    sector: "Humanitarian program",
    division: "humanitarian",
    logo: adoptionOfTheHeart,
  },
  {
    name: "GAMBA Civil Engineering Congo S.A",
    sector: "Civil engineering",
    country: "DR Congo",
    division: "construction-machinery",
    logo: gambaCivilEngineering,
  },
  {
    name: "GAMBA BUSINESS GROUP Mining Congo S.A",
    sector: "Mining",
    country: "DR Congo",
    division: "mining",
    logo: gambaMiningCongo,
  },
  {
    name: "Coopérative Minière ARIAGAMBA (C.M.A)",
    sector: "Mining cooperative",
    country: "DR Congo",
    division: "mining",
    logo: cooperativeMiniere,
  },
  {
    name: "ARIAGAMBA Telecom Congo S.A",
    sector: "Telecommunications",
    country: "DR Congo",
    logo: ariagambaTelecom,
  },
  {
    name: "GAMBA BUSINESS GROUP MINEPTRO Tanzania Ltd",
    sector: "Mining & Petroleum",
    country: "Tanzania",
    division: "mining",
    logo: mineptro,
  },
  {
    name: "GAMBA BUSINESS GROUP Middle East LLC",
    country: "Middle East",
    logo: gambaMiddleEast,
  },
];

/** Companies grouped by country, for the "where we operate" section. */
export const companiesByCountry = Object.entries(
  Object.groupBy(
    companies.filter((company) => company.country),
    (company) => company.country!,
  ),
).map(([country, list]) => ({ country, companies: list ?? [] }));
