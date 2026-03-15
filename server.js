const express = require('express');
const cors = require('cors');

const app = express();
const PORT = 3000;

// মিডলওয়্যার
app.use(cors());
app.use(express.json());

// মেমোরিতে ডাটা সংরক্ষণের জন্য অ্যারে (কোনো ফাইল ব্যবহার করা হয়নি)
let allData = [];

// হোম রুট
app.get('/', (req, res) => {
    res.json({ 
        message: 'API Server is running (memory storage)',
        endpoints: { 
            post: 'POST /api/data (send data)',
            get: 'GET /api/data (get all data)',
            info: 'GET /api/info (server info)'
        }
    });
});

// নতুন ডাটা জমা দেওয়া (POST)
app.post('/api/data', (req, res) => {
    const { source, ...rest } = req.body;
    
    if (!source) {
        return res.status(400).json({ error: 'source is required' });
    }

    const newEntry = {
        id: Date.now() + '-' + Math.random().toString(36).substring(2, 6),
        timestamp: new Date().toLocaleString('bn-BD', { timeZone: 'Asia/Dhaka' }),
        source: source,
        data: rest
    };

    allData.push(newEntry);
    console.log(`New data from ${source}, total: ${allData.length}`);

    res.json({ success: true, id: newEntry.id });
});

// সব ডাটা পাওয়া (GET) – ড্যাশবোর্ড এটা ব্যবহার করবে
app.get('/api/data', (req, res) => {
    res.json(allData);
});

// সার্ভার তথ্য
app.get('/api/info', (req, res) => {
    const networkInterfaces = require('os').networkInterfaces();
    const ip = networkInterfaces['Wi-Fi']?.find(d => d.family === 'IPv4')?.address || 'localhost';
    res.json({ 
        localIp: ip, 
        port: PORT,
        dataCount: allData.length,
        storage: 'memory (no file)'
    });
});

// সার্ভার চালু
app.listen(PORT, '0.0.0.0', () => {
    console.log(`✅ API সার্ভার চলছে (মেমোরি মোড):`);
    console.log(`   লোকাল: http://localhost:${PORT}`);
    console.log(`   নেটওয়ার্ক: http://${require('os').networkInterfaces()['Wi-Fi']?.find(d => d.family === 'IPv4')?.address}:${PORT}`);
});