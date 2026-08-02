import express from 'express';
import fetch from 'node-fetch';
import cors from 'cors';

const app = express();
const PORT = 3000;

app.use(cors());

app.get('/api/deezer/*', async (req, res) => {
  // Extract path after /api/deezer/
  const endpoint = req.params[0];
  const query = new URLSearchParams(req.query).toString();
  
  try {
    const response = await fetch(`https://api.deezer.com/${endpoint}?${query}`);
    const data = await response.json();
    res.json(data);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch from Deezer' });
  }
});

app.listen(PORT, () => {
  console.log(`Backend proxy running on http://localhost:${PORT}`);
});
