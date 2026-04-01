const fs = require('fs');
const path = require('path');

const filePath = path.join(process.cwd(), 'src/data/products.ts');
let content = fs.readFileSync(filePath, 'utf8');

// Use regex to find and replace
// We want to add collection tags sequentially to the first 90 products
let count = 0;

content = content.replace(/"id":\s*"(.*?)"([\s\S]*?)"isBestseller":\s*(true|false)(,\s*"collection":\s*".*?")?/g, (match, id, middle, isBestseller, existingCollection) => {
    let newCollection = "";
    if (count < 30) newCollection = "Voguish";
    else if (count < 60) newCollection = "Trending 1";
    else if (count < 90) newCollection = "Trending 2";
    
    count++;
    
    if (newCollection) {
        return `"id": "${id}"${middle}"isBestseller": ${isBestseller},\n    "collection": "${newCollection}"`;
    }
    
    // For products beyond 90, just return them as they were, minus any rogue collection tag we might have partially applied earlier
    if (existingCollection) {
        return `"id": "${id}"${middle}"isBestseller": ${isBestseller}`; // strip it
    }
    
    return match;
});

fs.writeFileSync(filePath, content, 'utf8');
console.log(`Successfully processed products. Applied tags up to index ${count}.`);
