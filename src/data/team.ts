import type { ImageMetadata } from 'astro';
import chiefAccountant from '../assets/team/ca-mukulu.jpg';
import ceo from '../assets/team/ceo-florentine.jpg';
import cfo from '../assets/team/cfo-gaspard.jpg';
import administrativeDirector from '../assets/team/da-muthiani.jpg';
import procurementDirector from '../assets/team/dal-chantal.jpg';
import securityDirector from '../assets/team/dos-samson.jpg';
import humanResources from '../assets/team/hr-tombola.jpg';
import logistics from '../assets/team/lg-solange.jpg';
import legalAffairs from '../assets/team/lw-muruba.jpg';
import managingDirector from '../assets/team/md-imani.jpg';
import founder from '../assets/team/pmd-kigambineza.jpg';
import salesDirector from '../assets/team/sd-partner.jpg';
import siteSupervisor from '../assets/team/sp-kimenyi.jpg';
import technicalOfficer from '../assets/team/tk-rugina.jpg';

export interface Member {
  name: string;
  role: string;
  organization?: string;
  /** Portrait in src/assets/team; the card shows the initials until it is added. */
  photo?: ImageMetadata;
}

const mining = 'GAMBA BUSINESS GROUP Mining Congo S.A';

// Order is the order shown on the Team page; cards are numbered from it.
export const team: Member[] = [
  { name: 'Mr Alexandre KIGAMBINEZA', role: 'Group Founder & Owner, President Managing Director', photo: founder },
  { name: 'Florentine MUSABYIMANA', role: 'Chief Executive Officer', photo: ceo },
  { name: 'Gaspard TWAGIRIMANA', role: 'Chief Financial Officer', photo: cfo },
  { name: 'Aron IMANI Mulumeoderhwa', role: 'Managing Director', organization: mining, photo: managingDirector },
  { name: 'Martine UWANGARAMBE', role: 'Co-Partner & Sales Director', organization: mining, photo: salesDirector },
  { name: 'Chantal NABINTU', role: 'Director of Local Procurement', organization: mining, photo: procurementDirector },
  { name: 'Samson NYEMBO Kamulete', role: 'Director of Security', organization: mining, photo: securityDirector },
  { name: 'Hassan TOMBOLA Mouve', role: 'Head of Human Resources', organization: mining, photo: humanResources },
  { name: 'Brian M MUTHIANI', role: 'Administrative Director', organization: mining, photo: administrativeDirector },
  { name: 'Solange MBONIMPA', role: 'Head of Logistics', organization: mining, photo: logistics },
  { name: 'Déogratias RUGINA', role: 'Chief Technical Officer', organization: mining, photo: technicalOfficer },
  { name: 'Serge MUKULU CHIMANUKA', role: 'Chief Accountant', organization: mining, photo: chiefAccountant },
  { name: 'Elie MARUBA MURHABAZI', role: 'Director of Legal Affairs', organization: mining, photo: legalAffairs },
  { name: 'Emily KIMENYI', role: 'Mining Site Supervisor', organization: mining, photo: siteSupervisor },
];
