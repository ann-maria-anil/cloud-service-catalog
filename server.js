
const express = require('express');
const path = require('path');

const app = express();

// Use cloud-assigned port or default local port 8080
const PORT = process.env.PORT || 8080;

// Middleware to serve static files from public folder
app.use(express.static(path.join(__dirname, 'public')));

// API 1: Get all cloud services
app.get('/api/services', (req, res) => {
    const services = [
        {
            serviceId: 1,
            serviceName: 'Amazon EC2',
            category: 'IaaS',
            pricingModel: 'Pay-as-you-go'
        },
        {
            serviceId: 2,
            serviceName: 'AWS Lambda',
            category: 'PaaS',
            pricingModel: 'Pay-per-request'
        },
        {
            serviceId: 3,
            serviceName: 'Amazon S3',
            category: 'IaaS',
            pricingModel: 'Pay-per-GB'
        },
        {
            serviceId: 4,
            serviceName: 'Google Cloud Run',
            category: 'PaaS',
            pricingModel: 'Pay-per-use'
        }
    ];

    res.json(services);
});

// API 2: Check system status
app.get('/api/status', (req, res) => {
    res.json({
        status: 'Operational',
        developer: 'Ann Maria Anil',
        environment: 'Cloud PaaS'
    });
});

// Start the server
app.listen(PORT, () => {
    console.log(`Cloud Catalog server running on port ${PORT}`);
});
