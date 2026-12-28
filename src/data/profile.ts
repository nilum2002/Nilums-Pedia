export interface ExternalLink {
  label: string;
  url: string | null;
  note?: string;
}

export interface ProfileData {
  siteName: string;
  siteSubtitle: string;
  fullName: string;
  degree: string;
  department: string;
  institution: string;
  institutionUrl: string;
  specialization: string;
  location: string;
  primaryInterest: string;
  researchInterests: (string | string[])[];
  externalLinks: ExternalLink[];
}

export const PROFILE: ProfileData = {
  siteName: "Nilum's Pedia",
  siteSubtitle: 'My personal encyclopedia',
  fullName: 'Nilum Sachithya Mudaliarachchi',
  degree: 'Undergraduate (B.Sc. Eng.)',
  department: 'Computer Science and Engineering',
  institution: 'University of Moratuwa',
  specialization: 'Integrated Computer Engineering(ICE)', 
  institutionUrl: 'https://uom.lk/',
  location: 'Moratuwa, Sri Lanka',
  primaryInterest: 'Robotics research',
  researchInterests: [
    ['Mobile robotics', 'Social navigation', 'Human–robot interaction'],
    ['Computer vision', 'Control systems', 'Embedded systems and IoT'],
    ['Robot perception', 'Machine learning', 'Reinforcement learning'],
  ],
  // Populate verified URLs here when ready; null entries are omitted from public links.
  externalLinks: [
    { label: 'Web', url: 'https://www.mudali.page/'},
    { label: 'GitHub', url: 'https://github.com/nilum2002'},
    { label: 'LinkedIn', url: 'https://www.linkedin.com/in/nilum2002/'},
    { label: 'Google Scholar', url: null},
    { label: 'ORCID', url: 'https://orcid.org/0009-0004-2688-4403'},
  ],
};
