const express = require('express');
const fetch = require('node-fetch');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.static(path.join(__dirname, 'public')));

app.get('/search', async (req, res) => {
  const query = req.query.q;
  if (!query) return res.redirect('/');

  try {
    const response = await fetch(`https://duckduckgo.com{encodeURIComponent(query)}`, {
      headers: { 'User-Agent': 'Mozilla/5.0' }
    });
    let html = await response.text();
    res.send(html);
  } catch (err) {
    res.status(500).send('Error fetching search results.');
  }
});

app.listen(PORT, () => console.log(`Proxy running on port ${PORT}`));
