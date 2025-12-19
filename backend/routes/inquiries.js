const express = require('express');
const router = express.Router();
const { db } = require('../config/firebase');

// Get all inquiries
router.get('/', async (req, res) => {
  try {
    const { status, limit = 100 } = req.query;
    let query = db.collection('inquiries').orderBy('inquiryDate', 'desc');

    if (status) {
      query = query.where('status', '==', status);
    }

    const snapshot = await query.limit(parseInt(limit)).get();
    const inquiries = [];
    
    snapshot.forEach(doc => {
      inquiries.push({ id: doc.id, ...doc.data() });
    });

    res.json({ success: true, data: inquiries, count: inquiries.length });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Get single inquiry
router.get('/:id', async (req, res) => {
  try {
    const doc = await db.collection('inquiries').doc(req.params.id).get();
    
    if (!doc.exists) {
      return res.status(404).json({ success: false, error: 'Inquiry not found' });
    }

    res.json({ success: true, data: { id: doc.id, ...doc.data() } });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Create inquiry
router.post('/', async (req, res) => {
  try {
    const inquiryData = {
      ...req.body,
      inquiryDate: new Date().toISOString(),
      status: req.body.status || 'New',
      priority: req.body.priority || 'Medium'
    };

    const docRef = await db.collection('inquiries').add(inquiryData);
    res.status(201).json({ success: true, data: { id: docRef.id, ...inquiryData } });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Update inquiry
router.put('/:id', async (req, res) => {
  try {
    await db.collection('inquiries').doc(req.params.id).update(req.body);
    res.json({ success: true, data: { id: req.params.id, ...req.body } });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Delete inquiry
router.delete('/:id', async (req, res) => {
  try {
    await db.collection('inquiries').doc(req.params.id).delete();
    res.json({ success: true, message: 'Inquiry deleted successfully' });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

module.exports = router;
