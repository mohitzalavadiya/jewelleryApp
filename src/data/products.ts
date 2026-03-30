export interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  discount?: number;
  category: 'Earrings' | 'Necklaces' | 'Bangles' | 'Rings';
  image: string;
  secondaryImage?: string;
  description: string;
  rating: number;
  reviews: number;
  isNew?: boolean;
  isBestseller?: boolean;
  isNewArrival?: boolean;
  isHandpicked?: boolean;
  collection?: string;
}

export const products: Product[] = [
  {
    id: '1',
    name: 'Wedding Ready Cubic Zirconia Jewellery Set',
    price: 1299,
    originalPrice: 2499,
    discount: 48,
    category: 'Necklaces',
    image: '/images/Necklaces-front-1.webp',
    secondaryImage: '/images/Necklaces-back-1.webp',
    description: 'Handcrafted traditional Kundan earrings with 22k gold plating and precious stones. Perfect for weddings and festive occasions.',
    rating: 4.8,
    reviews: 124,
    isBestseller: true
  },
  {
    id: '2',
    name: 'Elegant Pearl Necklace Set',
    price: 1899,
    originalPrice: 3500,
    discount: 45,
    category: 'Necklaces',
    image: '/images/necklace_pearl.png',
    secondaryImage: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?q=80&w=1200&auto=format&fit=crop',
    description: 'Sophisticated pearl necklace set with matching earrings. A timeless classic for the modern woman.',
    rating: 4.9,
    reviews: 89,
    isNew: true,
    isHandpicked: true
  },
  {
    id: '3',
    name: 'Sparkling Zircon Bangles',
    category: 'Bangles',
    price: 1899,
    originalPrice: 3499,
    discount: 46,
    image: '/images/bangles_gold.png',
    secondaryImage: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?q=80&w=1200&auto=format&fit=crop',
    description: 'Set of two zircon-studded bangles with a premium silver finish. Ideal for adding a touch of sparkle to your daily wear.',
    rating: 4.7,
    reviews: 65
  },
  {
    id: '4',
    name: 'Rose Gold Floral Ring',
    category: 'Rings',
    price: 899,
    originalPrice: 1599,
    discount: 44,
    image: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?q=80&w=1200&auto=format&fit=crop',
    secondaryImage: 'https://images.unsplash.com/photo-1586104251234-3e134469a304?q=80&w=1200&auto=format&fit=crop',
    description: 'Delicate rose gold ring with a floral motif and tiny crystals. Adjustable size for a perfect fit.',
    rating: 4.6,
    reviews: 42,
    isHandpicked: true
  },
  {
    id: '5',
    name: 'Temple Jewellery Jhumkas',
    category: 'Earrings',
    price: 1599,
    originalPrice: 2999,
    discount: 47,
    image: '/images/earrings_gold.png',
    secondaryImage: '/images/earrings_chandbali.png',
    description: 'Traditional temple jewellery jhumkas with Goddess Lakshmi motifs and red beads. Timeless elegance from South India.',
    rating: 4.5,
    reviews: 32
  },
  {
    id: '10',
    name: 'Multi-layer Long Necklace',
    category: 'Necklaces',
    price: 2499,
    originalPrice: 4999,
    discount: 50,
    image: '/images/necklace_long.png',
    description: 'Stylish multi-layered necklace with beads and pendants. Adds extra charm to your simple sarees and dresses.',
    rating: 4.6,
    reviews: 74,
    isHandpicked: true
  },
  {
    id: '17',
    name: 'Chandbali Earrings',
    category: 'Earrings',
    price: 1899,
    originalPrice: 3799,
    discount: 50,
    image: '/images/earrings_chandbali.png',
    description: 'Exquisite moon-shaped Chandbali earrings with pearl drops and enamel work. Ideal for grand celebrations.',
    rating: 4.8,
    reviews: 67,
    isBestseller: true
  },
  {
    id: '101',
    name: 'Deep Green Emerald Choker',
    category: 'Necklaces',
    price: 4599,
    originalPrice: 8999,
    discount: 49,
    image: '/images/emerald_neck.png',
    description: 'A masterpiece featuring deep green high-grade emeralds set in a high-polish gold frame.',
    rating: 4.9,
    reviews: 56,
    isNew: true,
    collection: 'Emeralds'
  },
  {
    id: '102',
    name: 'Emerald Tear-Drop Earrings',
    category: 'Earrings',
    price: 2299,
    originalPrice: 4499,
    discount: 49,
    image: '/images/emerald_ear.png',
    description: 'Elegant tear-drop earrings with vibrant emeralds and delicate diamond halo accents.',
    rating: 4.8,
    reviews: 34,
    collection: 'Emeralds'
  },
  {
    id: '103',
    name: 'Baguette Diamond New Arrival Ring',
    category: 'Rings',
    price: 1499,
    originalPrice: 2999,
    discount: 50,
    image: '/images/new_ring.png',
    description: 'A minimalist rose gold band featuring a stunning baguette diamond center stone.',
    rating: 4.7,
    reviews: 21,
    isNew: true
  },
  {
    id: '104',
    name: 'Emerald Blossom Bangle',
    category: 'Bangles',
    price: 3899,
    originalPrice: 7500,
    discount: 48,
    image: '/images/bangles_gold.png',
    description: 'A floral motif bangle studded with marquise-cut emeralds and tiny crystals.',
    rating: 4.9,
    reviews: 12,
    collection: 'Emeralds',
    isHandpicked: true
  },
  {
    id: '20',
    name: 'Eternity Zircon Band',
    category: 'Rings',
    price: 1199,
    originalPrice: 2199,
    discount: 45,
    image: 'https://images.unsplash.com/photo-1586104251234-3e134469a304?q=80&w=1200&auto=format&fit=crop',
    secondaryImage: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?q=80&w=1200&auto=format&fit=crop',
    description: 'A continuous band of sparkling zircons set in a silver frame. Symbol of eternal beauty and love.',
    rating: 4.5,
    reviews: 118,
    isBestseller: true
  },
  {
    id: 'rubans-1',
    name: 'Glittering Hearts Pendant Set & Perfume Gift Box',
    price: 1350,
    originalPrice: 1999,
    discount: 32,
    category: 'Necklaces',
    image: 'https://rubans.in/cdn/shop/files/task_01kh8en8bgfwkb4gadwt3zms00_1770884120_img_1_Final_2.jpg_1_1.jpg?v=1771335688&width=800',
    secondaryImage: 'https://rubans.in/cdn/shop/files/02_1.jpg?v=1771335688&width=800',
    description: 'A beautiful glittering hearts pendant set paired with a signature perfume, perfect for gifting.',
    rating: 4.8,
    reviews: 45,
    isNewArrival: true
  },
  {
    id: 'rubans-2',
    name: 'Delicate Flora Bracelet & Perfume Gift Box',
    price: 1350,
    originalPrice: 1999,
    discount: 32,
    category: 'Bangles',
    image: 'https://rubans.in/cdn/shop/files/01.jpg?v=1770465956&width=800',
    secondaryImage: 'https://rubans.in/cdn/shop/files/02.jpg?v=1770465955&width=800',
    description: 'A delicate floral bracelet paired with a long-lasting signature perfume in a premium gift box.',
    rating: 4.7,
    reviews: 32,
    isNewArrival: true
  },
  {
    id: 'rubans-3',
    name: 'Wedding Ready Cubic Zirconia Jewellery Set',
    price: 5673,
    originalPrice: 12225,
    discount: 54,
    category: 'Necklaces',
    image: 'https://rubans.in/cdn/shop/files/RE20NS410036_1.jpg?v=1768553676&width=800',
    secondaryImage: 'https://rubans.in/cdn/shop/files/RE20NS410036_3.jpg?v=1768553676&width=800',
    description: 'A grand cubic zirconia jewellery set perfect for wedding receptions and grand celebrations.',
    rating: 4.9,
    reviews: 67,
    isNewArrival: true
  },
  {
    id: 'rubans-4',
    name: 'Luxe Statement Blue Sapphire Jewellery Set',
    price: 3353,
    originalPrice: 7225,
    discount: 54,
    category: 'Necklaces',
    image: 'https://rubans.in/cdn/shop/files/RE14NS409984-Model.jpg?v=1768553785&width=800',
    secondaryImage: 'https://rubans.in/cdn/shop/files/RE14NS409984_02.jpg?v=1768553785&width=800',
    description: 'A stunning blue sapphire necklace set with intricate detailing and high-polish finish.',
    rating: 4.8,
    reviews: 54,
    isNewArrival: true
  },
  {
    id: 'rubans-5',
    name: 'Festive Ruby Pearl Temple Necklace',
    price: 1729,
    originalPrice: 4257,
    discount: 59,
    category: 'Necklaces',
    image: 'https://rubans.in/cdn/shop/files/RE10N410747-Model-1.jpg?v=1768554071&width=800',
    secondaryImage: 'https://rubans.in/cdn/shop/files/RE10N410747_02.jpg?v=1768554071&width=800',
    description: 'Traditional temple jewellery featuring ruby and pearl work, perfect for festive wear.',
    rating: 4.7,
    reviews: 89,
    isNewArrival: true
  },
  {
    id: 'rubans-6',
    name: 'Festive Glow Kundan Emerald Maangtikka',
    price: 986,
    originalPrice: 2429,
    discount: 59,
    category: 'Earrings',
    image: 'https://rubans.in/cdn/shop/files/RE10MT411074-Model-1.jpg?v=1769684376&width=800',
    secondaryImage: 'https://rubans.in/cdn/shop/files/RE10MT411074_2.jpg?v=1768554202&width=800',
    description: 'A glowing Maangtikka with Kundan and Emerald details, ideal for traditional wedding looks.',
    rating: 4.6,
    reviews: 42,
    isNewArrival: true
  },
  {
    id: 'rubans-7',
    name: 'Blush Glow Multilayer Statement Necklace',
    price: 811,
    originalPrice: 2633,
    discount: 69,
    category: 'Necklaces',
    image: 'https://rubans.in/cdn/shop/files/RW01N411131_Model_1.jpg?v=1768555865&width=800',
    secondaryImage: 'https://rubans.in/cdn/shop/files/RW01N411131_Model_2.jpg?v=1768555865&width=800',
    description: 'A modern multilayered statement necklace with a subtle blush glow.',
    rating: 4.5,
    reviews: 31,
    isNewArrival: true
  },
  {
    id: 'rubans-8',
    name: 'Celebration Ready Multicolour Fashion Bead Necklace',
    price: 811,
    originalPrice: 2633,
    discount: 69,
    category: 'Necklaces',
    image: 'https://rubans.in/cdn/shop/files/RW01N411128-Model-1.jpg?v=1768556059&width=800',
    secondaryImage: 'https://rubans.in/cdn/shop/files/RW01N411128_2.jpg?v=1768556059&width=800',
    description: 'Vibrant multicolour bead necklace for celebrations and festive occasions.',
    rating: 4.7,
    reviews: 57,
    isNewArrival: true
  }
];

