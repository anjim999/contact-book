// backend/server.js
require('dotenv').config();
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');

const app = express();
const port = process.env.PORT || 5000;

app.use(express.json());
app.use(cors());

// MongoDB Connection
const MONGODB_URI = process.env.MONGODB_URI+'/contact-us';

// Connect to MongoDB and then start the server
mongoose.connect(MONGODB_URI)
    .then(() => {
        console.log('Connected to MongoDB.');
        // This is the line that keeps the server running!
        app.listen(port, () => {
            console.log(`Server is running on http://localhost:${port}`);
        });
    })
    .catch(err => {
        console.error('Could not connect to MongoDB:', err);
    });

// Mongoose Schema and Model
const contactSchema = new mongoose.Schema({
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    phone: { type: String, required: true }
});

const Contact = mongoose.model('contacts', contactSchema);

// GET all contacts with pagination
app.get('/api/contacts', async (req, res) => {
    try {
        const page = parseInt(req.query.page) || 1;
        const limit = parseInt(req.query.limit) || 5;
        const skip = (page - 1) * limit;

        const totalCount = await Contact.countDocuments();
        const contacts = await Contact.find()
            .skip(skip)
            .limit(limit)
            .sort({ name: 1 });

        res.json({
            contacts: contacts,
            totalCount: totalCount,
            totalPages: Math.ceil(totalCount / limit),
            currentPage: page
        });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// POST a new contact
app.post('/api/contacts', async (req, res) => {
    try {
        const { name, email, phone } = req.body;
        
        if (!name || !email || !phone) {
            return res.status(400).json({ error: 'All fields are required.' });
        }
        const emailRegex = /^\S+@\S+\.\S+$/;
        if (!emailRegex.test(email)) {
            return res.status(400).json({ error: 'Invalid email format.' });
        }
        
        const newContact = new Contact({ name, email, phone });
        console.log(newContact)
        const savedContact = await newContact.save();
        res.status(201).json(savedContact);
    } catch (err) {
        if (err.code === 11000) {
            return res.status(409).json({ error: 'A contact with this email already exists.' });
        }
        res.status(500).json({ error: err.message });
    }
});

// DELETE a contact
app.delete('/api/contacts/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const result = await Contact.findByIdAndDelete(id);

        if (!result) {
            return res.status(404).json({ error: 'Contact not found.' });
        }
        res.status(204).send();
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});


//Edit Contact
app.put('/api/contacts/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const result = await Contact.findByIdAndUpdate(id, req.body, { new: true });

        if (!result) {
            return res.status(404).json({ error: 'Contact not found.' });
        }
        res.status(200).json(result);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});