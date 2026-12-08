import type { ImageMetadata } from 'astro';
import chiefAccountant from '../assets/team/ca-mukulu.jpg';
import chiefAuditExecutive from '../assets/team/cae-uwera.jpg';
import ceo from '../assets/team/ceo-florentine.jpg';
import telecomCeo from '../assets/team/ceo-kwizera.jpg';
import securityDirector from '../assets/team/dos-samson.jpg';
import humanResources from '../assets/team/hr-tombola.jpg';
import internationalTrade from '../assets/team/itl-kaliza.jpg';
import logistics from '../assets/team/lg-solange.jpg';
import legalAffairs from '../assets/team/lw-muruba.jpg';
import managingDirector from '../assets/team/md-imani.jpg';
import founder from '../assets/team/pmd-kigambineza.jpg';
import salesDirector from '../assets/team/sd-partner.jpg';
import siteSupervisorBarhanya from '../assets/team/sp-barhanya.jpg';
import siteSupervisor from '../assets/team/sp-kimenyi.jpg';
import siteSupervisorStyven from '../assets/team/sp-styven.jpg';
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
// The first six lead the page in the client's order of 7 Dec 2026.
// Gaspard Twagirimana, Chantal Nabintu and Brian M Muthiani left the group (client, 1 Dec 2026).
export const team: Member[] = [
  { name: 'Mr Alexandre KIGAMBINEZA', role: 'Group Founder & Owner, President Managing Director', photo: founder },
  { name: 'Florentine MUSABYIMANA', role: 'Chief Executive Officer', photo: ceo },
  { name: 'Martine UWANGARAMBE', role: 'Co-Partner & Sales Director', photo: salesDirector },
  { name: 'Cécile UWERA', role: 'Co-Partner & Chief Audit Executive', photo: chiefAuditExecutive },
  { name: 'Jean Claude KWIZERA', role: 'Co-Partner & Chief Executive Officer, Telecom & Media Division', photo: telecomCeo },
  { name: 'Gloria KALIZA', role: 'Head of International Trade & Logistics', photo: internationalTrade },
  { name: 'Aron IMANI Mulumeoderhwa', role: 'Managing Director', organization: mining, photo: managingDirector },
  { name: 'Samson NYEMBO Kamulete', role: 'Director of Security', organization: mining, photo: securityDirector },
  { name: 'Hassan TOMBOLA Mouve', role: 'Head of Human Resources', organization: mining, photo: humanResources },
  { name: 'Solange MBONIMPA', role: 'Head of Logistics', organization: mining, photo: logistics },
  { name: 'Déogratias RUGINA', role: 'Chief Technical Officer', organization: mining, photo: technicalOfficer },
  { name: 'Serge MUKULU CHIMANUKA', role: 'Chief Accountant', organization: mining, photo: chiefAccountant },
  { name: 'Elie MARUBA MURHABAZI', role: 'Director of Legal Affairs', organization: mining, photo: legalAffairs },
  { name: 'Emily KIMENYI', role: 'Mining Site Supervisor', organization: mining, photo: siteSupervisor },
  { name: 'Styven Midas Melchisedek', role: 'Mining Site Supervisor', organization: mining, photo: siteSupervisorStyven },
  { name: 'Barhanya Bashizi Christophe', role: 'Mining Supervisor Site A', organization: mining, photo: siteSupervisorBarhanya },
];
