// Authentification de démonstration.
// Les mots de passe ne sont JAMAIS stockés en clair : ils sont hachés avec
// bcrypt au démarrage (à partir des variables d'environnement, avec des
// valeurs de démo par défaut). En production, remplacer par une vraie table
// d'utilisateurs en base de données.
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

let users = [];
async function initUsers() {
  users = [
    { id: "u1", name: "Client Démo", email: "demo@boutique.ma", role: "client",
      passwordHash: await bcrypt.hash(process.env.DEMO_PASSWORD || "demo1234", 10) },
    { id: "u2", name: "Administrateur", email: "admin@boutique.ma", role: "admin",
      passwordHash: await bcrypt.hash(process.env.ADMIN_PASSWORD || "admin1234", 10) },
  ];
}
async function login(email, password) {
  const user = users.find((u) => u.email.toLowerCase() === String(email).toLowerCase());
  if (!user) return null;
  if (!(await bcrypt.compare(password, user.passwordHash))) return null;
  const token = jwt.sign(
    { id: user.id, email: user.email, role: user.role, name: user.name },
    process.env.JWT_SECRET || "secret-demo-a-changer",
    { expiresIn: "7d" }
  );
  return { token, user: { id: user.id, name: user.name, email: user.email, role: user.role } };
}
function authRequired(req, res, next) {
  const header = req.headers.authorization || "";
  const token = header.startsWith("Bearer ") ? header.slice(7) : null;
  if (!token) return res.status(401).json({ message: "Authentification requise." });
  try {
    req.user = jwt.verify(token, process.env.JWT_SECRET || "secret-demo-a-changer");
    next();
  } catch { return res.status(401).json({ message: "Session expirée, veuillez vous reconnecter." }); }
}
function adminOnly(req, res, next) {
  if (req.user?.role !== "admin") return res.status(403).json({ message: "Accès réservé à l'administrateur." });
  next();
}
module.exports = { initUsers, login, authRequired, adminOnly };
