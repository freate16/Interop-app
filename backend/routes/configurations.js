const express = require('express');
const auth = require('../middleware/auth');
const Configuration = require('../models/configuration');
const router = express.Router();

// Save a configuration
router.post('/', auth, async (req, res) => {
    const { name, serviceType, params } = req.body;
    try {
        const newConfig = new Configuration({
            user: req.user.id,
            name,
            serviceType,
            params,
        });
        const config = await newConfig.save();
        res.json(config);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

// Get all of a user's configurations
router.get('/', auth, async (req, res) => {
    try {
        const configs = await Configuration.find({ user: req.user.id }).sort({ createdAt: -1 });
        res.json(configs);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

module.exports = router;