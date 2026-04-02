export interface Category {
  id: string;
  name: string;
  slug: string;
  image: string;
  isTextCircle: boolean;
  bgColor?: string;
}

export const categories: Category[] = [
  {
    id: 'whats-new',
    name: "WHAT'S NEW",
    slug: 'whats-new',
    image: '/assets/images/categories/whats_new.png',
    isTextCircle: false
  },
  {
    id: 'best-sellers',
    name: 'BEST SELLERS',
    slug: 'best-seller',
    image: '/assets/images/categories/best_sellers.png',
    isTextCircle: false
  },
  {
    id: 'earrings',
    name: 'EARRINGS',
    slug: 'earrings',
    image: '/assets/images/categories/earrings.png',
    isTextCircle: false
  },
  {
    id: 'voguish',
    name: 'VOGUISH',
    slug: 'voguish',
    image: '/assets/images/categories/voguish.png',
    isTextCircle: false
  },
  {
    id: 'jewellery-sets',
    name: 'JEWELLERY SET',
    slug: 'jewellery-sets',
    image: '/assets/images/categories/jewellery_set.png',
    isTextCircle: false
  },
  {
    id: 'pendants',
    name: 'PENDANT',
    slug: 'necklaces-and-pendants',
    image: '/assets/images/categories/pendant.png',
    isTextCircle: false
  },
  {
    id: 'rings',
    name: 'RINGS',
    slug: 'rings',
    image: '/assets/images/categories/rings.png',
    isTextCircle: false
  },
  {
    id: 'wristwear',
    name: 'WRISTWEAR',
    slug: 'wristwear',
    image: '/assets/images/categories/wristwear.png',
    isTextCircle: false
  }
];
