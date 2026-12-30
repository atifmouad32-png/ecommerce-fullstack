const express = require("express");
const { store } = require("../store");
const { authRequired } = require("../auth");
const router = express.Router();

// Créer une commande (checkout) : vérifie le stock, calcule le total côté serveur.
router.post("/", authRequired, async (req, res) => {
  const { items, customerName, address, phone } = req.body;
  if (!Array.isArray(items) || items.length === 0)
    return res.status(400).json({ message: "Le panier est vide." });
  if (!customerName || !address || !phone)
    return res.status(400).json({ message: "Nom, adresse et téléphone sont obligatoires." });

  const detailed = [];
  for (const item of items) {
    const product = await store.getProduct(item.productId);
    if (!product) return res.status(400).json({ message: `Produit introuvable : ${item.productId}` });
    if (product.stock < item.quantity)
      return res.status(400).json({ message: `Stock insuffisant pour « ${product.name} » (reste ${product.stock}).` });
    detailed.push({ productId: product._id, name: product.name, price: product.price, quantity: item.quantity, image: product.image });
  }
  const total = detailed.reduce((s, i) => s + i.price * i.quantity, 0);
  const order = await store.createOrder({
    userEmail: req.user.email, customerName, address, phone, items: detailed, total,
  });
  await store.decrementStock(detailed);
  res.status(201).json(order);
});

// Mes commandes (client) ou toutes les commandes (admin).
router.get("/", authRequired, async (req, res) => {
  res.json(await store.listOrders(req.user.email, req.user.role === "admin"));
});
module.exports = router;
