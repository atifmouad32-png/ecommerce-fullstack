// Point d'entrée serverless (Vercel) : initialise l'application une seule fois
// par instance (utilisateurs démo + couche de données), puis délègue chaque
// requête à l'application Express. Aucune écoute réseau ici : Vercel appelle
// cette fonction pour chaque requête /api/* (voir vercel.json).
const app = require("../backend/src/app");
const { connect } = require("../backend/src/store");
const { initUsers } = require("../backend/src/auth");

let ready = null;
function ensureReady() {
  if (!ready) {
    ready = (async () => {
      await initUsers();
      await connect();
    })();
  }
  return ready;
}

module.exports = async (req, res) => {
  await ensureReady();
  app(req, res);
};
