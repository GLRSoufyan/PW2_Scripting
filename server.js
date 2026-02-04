// We importeren hier express en path mee.
const express = require('express');
const path = require('path');

// Eigen module importeren voor de logica
const spaceship = require('./spaceship');

const app = express();
const PORT = 3000;

// Nodig om de data uit het formulier te kunnen lezen
app.use(express.urlencoded({ extended: true }));
// De map voor de website (html en css)
app.use(express.static('public'));

// De route om de json data te zien
app.get('/status', (req, res) => {
    const currentStatus = spaceship.getStatus();
    res.json(currentStatus);
});

// De route die de data van het formulier opvangt
app.post('/action', (req, res) => {
    const action = req.body.actionType;
    const sensors = req.body.sensors;

    // De actie uitvoeren in de spaceship module
    spaceship.performAction(action, sensors);
    
    // Terug naar de hoofdpagina na het klikken
    res.redirect('/');
});

// Server opstarten op poort 3000
app.listen(PORT, () => {
    console.log(`Website draait op http://localhost:${PORT}`);
});