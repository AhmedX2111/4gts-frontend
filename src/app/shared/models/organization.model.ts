export type OrganizationKey = 'vodafone' | 'orange' | 'etisalat';

export interface OrganizationInfo {
  key: OrganizationKey;
  name: string;
  range: string;
  accentColor: string;
}

export const ORGANIZATIONS: readonly OrganizationInfo[] = [
  {
    key: 'vodafone',
    name: 'Vodafone',
    range: '01000000000 – 01099999999',
    accentColor: '#e60000',
  },
  {
    key: 'etisalat',
    name: 'Etisalat',
    range: '01100000000 – 01199999999',
    accentColor: '#6eb43f',
  },
  {
    key: 'orange',
    name: 'Orange',
    range: '01200000000 – 01299999999',
    accentColor: '#ff7900',
  },
] as const;
