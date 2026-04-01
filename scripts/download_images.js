const fs = require('fs');
const https = require('https');
const path = require('path');

const images = [
  // Categories
  { url: 'https://rubans.in/cdn/shop/files/whats_new_22.png?v=1738753584', dest: 'categories/whats_new.png' },
  { url: 'https://rubans.in/cdn/shop/files/best_sellers3.png?v=1738753526', dest: 'categories/best_sellers.png' },
  { url: 'https://rubans.in/cdn/shop/files/earrings3.png?v=1738753504', dest: 'categories/earrings.png' },
  { url: 'https://rubans.in/cdn/shop/files/voguish3.png?v=1738753156', dest: 'categories/voguish.png' },
  { url: 'https://rubans.in/cdn/shop/files/jewellery_set4.png?v=1738753474', dest: 'categories/jewellery_set.png' },
  { url: 'https://rubans.in/cdn/shop/files/pedant4.png?v=1738753137', dest: 'categories/pendant.png' },
  { url: 'https://rubans.in/cdn/shop/files/rings3.png?v=1738753231', dest: 'categories/rings.png' },
  { url: 'https://rubans.in/cdn/shop/files/wristwear3.png?v=1738753122', dest: 'categories/wristwear.png' },

  // Banners
  { url: 'https://rubans.in/cdn/shop/files/Oxidised_3.png?v=1738763394', dest: 'banners/necklaces.png' },
  { url: 'https://rubans.in/cdn/shop/collections/earrings.png?v=1728050961', dest: 'banners/earrings.png' },
  { url: 'https://rubans.in/cdn/shop/collections/wristwear.png?v=1728051111', dest: 'banners/wristwear.png' },
  { url: 'https://rubans.in/cdn/shop/collections/mangalsutra.png?v=1714192555', dest: 'banners/mangalsutra.png' },
  { url: 'https://rubans.in/cdn/shop/files/Under.png?v=1738818418', dest: 'banners/budget_499.png' },
  { url: 'https://rubans.in/cdn/shop/files/Under_1.png?v=1738818406', dest: 'banners/budget_999.png' },
  { url: 'https://rubans.in/cdn/shop/files/Under_2.png?v=1738818527', dest: 'banners/budget_1499.png' },
  { url: 'https://rubans.in/cdn/shop/files/Under_3.png?v=1738818412', dest: 'banners/budget_1999.png' },

  // Homepage Category Banners
  { url: 'https://rubans.in/cdn/shop/files/Earrings_Banner.png?v=1738763394', dest: 'banners/cat_earrings.png' },
  { url: 'https://rubans.in/cdn/shop/files/Jewellery_Set_Banner.png?v=1738763394', dest: 'banners/cat_sets.png' },
  { url: 'https://rubans.in/cdn/shop/files/Necklace_Banner.png?v=1738763394', dest: 'banners/cat_necklaces.png' },
  { url: 'https://rubans.in/cdn/shop/files/Rings_Banner.png?v=1738763394', dest: 'banners/cat_rings.png' },
  { url: 'https://rubans.in/cdn/shop/files/Wristwear_Banner.png?v=1738763394', dest: 'banners/cat_wristwear.png' },
  { url: 'https://rubans.in/cdn/shop/files/Mangalsutra_Banner.png?v=1738763394', dest: 'banners/cat_mangalsutra.png' },

  // Season Trends - Exact Baked-in Text
  { url: 'https://rubans.in/cdn/shop/files/1_82036b73-355e-4398-8ef1-687b8d66e835.png?width=600', dest: 'banners/trend_exact_1.png' },
  { url: 'https://rubans.in/cdn/shop/files/2_dbad9a98-7834-48e1-9ed5-6113d4e9ad4c.png?width=600', dest: 'banners/trend_exact_2.png' },
  { url: 'https://rubans.in/cdn/shop/files/5_76603a7f-f50b-47ed-8ea7-abd79e1469c2.png?width=600', dest: 'banners/trend_exact_3.png' },
  { url: 'https://rubans.in/cdn/shop/files/4_f20cc89e-b1c4-420a-b4e5-0889f2ecfcce.png?width=600', dest: 'banners/trend_exact_4.png' },
  { url: 'https://rubans.in/cdn/shop/files/3_ca245a0a-b001-44e1-b008-0990e6a8cfc7.png?width=600', dest: 'banners/trend_exact_5.png' },
  { url: 'https://rubans.in/cdn/shop/files/6_dbb6d9e7-a0d7-4358-b3de-a23bc04b04f1.png?width=600', dest: 'banners/trend_exact_6.png' }
];

// Add products from new_products.json
const products = JSON.parse(fs.readFileSync('new_products.json', 'utf8'));
products.forEach(p => {
  if (p.image) images.push({ url: p.image, dest: `products/${p.id}.jpg` });
  if (p.secondaryImage) images.push({ url: p.secondaryImage, dest: `products/${p.id}-hover.jpg` });
});

const baseDir = path.join(__dirname, '../public/assets/images');

async function download(url, dest) {
  const finalDest = path.join(baseDir, dest);
  const dir = path.dirname(finalDest);
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });

  return new Promise((resolve, reject) => {
    https.get(url, (res) => {
      if (res.statusCode !== 200) {
          console.error(`Failed to download ${url}: ${res.statusCode}`);
          resolve(); // skip
          return;
      }
      const writer = fs.createWriteStream(finalDest);
      res.pipe(writer);
      writer.on('finish', () => {
        writer.close();
        console.log(`Downloaded: ${dest}`);
        resolve();
      });
      writer.on('error', (err) => {
        console.error(`Error writing ${dest}: ${err.message}`);
        reject(err);
      });
    }).on('error', (err) => {
      console.error(`Error downloading ${url}: ${err.message}`);
      reject(err);
    });
  });
}

async function run() {
  console.log('Starting downloads...');
  for (const img of images) {
    await download(img.url, img.dest);
  }
  console.log('Finished downloads.');
}

run();
