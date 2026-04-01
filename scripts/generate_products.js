const fs = require('fs');

const products = JSON.parse(fs.readFileSync('new_products.json', 'utf8'));

// Categories and their targets
const categoryMap = {
  'Earrings': { slug: 'earrings', count: 30 },
  'Necklace and Chains': { slug: 'necklaces-and-pendants', count: 30 },
  'Wristwear': { slug: 'wristwear', count: 30 },
  'Jewellery Sets': { slug: 'jewellery-sets', count: 30 },
  'Anklets': { slug: 'anklets', count: 25 },
  'Mangalsutra': { slug: 'mangalsutra', count: 25 },
  'Oxidised Jewellery': { slug: 'oxidised-jewellery', count: 25 }
};

const finalProducts = [];

// Helper to get local path
const getLocalMain = (id) => `/assets/images/products/${id}.jpg`;
const getLocalHover = (id) => `/assets/images/products/${id}-hover.jpg`;

products.forEach(p => {
  finalProducts.push({
    ...p,
    image: getLocalMain(p.id),
    secondaryImage: getLocalHover(p.id),
    description: `Exquisite ${p.name.toLowerCase()} from our premium collection.`,
    rating: 4.5 + Math.random() * 0.5,
    reviews: Math.floor(Math.random() * 200) + 50,
    isNewArrival: Math.random() > 0.7,
    isBestseller: Math.random() > 0.8
  });
});

// Synthesize more to reach targets
Object.keys(categoryMap).forEach(cat => {
  const existing = finalProducts.filter(p => p.category === cat);
  const target = categoryMap[cat].count;
  
  if (existing.length > 0) {
    let i = existing.length;
    while (i < target) {
      const template = existing[i % existing.length];
      const newId = `${template.id}-v${Math.floor(i / existing.length)}`;
      finalProducts.push({
        ...template,
        id: newId,
        name: `${template.name} Variant ${Math.floor(i / existing.length) + 1}`,
        isNewArrival: false,
        isBestseller: false
      });
      i++;
    }
  }
});

const fileContent = `import { Product } from '@/types/product';

export const products: Product[] = ${JSON.stringify(finalProducts, null, 2)};
`;

fs.writeFileSync('src/data/products.ts', fileContent);
console.log(`Generated products.ts with ${finalProducts.length} products.`);
