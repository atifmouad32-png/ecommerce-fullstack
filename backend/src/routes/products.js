const express = require("express");
const { store } = require("../store");
const { authRequired, adminOnly } = require("../auth");
const router = express.Router();

function validateProduct(req, res, next) {
  const { name, category, price, stock } = req.body;
  if (!name || !category || price === undefined || stock === undefined)
    return res.status(400).json({ message: "Nom, catégorie, prix et stock sont obligatoires." });
  if (Number(price) < 0 || Number(stock) < 0)
    return res.status(400).json({ message: "Le prix et le stock doivent être positifs." });
  next();
}

router.get("/", async (req, res) => {
  const products = await store.listProducts(req.query);
  res.json(products);
});
router.get("/:id", async (req, res) => {
  const product = await store.getProduct(req.params.id);
  if (!product) return res.status(404).json({ message: "Produit introuvable." });
  res.json(product);
});
router.post("/", authRequired, adminOnly, validateProduct, async (req, res) => {
  res.status(201).json(await store.createProduct(req.body));
});
router.put("/:id", authRequired, adminOnly, validateProduct, async (req, res) => {
  const product = await store.updateProduct(req.params.id, req.body);
  if (!product) return res.status(404).json({ message: "Produit introuvable." });
  res.json(product);
});
router.delete("/:id", authRequired, adminOnly, async (req, res) => {
  if (!(await store.deleteProduct(req.params.id)))
    return res.status(404).json({ message: "Produit introuvable." });
  res.json({ message: "Produit supprimé." });
});
module.exports = router;
