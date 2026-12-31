// Point d'entrée local : initialise les utilisateurs et la couche de données,
// puis démarre l'écoute HTTP. L'application Express elle-même vit dans src/app.js
// pour être réutilisée par la fonction serverless api/index.js (Vercel).
const app = require("./src/app");
const { connect, store } = require("./src/store");
const { initUsers } = require("./src/auth");

const PORT = process.env.PORT || 5000;
(async () => {
  await initUsers();
  await connect();
  app.listen(PORT, () => console.log(`🚀 API sur http://localhost:${PORT} (mode : ${store.mode})`));
})();
