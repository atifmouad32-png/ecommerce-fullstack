import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { fetchProducts } from "../features/products/productsSlice";
import { api, formatMAD } from "../api/client";

const empty = { name: "", category: "Électronique", price: "", stock: "", image: "", description: "" };
const CATEGORIES = ["Électronique", "Mode", "Maison", "Beauté", "Sport"];

export default function AdminPage() {
  const dispatch = useDispatch();
  const { user } = useSelector((s) => s.auth);
  const { list } = useSelector((s) => s.products);
  const [form, setForm] = useState(empty);
  const [editingId, setEditingId] = useState(null);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  useEffect(() => { dispatch(fetchProducts({})); }, [dispatch]);
  if (!user || user.role !== "admin")
    return <main><h1>Administration</h1><p className="info">Cette page est réservée à l'administrateur.</p><Link className="btn btn-primary" to="/connexion">Se connecter en admin</Link></main>;

  const save = async (e) => {
    e.preventDefault(); setError(""); setMessage("");
    const payload = { ...form, price: Number(form.price), stock: Number(form.stock) };
    try {
      if (editingId) await api.updateProduct(editingId, payload);
      else await api.createProduct(payload);
      setMessage(editingId ? "Produit modifié." : "Produit créé.");
      setForm(empty); setEditingId(null); dispatch(fetchProducts({}));
    } catch (err) { setError(err.message); }
  };
  const remove = async (id, name) => {
    if (!window.confirm(`Supprimer « ${name} » ?`)) return;
    try { await api.deleteProduct(id); setMessage("Produit supprimé."); dispatch(fetchProducts({})); }
    catch (err) { setError(err.message); }
  };
  const edit = (p) => { setForm({ name: p.name, category: p.category, price: p.price, stock: p.stock, image: p.image, description: p.description }); setEditingId(p._id); window.scrollTo(0, 0); };

  return (
    <main>
      <h1>Administration des produits</h1>
      <p className="info">Connecté en tant que {user.name} ({user.email}). <Link to="/commandes">Voir toutes les commandes →</Link></p>
      {message && <p className="success">{message}</p>}
      {error && <p className="error">{error}</p>}
      <form className="form" onSubmit={save}>
        <h2>{editingId ? "Modifier le produit" : "Ajouter un produit"}</h2>
        <label>Nom<input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} /></label>
        <label>Catégorie<select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}>{CATEGORIES.map((c) => <option key={c}>{c}</option>)}</select></label>
        <label>Prix (MAD)<input required type="number" min="0" value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} /></label>
        <label>Stock<input required type="number" min="0" value={form.stock} onChange={(e) => setForm({ ...form, stock: e.target.value })} /></label>
        <label>Image (URL)<input value={form.image} placeholder="https://…" onChange={(e) => setForm({ ...form, image: e.target.value })} /></label>
        <label>Description<textarea rows="3" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} /></label>
        <div>
          <button className="btn btn-primary">{editingId ? "Enregistrer" : "Ajouter le produit"}</button>
          {editingId && <button type="button" className="btn btn-ghost" onClick={() => { setForm(empty); setEditingId(null); }}>Annuler</button>}
        </div>
      </form>
      <h2>Catalogue ({list.length} produits)</h2>
      <table className="table">
        <thead><tr><th>Produit</th><th>Catégorie</th><th>Prix</th><th>Stock</th><th>Actions</th></tr></thead>
        <tbody>
          {list.map((p) => (
            <tr key={p._id}>
              <td>{p.name}</td><td>{p.category}</td><td>{formatMAD(p.price)}</td><td>{p.stock}</td>
              <td><button className="btn btn-small" onClick={() => edit(p)}>Modifier</button> <button className="btn btn-small btn-danger" onClick={() => remove(p._id, p.name)}>Supprimer</button></td>
            </tr>
          ))}
        </tbody>
      </table>
    </main>
  );
}
