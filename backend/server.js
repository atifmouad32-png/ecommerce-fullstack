require("dotenv").config();
const express = require("express");
const cors = require("cors");
const { connect, store } = require("./src/store");
const { initUsers, login } = require("./src/auth");

const app = express();
app.use(cors({ origin: process.env.FRONTEND_URL || "http://localhost:5173" }));
app.use(express.json());

app.get("/api/health", (req, res) =>
  res.json({ status: "ok", mode: store.mode, message: "API e-commerce en ligne." }));

app.post("/api/auth/login", async (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) return res.status(400).json({ message: "Email et mot de passe requis." });
  const result = await login(email, password);
  if (!result) return res.status(401).json({ message: "Email ou mot de passe incorrect." });
  res.json(result);
});

app.use("/api/products", require("./src/routes/products"));
app.use("/api/orders", require("./src/routes/orders"));

app.use((req, res) => res.status(404).json({ message: "Route introuvable." }));
app.use((err, req, res, next) => { console.error(err); res.status(500).json({ message: "Erreur serveur." }); });

const PORT = process.env.PORT || 5000;
(async () => {
  await initUsers();
  await connect();
  app.listen(PORT, () => console.log(`🚀 API sur http://localhost:${PORT} (mode : ${store.mode})`));
})();
