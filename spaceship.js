// Hier slaan we de info van het schip op
let shipState = {
    batteryLevel: 85,
    activeSensors: [],
    resources: ["IJzererts", "Zilver"],
    lastAction: "Systeem opgestart"
};

// Stuurd de status terug naar de server
function getStatus() {
    return shipState;
}

// Deze functie doet alle berekeningen voor de acties
function performAction(action, sensors) {
    // Checken of er sensoren zijn aangevinkt, anders maken we de lijst leeg
    if (!sensors) {
        shipState.activeSensors = [];
    } else if (Array.isArray(sensors)) {
        shipState.activeSensors = sensors;
    } else {
        // Als er maar 1 sensor is, maken we er toch een lijstje van
        shipState.activeSensors = [sensors];
    }

    // Kijken welke knop de gebruiker heeft ingedrukt
    switch (action) {
        case 'move_forward':
            shipState.lastAction = "Voertuig beweegt vooruit";
            shipState.batteryLevel -= 5; // Kost stroom
            break;
        case 'turn_left':
            shipState.lastAction = "Voertuig draait naar links";
            shipState.batteryLevel -= 2;
            break;
        case 'sleep':
            shipState.lastAction = "Slaapstand actief (batterij laadt op)";
            shipState.batteryLevel += 10;
            break;
        default:
            shipState.lastAction = "Onbekende actie";
            break;
    }

    // Batterij mag niet over de 100 of onder de 0 gaan
    if (shipState.batteryLevel > 100) shipState.batteryLevel = 100;
    if (shipState.batteryLevel < 0) shipState.batteryLevel = 0;
}

// Exporteren zodat we het in server.js kunnen gebruiken
module.exports = {
    getStatus,
    performAction
};