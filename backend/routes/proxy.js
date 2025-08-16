const express = require('express');
const axios = require('axios');
const router = express.Router();

// Generic proxy handler
const handleProxy = async (req, res) => {
    // The actual target URL is passed as a query parameter
    const { url } = req.query;
    if (!url) {
        return res.status(400).json({ message: 'Target URL is required' });
    }

    try {
        // Use axios to make the request to the target URL
        const response = await axios.get(url, {
            // Forward headers if necessary, or handle specific content types
            responseType: 'text' // Get raw text/xml to forward
        });
        
        // Forward the content type from the original response
        res.header('Content-Type', response.headers['content-type']);
        res.send(response.data);

    } catch (error) {
        console.error('Proxy Error:', error.message);
        // Forward the error status and message if possible
        const status = error.response ? error.response.status : 500;
        const message = error.response ? error.response.data : 'Proxy request failed';
        res.status(status).send(message);
    }
};

// Define routes for each service type to use the same handler
router.get('/wms', handleProxy);
router.get('/wfs', handleProxy);
router.get('/sos', handleProxy);

module.exports = router;