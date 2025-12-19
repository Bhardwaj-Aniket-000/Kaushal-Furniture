const express = require('express');
const router = express.Router();
const { db } = require('../config/firebase');

// Get all products
router.get('/', async (req, res) => {
  try {
    const { category, search, limit = 50 } = req.query;
    let query = db.collection('products');

    if (category && category !== 'All') {
      query = query.where('category', '==', category);
    }

    const snapshot = await query.limit(parseInt(limit)).get();
    const products = [];
    
    snapshot.forEach(doc => {
      products.push({ id: doc.id, ...doc.data() });
    });

    // Filter by search term if provided
    let filteredProducts = products;
    if (search) {
      const searchLower = search.toLowerCase();
      filteredProducts = products.filter(p => 
        p.name.toLowerCase().includes(searchLower) ||
        p.productCode.toLowerCase().includes(searchLower) ||
        (p.shortDescription && p.shortDescription.toLowerCase().includes(searchLower))
      );
    }

    res.json({ success: true, data: filteredProducts, count: filteredProducts.length });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Get single product
router.get('/:id', async (req, res) => {
  try {
    const doc = await db.collection('products').doc(req.params.id).get();
    
    if (!doc.exists) {
      return res.status(404).json({ success: false, error: 'Product not found' });
    }

    res.json({ success: true, data: { id: doc.id, ...doc.data() } });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Create product
router.post('/', async (req, res) => {
  try {
    const productData = {
      ...req.body,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    const docRef = await db.collection('products').add(productData);
    res.status(201).json({ success: true, data: { id: docRef.id, ...productData } });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Update product
router.put('/:id', async (req, res) => {
  try {
    const productData = {
      ...req.body,
      updatedAt: new Date().toISOString()
    };

    await db.collection('products').doc(req.params.id).update(productData);
    res.json({ success: true, data: { id: req.params.id, ...productData } });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Delete product
router.delete('/:id', async (req, res) => {
  try {
    await db.collection('products').doc(req.params.id).delete();
    res.json({ success: true, message: 'Product deleted successfully' });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

module.exports = router;
