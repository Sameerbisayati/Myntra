
const fs = require('node:fs/promises');
const path = require('node:path');

const itemsFile = path.join(__dirname, '..', 'items.json');

async function getStoredItems() {
  const rawFileContent = await fs.readFile(itemsFile, 'utf-8');
  const data = JSON.parse(rawFileContent);
  return data.items ?? [];
}

function storeItems(items) {
  return fs.writeFile(
    itemsFile,
    JSON.stringify({ items: items || [] })
  );
}

exports.getStoredItems = getStoredItems;
exports.storeItems = storeItems;
