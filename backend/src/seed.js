// Réinitialise les données de démo (mode JSON) : supprime data/db.json,
// qui sera recréé avec les 12 produits de démonstration au prochain démarrage.
const fs = require("fs");
const path = require("path");
const file = path.join(__dirname, "..", "data", "db.json");
if (fs.existsSync(file)) fs.unlinkSync(file);
console.log("✅ Données de démo réinitialisées (data/db.json sera recréé au démarrage).");
