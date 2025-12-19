const express = require('express');
const router = express.Router();
const { db } = require('../config/firebase');

// Get all gallery items
router.get('/', async (req, res) => {
  try {
    const { category } = req.query;
    let query = db.collection('gallery').orderBy('uploadDate', 'desc');

    if (category) {
      query = query.where('category', '==', category);
    }

    const snapshot = await query.get();
    const gallery = [];
    
    snapshot.forEach(doc => {
      gallery.push({ id: doc.id, ...doc.data() });
    });

    res.json({ success: true, data: gallery, count: gallery.length });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Create, update, delete routes
router.post('/', async (req, res) => {
  try {
    const galleryData = {
      ...req.body,
      uploadDate: new Date().toISOString()
    };
    const docRef = await db.collection('gallery').add(galleryData);
    res.status(201).json({ success: true, data: { id: docRef.id, ...galleryData } });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

router.delete('/:id', async (req, res) => {
  try {
    await db.collection('gallery').doc(req.params.id).delete();
    res.json({ success: true, message: 'Gallery item deleted successfully' });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

module.exports = router;
