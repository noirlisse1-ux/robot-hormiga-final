const express = require('express');
const path = require('path');

const app = express();

app.use(express.static(path.join(__dirname, 'dashboard')));

app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'dashboard', 'index.html'));
});

app.get('/status', (req, res) => {
  res.json({
    ok: true,
    running: true,
    capital: 1000,
    mensaje: 'Robot Hormiga activo'
  });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Robot Hormiga Pro corriendo en puerto ${PORT}`);
});
