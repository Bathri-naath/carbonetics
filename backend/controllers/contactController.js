const Contact = require('../models/Contact');
const validator = require('validator');

// POST /api/contact
exports.submitContact = async (req, res) => {
  try {
    const { name, email, phone, website, message } = req.body;

    // Validation
    if (!name || !email || !message) {
      return res.status(400).json({ error: 'Name, email, and message are required.' });
    }

    if (!validator.isEmail(email)) {
      return res.status(400).json({ error: 'Please provide a valid email address.' });
    }

    if (website && !validator.isURL(website, { require_protocol: false })) {
      return res.status(400).json({ error: 'Please provide a valid website URL.' });
    }

    const ipAddress =
      req.headers['x-forwarded-for']?.split(',')[0] ||
      req.socket?.remoteAddress ||
      '';

    const contact = await Contact.create({
      name: name.trim().substring(0, 100),
      email: email.trim().toLowerCase().substring(0, 200),
      phone: (phone || '').trim().substring(0, 30),
      website: (website || '').trim().substring(0, 300),
      message: message.trim().substring(0, 5000),
      ipAddress,
    });

    return res.status(201).json({
      success: true,
      message: 'Your message has been received. We will get back to you shortly.',
      id: contact._id,
    });
  } catch (error) {
    console.error('Contact submission error:', error);
    return res.status(500).json({ error: 'Server error. Please try again later.' });
  }
};

// GET /api/contact (admin - list all)
exports.getContacts = async (req, res) => {
  try {
    const contacts = await Contact.find().sort({ createdAt: -1 });
    return res.status(200).json({ success: true, data: contacts });
  } catch (error) {
    console.error('Get contacts error:', error);
    return res.status(500).json({ error: 'Server error.' });
  }
};
