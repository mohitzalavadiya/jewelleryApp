const https = require('https');
const fs = require('fs');

const options = {
  hostname: 'rubans.in',
  path: '/',
  method: 'GET',
  headers: {
    'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)'
  }
};

const req = https.request(options, (res) => {
  let data = '';
  res.on('data', (chunk) => data += chunk);
  res.on('end', () => {
    fs.writeFileSync('rubans_home.html', data);
    console.log('Saved HTML, length:', data.length);
    
    // Extract sections
    const sectionRegex = /<section[^>]*id="([^"]+)"[^>]*>/g;
    const sections = [];
    let match;
    while ((match = sectionRegex.exec(data)) !== null) {
      sections.push(match[1]);
    }
    console.log('\nSections found (by ID):', sections);

    // Extract images
    const imgRegex = /<img[^>]+src="([^">]+cdn\/shop\/files[^">]+)"/g;
    const imgs = new Set();
    while ((match = imgRegex.exec(data)) !== null) {
      if (match[1] && match[1].includes('cdn/shop/files')) {
         // remove shopify sizing parameters like _800x.jpg
         imgs.add(match[1].replace(/_[0-9]+x\./, '.'));
      }
    }
    const imgArray = Array.from(imgs);
    console.log('\nImages found:', imgArray.length);
    fs.writeFileSync('rubans_images.json', JSON.stringify(imgArray, null, 2));
  });
});

req.on('error', (e) => console.error(e));
req.end();
