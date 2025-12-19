const express = require('express');
const router = express.Router();
const { db } = require('../config/firebase');

// Get all clients
router.get('/', async (req, res) => {
  try {
    const snapshot = await db.collection('clients').orderBy('institutionName').get();
    const clients = [];
    
    snapshot.forEach(doc => {
      clients.push({ id: doc.id, ...doc.data() });
    });

    res.json({ success: true, data: clients, count: clients.length });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Create, update, delete routes similar to categories
router.post('/', async (req, res) => {
  try {
    const docRef = await db.collection('clients').add(req.body);
    res.status(201).json({ success: true, data: { id: docRef.id, ...req.body } });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

router.put('/:id', async (req, res) => {
  try {
    await db.collection('clients').doc(req.params.id).update(req.body);
    res.json({ success: true, data: { id: req.params.id, ...req.body } });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

router.delete('/:id', async (req, res) => {
  try {
    await db.collection('clients').doc(req.params.id).delete();
    res.json({ success: true, message: 'Client deleted successfully' });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

module.exports = router;
