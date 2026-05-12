const express = require('express');
const router = express.Router();
const { submitContact, getContacts } = require('../controllers/contactController');

// POST /api/contact - submit contact form
router.post('/', submitContact);

// GET /api/contact - list all contacts (protect this in production with auth middleware)
router.get('/', getContacts);

module.exports = router;
