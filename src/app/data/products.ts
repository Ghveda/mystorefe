export interface Product {
  id: number;
  companyId: string;
  title: string;
  description: string;
  image_url: string;
  cost_price: number;
  selling_price: number;
  is_sold: boolean;
  show_product: boolean;
  amount: number;
}

export const products: Product[] = [
  { id: 1, companyId: 'patagonia', title: 'Torrentshell 3L Jacket', description: 'Lightweight waterproof shell for changing weather.', image_url: 'https://images.unsplash.com/photo-1544923246-77307dd654cb?auto=format&fit=crop&w=900&q=85', cost_price: 89, selling_price: 179, is_sold: false, show_product: true, amount: 24 },
  { id: 2, companyId: 'patagonia', title: 'Black Hole Duffel 40L', description: 'Durable travel duffel made for weekend adventures.', image_url: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=900&q=85', cost_price: 55, selling_price: 119, is_sold: true, show_product: true, amount: 0 },
  { id: 3, companyId: 'patagonia', title: 'Better Sweater Fleece', description: 'Warm everyday fleece with a knitted exterior.', image_url: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=900&q=85', cost_price: 42, selling_price: 99, is_sold: false, show_product: true, amount: 18 },
  { id: 4, companyId: 'the-north-face', title: 'Nuptse Down Jacket', description: 'Insulated jacket designed for cold-weather layering.', image_url: 'https://images.unsplash.com/photo-1544923246-77307dd654cb?auto=format&fit=crop&w=900&q=85', cost_price: 110, selling_price: 220, is_sold: false, show_product: true, amount: 12 },
  { id: 5, companyId: 'the-north-face', title: 'Borealis Backpack', description: 'Versatile daypack with organized storage.', image_url: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=900&q=85', cost_price: 38, selling_price: 89, is_sold: false, show_product: true, amount: 31 },
  { id: 6, companyId: 'arcteryx', title: 'Beta Lightweight Jacket', description: 'Weatherproof shell for mountain pursuits.', image_url: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=900&q=85', cost_price: 180, selling_price: 400, is_sold: false, show_product: true, amount: 8 },
  { id: 7, companyId: 'columbia', title: 'Watertight II Jacket', description: 'Packable rain protection for everyday adventures.', image_url: 'https://images.unsplash.com/photo-1544923246-77307dd654cb?auto=format&fit=crop&w=900&q=85', cost_price: 35, selling_price: 75, is_sold: false, show_product: true, amount: 42 },
  { id: 8, companyId: 'osprey', title: 'Farpoint 40 Travel Pack', description: 'Carry-on travel pack built for long journeys.', image_url: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=900&q=85', cost_price: 95, selling_price: 185, is_sold: false, show_product: true, amount: 15 },
  { id: 9, companyId: 'rei', title: 'Trail 25 Pack', description: 'Comfortable day hiking pack with practical storage.', image_url: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=900&q=85', cost_price: 32, selling_price: 79, is_sold: true, show_product: true, amount: 0 },
  { id: 10, companyId: 'fjallraven', title: 'Kånken Classic Backpack', description: 'Iconic everyday backpack with simple organization.', image_url: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=900&q=85', cost_price: 38, selling_price: 90, is_sold: false, show_product: true, amount: 26 },
  { id: 11, companyId: 'mammut', title: 'Aenergy Light SO Hooded Jacket', description: 'Light softshell layer for fast-moving mountain days.', image_url: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=900&q=85', cost_price: 90, selling_price: 180, is_sold: false, show_product: true, amount: 11 },
  { id: 12, companyId: 'black-diamond', title: 'Trail Back Trekking Poles', description: 'Reliable adjustable poles for hiking and trekking.', image_url: 'https://images.unsplash.com/photo-1551632811-561732d1e306?auto=format&fit=crop&w=900&q=85', cost_price: 42, selling_price: 90, is_sold: false, show_product: true, amount: 19 },
  { id: 13, companyId: 'salomon', title: 'X Ultra 4 Hiking Shoes', description: 'Lightweight hiking shoes for confident trail movement.', image_url: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=85', cost_price: 65, selling_price: 140, is_sold: false, show_product: true, amount: 22 },
  { id: 14, companyId: 'merrell', title: 'Moab 3 Hiking Shoes', description: 'Comfort-focused hiking shoes for all-day trails.', image_url: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=85', cost_price: 48, selling_price: 110, is_sold: false, show_product: true, amount: 17 },
  { id: 15, companyId: 'norrona', title: 'Falketind Flex1 Pants', description: 'Technical softshell pants for year-round mountain use.', image_url: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=900&q=85', cost_price: 105, selling_price: 220, is_sold: false, show_product: true, amount: 9 },
];

export function productsForCompany(companyId: string): Product[] {
  return products.filter((product) => product.companyId === companyId && product.show_product);
}
