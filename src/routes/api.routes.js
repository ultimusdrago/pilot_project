const express = require('express');
const router = express.Router();

// Base route
router.get('/', (req, res) => {
    res.json({ message: 'Welcome to the server!' });
});

// Route with parameters
router.get('/:name', (req, res) => {
    res.json({ message: `Hello, ${req.params.name}!` });
});

// POST route
router.post('/data', (req, res) => {
    const data = req.body;
    res.json({ 
        message: 'Data received successfully',
        data: data
    });
});

module.exports = router;