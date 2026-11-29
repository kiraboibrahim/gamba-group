import type { ImageMetadata } from 'astro';
import type { IconName } from '../lib/icons';

export interface Division {
  slug: string;
  name: string;
  summary: string;
  icon: IconName;
  /** Division logo in src/assets/logos; the client sent these as one-page PDFs. */
  logo?: ImageMetadata;
  /** Gallery album to link from the division page, if it has one. */
  album?: string;
}

// Summaries are drafts for the client to approve.
export const divisions: Division[] = [
  {
    slug: 'mining',
    name: 'Mining',
    icon: 'Pickaxe',
    summary: 'Exploration, extraction and site operations in DR Congo and Tanzania.',
    album: 'mining',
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
    summary: 'Quality food and household products, made and sold under trusted brands.',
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
    summary: 'Logistics, haulage and cross-border transport of goods.',
  },
  {
    slug: 'healthcare',
    name: 'Healthcare',
    icon: 'HeartPulse',
    summary: 'Health services and medical supplies for communities we serve.',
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
    summary: 'Community and charity work through ARIAGAMBA Adoption of the Heart.',
    album: 'humanitarian',
  },
];
