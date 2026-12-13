
const express = require('express');
const bodyParser = require('body-parser');
const { getStoredItems, storeItems } = require('./data/items');

const app = express();

app.use(bodyParser.json());

app.use((req, res, next) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET,POST,OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    return res.sendStatus(204);
  }

  next();
});

app.get('/', (req, res) => {
  res.send('Myntra backend is running');
});

app.get('/items', async (req, res) => {
  try {
    const storedItems = await getStoredItems();
    await new Promise(resolve => setTimeout(resolve, 3000));
    res.json({ items: storedItems });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Could not fetch items' });
  }
});

app.get('/items/:id', async (req, res) => {
  try {
    const storedItems = await getStoredItems();
    const item = storedItems.find(item => item.id === req.params.id);
    res.json({ item });
  } catch (error) {
    res.status(500).json({ message: 'Could not fetch item' });
  }
});

app.post('/items', async (req, res) => {
  try {
    const existingItems = await getStoredItems();

    const newItem = {
      ...req.body,
      id: Math.random().toString()
    };

    const updatedItems = [newItem, ...existingItems];
    await storeItems(updatedItems);

    res.status(201).json({
      message: 'Stored new item.',
      item: newItem
    });
  } catch (error) {
    res.status(500).json({ message: 'Could not store item' });
  }
});

const PORT = process.env.PORT || 8080;

app.listen(PORT, '0.0.0.0', () => {
  console.log(`Backend running on port ${PORT}`);
});
