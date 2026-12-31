// Couche de données : MongoDB quand MONGODB_URI est défini et joignable,
// sinon stockage local (fichier JSON) — la démo fonctionne sans aucune base.
// Les deux modes exposent exactement la même API, les routes ne changent pas.
const fs = require("fs");
const path = require("path");
const mongoose = require("mongoose");
const seedProducts = require("./seedProducts");

const DATA_FILE = path.join(__dirname, "..", "data", "db.json");
let mode = "json"; // "mongo" | "json"
let Product = null;
let Order = null;
// Secours en mémoire : sur un système de fichiers en lecture seule (fonctions
// serverless Vercel), l'écriture de data/db.json échoue ; les données vivent
// alors en mémoire pour la durée de vie de l'instance, sans planter.
let memDb = null;

const productSchema = new mongoose.Schema({
  name: String, category: String, price: Number, oldPrice: { type: Number, default: null },
  stock: Number, rating: { type: Number, default: 4.5 }, image: String,
  description: String, badge: { type: String, default: null },
}, { timestamps: true });
const orderSchema = new mongoose.Schema({
  userEmail: String, customerName: String, address: String, phone: String,
  items: [{ productId: String, name: String, price: Number, quantity: Number, image: String }],
  total: Number, status: { type: String, default: "En préparation" },
}, { timestamps: true });

function loadJson() {
  if (memDb) return memDb;
  try {
    if (fs.existsSync(DATA_FILE)) return JSON.parse(fs.readFileSync(DATA_FILE, "utf8"));
  } catch { /* fichier corrompu : on réinitialise avec les données de démo */ }
  const data = {
    products: seedProducts.map((p, i) => ({ _id: `p${i + 1}`, ...p, createdAt: new Date().toISOString() })),
    orders: [],
  };
  saveJson(data);
  return data;
}
function saveJson(data) {
  try {
    fs.mkdirSync(path.dirname(DATA_FILE), { recursive: true });
    fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2));
  } catch {
    // Système de fichiers en lecture seule (serverless) : on garde les
    // données en mémoire pour la durée de vie de l'instance.
    memDb = data;
  }
}
const toPublic = (p) => (p && p.toObject ? p.toObject() : p);

async function connect() {
  const uri = process.env.MONGODB_URI;
  if (!uri) { console.log("ℹ️  Aucun MONGODB_URI : mode démo (fichier data/db.json)."); return; }
  try {
    await mongoose.connect(uri, { serverSelectionTimeoutMS: 4000 });
    mode = "mongo";
    Product = mongoose.models.Product || mongoose.model("Product", productSchema);
    Order = mongoose.models.Order || mongoose.model("Order", orderSchema);
    if ((await Product.countDocuments()) === 0) {
      await Product.insertMany(seedProducts);
      console.log("🌱 Produits de démonstration insérés dans MongoDB.");
    }
    console.log("✅ Connecté à MongoDB.");
  } catch (err) {
    mode = "json";
    console.log("⚠️  MongoDB injoignable (" + err.message + ") — bascule en mode démo (data/db.json).");
  }
}

const store = {
  get mode() { return mode; },
  async listProducts({ search = "", category = "", sort = "" } = {}) {
    if (mode === "mongo") {
      const q = {};
      if (category) q.category = category;
      if (search) q.name = { $regex: search, $options: "i" };
      let query = Product.find(q);
      if (sort === "price-asc") query = query.sort({ price: 1 });
      if (sort === "price-desc") query = query.sort({ price: -1 });
      if (sort === "rating") query = query.sort({ rating: -1 });
      return (await query).map(toPublic);
    }
    let list = loadJson().products;
    if (category) list = list.filter((p) => p.category === category);
    if (search) list = list.filter((p) => (p.name + " " + p.description).toLowerCase().includes(search.toLowerCase()));
    if (sort === "price-asc") list = [...list].sort((a, b) => a.price - b.price);
    if (sort === "price-desc") list = [...list].sort((a, b) => b.price - a.price);
    if (sort === "rating") list = [...list].sort((a, b) => b.rating - a.rating);
    return list;
  },
  async getProduct(id) {
    if (mode === "mongo") return toPublic(await Product.findById(id).catch(() => null));
    return loadJson().products.find((p) => p._id === id) || null;
  },
  async createProduct(data) {
    if (mode === "mongo") return toPublic(await Product.create(data));
    const db = loadJson();
    const p = { _id: "p" + Date.now(), rating: 4.5, oldPrice: null, badge: null, ...data, createdAt: new Date().toISOString() };
    db.products.push(p); saveJson(db); return p;
  },
  async updateProduct(id, data) {
    if (mode === "mongo") return toPublic(await Product.findByIdAndUpdate(id, data, { new: true }));
    const db = loadJson();
    const i = db.products.findIndex((p) => p._id === id);
    if (i === -1) return null;
    db.products[i] = { ...db.products[i], ...data }; saveJson(db); return db.products[i];
  },
  async deleteProduct(id) {
    if (mode === "mongo") return !!(await Product.findByIdAndDelete(id));
    const db = loadJson();
    const before = db.products.length;
    db.products = db.products.filter((p) => p._id !== id); saveJson(db);
    return db.products.length < before;
  },
  async createOrder(order) {
    if (mode === "mongo") return toPublic(await Order.create(order));
    const db = loadJson();
    const o = { _id: "o" + Date.now(), status: "En préparation", ...order, createdAt: new Date().toISOString() };
    db.orders.push(o); saveJson(db); return o;
  },
  async listOrders(email, isAdmin) {
    if (mode === "mongo") {
      const q = isAdmin ? {} : { userEmail: email };
      return (await Order.find(q).sort({ createdAt: -1 })).map(toPublic);
    }
    const orders = loadJson().orders;
    return (isAdmin ? orders : orders.filter((o) => o.userEmail === email)).slice().reverse();
  },
  async decrementStock(items) {
    if (mode === "mongo") {
      for (const it of items) await Product.findByIdAndUpdate(it.productId, { $inc: { stock: -it.quantity } });
      return;
    }
    const db = loadJson();
    for (const it of items) {
      const p = db.products.find((x) => x._id === it.productId);
      if (p) p.stock = Math.max(0, p.stock - it.quantity);
    }
    saveJson(db);
  },
};

module.exports = { connect, store };
