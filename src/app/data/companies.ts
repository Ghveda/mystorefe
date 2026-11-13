export interface Company {
  id: string;
  name: string;
  domain: string;
}

export const topCompanies: Company[] = [
  { id: 'patagonia', name: 'Patagonia', domain: 'patagonia.com' },
  { id: 'the-north-face', name: 'The North Face', domain: 'thenorthface.com' },
  { id: 'arcteryx', name: 'Arc’teryx', domain: 'arcteryx.com' },
  { id: 'columbia', name: 'Columbia', domain: 'columbia.com' },
  { id: 'osprey', name: 'Osprey', domain: 'osprey.com' },
  { id: 'rei', name: 'REI', domain: 'rei.com' },
];

export const newCompanies: Company[] = [
  { id: 'fjallraven', name: 'Fjällräven', domain: 'fjallraven.com' },
  { id: 'mammut', name: 'Mammut', domain: 'mammut.com' },
  { id: 'black-diamond', name: 'Black Diamond', domain: 'blackdiamondequipment.com' },
  { id: 'salomon', name: 'Salomon', domain: 'salomon.com' },
  { id: 'merrell', name: 'Merrell', domain: 'merrell.com' },
  { id: 'norrona', name: 'Norrøna', domain: 'norrona.com' },
];

export const companies: Company[] = [...topCompanies, ...newCompanies];

export function companyLogoUrl(domain: string): string {
  return `https://www.google.com/s2/favicons?domain=${domain}&sz=256`;
}
