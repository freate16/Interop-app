const express = require('express');
const axios = require('axios');
const cors = require('cors');

const app = express();
const PORT = 3001; // We'll run this proxy on its own port

// Configure CORS to only allow requests from your React app
app.use(cors({ origin: 'http://localhost:3000' }));

// Create a single proxy endpoint
app.get('/proxy', async (req, res) => {
    const targetUrl = req.query.url;

    if (!targetUrl) {
        return res.status(400).send('Error: Target URL is required.');
    }

    try {
        // Your server makes the request to the external WMS server
        const response = await axios.get(targetUrl, {
            responseType: 'text', // Ensure we get the raw text/xml
        });
        
        // Your server sends the WMS server's response back to your React app
        res.set('Content-Type', response.headers['content-type']);
        res.send(response.data);

    } catch (error) {
        console.error('Proxy Error:', error.message);
        res.status(error.response?.status || 500).send(error.message);
    }
});

app.listen(PORT, () => {
    console.log(`✅ CORS Proxy server running on http://localhost:${PORT}`);
});