
const express = require('express');

const app = express();

const PORT = process.env.PORT || 3000;

// Home API
app.get('/', (req, res) => {
    res.json({
        message: 'Hello from Azure Node.js Application!',
        status: 'Application is running'
    });
});

// Health Check API
app.get('/health', (req, res) => {
    res.status(200).json({
        status: 'healthy',
        message: 'Application is running'
    });
});

// Start Server
app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server is running on port ${PORT}`);
});
