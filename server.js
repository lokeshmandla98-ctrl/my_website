import express from 'express';
import cors from 'cors';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = 3000;
const DB_FILE = 'db.json';

app.use(cors());
app.use(express.json());

// Serve the compiled React files
app.use(express.static(path.join(__dirname, 'frontend', 'dist')));

// Ensure the database file exists
if (!fs.existsSync(DB_FILE)) {
    fs.writeFileSync(DB_FILE, JSON.stringify({}));
}

// Helper to read settings from db
const getSettings = () => {
    try {
        const data = JSON.parse(fs.readFileSync(DB_FILE));
        return data.settings || {};
    } catch (err) {
        return {};
    }
};

const DEFAULT_PASS = 'rarecocoa2025';
const DEFAULT_PIN = '1234';
const STATIC_TOKEN = 'rarecocoa-admin-token-xyz789';

// API to login
app.post('/api/login', (req, res) => {
    const { password, pin } = req.body;
    const settings = getSettings();
    const validPass = settings.password || DEFAULT_PASS;
    const validPin = settings.pin || DEFAULT_PIN;
    
    if (password === validPass && pin === validPin) {
        res.json({ token: STATIC_TOKEN });
    } else {
        res.status(401).json({ error: 'Invalid credentials' });
    }
});

// API to update data
app.post('/api/data', (req, res) => {
    const authHeader = req.headers.authorization;
    if (authHeader !== `Bearer ${STATIC_TOKEN}`) {
        return res.status(401).json({ error: 'Unauthorized' });
    }

    try {
        fs.writeFileSync(DB_FILE, JSON.stringify(req.body, null, 2));
        res.json({ message: 'Data updated successfully' });
    } catch (err) {
        res.status(500).json({ error: 'Failed to update data' });
    }
});

// API to get data
app.get('/api/data', (req, res) => {
    try {
        const data = JSON.parse(fs.readFileSync(DB_FILE));
        res.json(data);
    } catch (err) {
        res.json({});
    }
});

// Catch-all route to serve the React App
app.get(/(.*)/, (req, res) => {
    res.sendFile(path.join(__dirname, 'frontend', 'dist', 'index.html'));
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});