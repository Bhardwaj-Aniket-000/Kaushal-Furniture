const express = require('express');
const router = express.Router();
const { db } = require('../config/firebase');

// Get all categories
router.get('/', async (req, res) => {
  try {
    const snapshot = await db.collection('categories').orderBy('name').get();
    const categories = [];
    
    snapshot.forEach(doc => {
      categories.push({ id: doc.id, ...doc.data() });
    });

    res.json({ success: true, data: categories, count: categories.length });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Get single category
router.get('/:id', async (req, res) => {
  try {
    const doc = await db.collection('categories').doc(req.params.id).get();
    
    if (!doc.exists) {
      return res.status(404).json({ success: false, error: 'Category not found' });
    }

    res.json({ success: true, data: { id: doc.id, ...doc.data() } });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Create category
router.post('/', async (req, res) => {
  try {
    const docRef = await db.collection('categories').add(req.body);
    res.status(201).json({ success: true, data: { id: docRef.id, ...req.body } });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Update category
router.put('/:id', async (req, res) => {
  try {
    await db.collection('categories').doc(req.params.id).update(req.body);
    res.json({ success: true, data: { id: req.params.id, ...req.body } });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Delete category
router.delete('/:id', async (req, res) => {
  try {
    await db.collection('categories').doc(req.params.id).delete();
    res.json({ success: true, message: 'Category deleted successfully' });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

module.exports = router;
