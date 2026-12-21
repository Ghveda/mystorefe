export interface Company {
  id: string;
  name: string;
  domain: string;
  socialHandle: string;
  createdAt: string;
  address: string;
  description: string;
  logoUrl?: string;
  establishmentDate?: string;
}

export interface CompanySocialLink {
  platform: 'website' | 'facebook' | 'instagram' | 'tiktok' | 'x' | 'youtube' | 'pinterest';
  label: string;
  href: string;
  icon: string;
}

export const topCompanies: Company[] = [
  { id: 'patagonia', name: 'Patagonia', domain: 'patagonia.com', socialHandle: 'patagonia', createdAt: '2026-11-16', address: 'Ventura, California, USA', description: 'Explore outdoor clothing and equipment from Patagonia.' },
  { id: 'the-north-face', name: 'The North Face', domain: 'thenorthface.com', socialHandle: 'thenorthface', createdAt: '2026-11-16', address: 'Denver, Colorado, USA', description: 'Discover outdoor apparel, footwear, and equipment from The North Face.' },
  { id: 'arcteryx', name: 'Arc’teryx', domain: 'arcteryx.com', socialHandle: 'arcteryx', createdAt: '2026-11-16', address: 'North Vancouver, British Columbia, Canada', description: 'Explore technical outdoor apparel and equipment from Arc’teryx.' },
  { id: 'columbia', name: 'Columbia', domain: 'columbia.com', socialHandle: 'columbia', createdAt: '2026-11-16', address: 'Portland, Oregon, USA', description: 'Discover outdoor apparel, footwear, and accessories from Columbia.' },
  { id: 'osprey', name: 'Osprey', domain: 'osprey.com', socialHandle: 'ospreypacks', createdAt: '2026-11-16', address: 'Cortez, Colorado, USA', description: 'Explore backpacks and travel gear from Osprey.' },
  { id: 'rei', name: 'REI', domain: 'rei.com', socialHandle: 'rei', createdAt: '2026-11-16', address: 'Seattle area, Washington, USA', description: 'Browse outdoor gear, clothing, and equipment from REI.' },
];

export const newCompanies: Company[] = [
  { id: 'fjallraven', name: 'Fjällräven', domain: 'fjallraven.com', socialHandle: 'fjallraven', createdAt: '2026-11-16', address: 'Örnsköldsvik, Sweden', description: 'Discover outdoor clothing, backpacks, and equipment from Fjällräven.' },
  { id: 'mammut', name: 'Mammut', domain: 'mammut.com', socialHandle: 'mammut', createdAt: '2026-11-16', address: 'Seon, Aargau, Switzerland', description: 'Explore climbing, mountain, and outdoor equipment from Mammut.' },
  { id: 'black-diamond', name: 'Black Diamond', domain: 'blackdiamondequipment.com', socialHandle: 'blackdiamond', createdAt: '2026-11-16', address: 'Salt Lake City, Utah, USA', description: 'Browse climbing, skiing, and mountain equipment from Black Diamond.' },
  { id: 'salomon', name: 'Salomon', domain: 'salomon.com', socialHandle: 'salomon', createdAt: '2026-11-16', address: 'Epagny Metz-Tessy, France', description: 'Explore trail running, hiking, and outdoor gear from Salomon.' },
  { id: 'merrell', name: 'Merrell', domain: 'merrell.com', socialHandle: 'merrell', createdAt: '2026-11-16', address: 'Rockford, Michigan, USA', description: 'Discover hiking footwear and outdoor apparel from Merrell.' },
  { id: 'norrona', name: 'Norrøna', domain: 'norrona.com', socialHandle: 'norrona', createdAt: '2026-11-16', address: 'Lysaker, Norway', description: 'Explore technical outdoor clothing and equipment from Norrøna.' },
];

export const companies: Company[] = [...topCompanies, ...newCompanies];

export function companyLogoUrl(domain: string): string {
  return `https://www.google.com/s2/favicons?domain=${domain}&sz=256`;
}

export function companySocialLinks(company: Company): CompanySocialLink[] {
  const handle = company.socialHandle;
  return [
    { platform: 'website', label: 'Website', href: `https://${company.domain}`, icon: '↗' },
    { platform: 'facebook', label: 'Facebook', href: `https://www.facebook.com/${handle}`, icon: 'f' },
    { platform: 'instagram', label: 'Instagram', href: `https://www.instagram.com/${handle}/`, icon: '◎' },
    { platform: 'tiktok', label: 'TikTok', href: `https://www.tiktok.com/@${handle}`, icon: '♪' },
    { platform: 'x', label: 'X', href: `https://x.com/${handle}`, icon: 'X' },
    { platform: 'youtube', label: 'YouTube', href: `https://www.youtube.com/@${handle}`, icon: '▶' },
    { platform: 'pinterest', label: 'Pinterest', href: `https://www.pinterest.com/${handle}/`, icon: 'P' },
  ];
}
