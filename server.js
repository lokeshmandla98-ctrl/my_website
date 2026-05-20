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
    fs.writeFileSync(DB_FILE, JSON.stringify([]));
}

// API to get all requests
app.get('/api/requests', (req, res) => {
    const data = JSON.parse(fs.readFileSync(DB_FILE));
    res.json(data);
});

// API to add a new request
app.post('/api/requests', (req, res) => {
    const newRequest = req.body;
    const data = JSON.parse(fs.readFileSync(DB_FILE));
    newRequest.id = Date.now().toString();
    newRequest.status = 'pending';
    data.push(newRequest);
    fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2));
    res.status(201).json({ message: 'Request created successfully' });
});

// API to update request status
app.put('/api/requests/:id', (req, res) => {
    const { id } = req.params;
    const { status } = req.body;
    let data = JSON.parse(fs.readFileSync(DB_FILE));
    const index = data.findIndex(r => r.id === id);

    if (index !== -1) {
        data[index].status = status;
        fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2));
        res.json({ message: 'Status updated successfully' });
    } else {
        res.status(404).json({ message: 'Request not found' });
    }
});

// Catch-all route to serve the React App
app.get(/(.*)/, (req, res) => {
    res.sendFile(path.join(__dirname, 'frontend', 'dist', 'index.html'));
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});