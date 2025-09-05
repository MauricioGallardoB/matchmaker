import express from 'express';
const app = express();
const PORT = process.env.PORT || 8080;

app.use(express.json());

// Health check endpoint
app.get('/ping', (req, res) => {
  res.json({ status: 'ok' });
});

// Simple matchmaker placeholder
app.post('/match', (req, res) => {
  const { players } = req.body || {};
  // For now, simply return pairs of players as they come
  const matches = [];
  if (Array.isArray(players)) {
    for (let i = 0; i < players.length; i += 2) {
      matches.push(players.slice(i, i + 2));
    }
  }
  res.json({ matches });
});

app.listen(PORT, () => {
  console.log(`Matchmaker listening on port ${PORT}`);
});