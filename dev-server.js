// Local dev server — mirrors the Vercel routing
require('dotenv').config();
const express = require('express');
const path    = require('path');
const app     = express();

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

const handlers = {
  start:   require('./api/start.js'),
  respond: require('./api/respond.js'),
  results: require('./api/results.js'),
  export:  require('./api/export.js'),
};

Object.entries(handlers).forEach(([name, fn]) => {
  app.all(`/api/${name}`, (req, res) => fn(req, res));
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () =>
  console.log(`Dev server → http://localhost:${PORT}`)
).on('error', e => {
  if (e.code === 'EADDRINUSE') {
    const alt = Number(PORT) + 1;
    app.listen(alt, () =>
      console.log(`Port ${PORT} in use — dev server → http://localhost:${alt}`)
    );
  } else throw e;
});
