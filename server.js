const path = require('path');
const express = require('express');

const app = express();
const PORT = process.env.PORT || 3000;
const HOST = '0.0.0.0';

const PUBLIC_DIR = path.join(__dirname, 'public');

/* The site was staged at /previewsite/ before it was promoted to the root.
   Those links are out in the world — they were shared for review — so they
   are redirected rather than left to 404. Permanent, because the staging
   path is not coming back. */
app.get(/^\/previewsite(\/.*)?$/, (req, res) => {
  const rest = req.params[0] || '/';
  // The luxe concept page did not ship; send anyone holding that link home.
  const target = rest.startsWith('/index-luxe') ? '/' : rest;
  res.redirect(301, target);
});

app.use(express.static(PUBLIC_DIR));

app.get('/', (req, res) => {
  res.sendFile(path.join(PUBLIC_DIR, 'index.html'));
});

app.listen(PORT, HOST, () => {
  console.log(`Server running on http://${HOST}:${PORT}`);
});
