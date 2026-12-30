const API = import.meta.env.VITE_API_URL || "/api";
export const formatMAD = (n) =>
  new Intl.NumberFormat("fr-MA", { style: "currency", currency: "MAD", maximumFractionDigits: 0 }).format(n);

async function request(path, { method = "GET", body, auth = false } = {}) {
  const headers = { "Content-Type": "application/json" };
  if (auth) {
    const token = localStorage.getItem("token");
    if (token) headers.Authorization = `Bearer ${token}`;
  }
  const res = await fetch(`${API}${path}`, { method, headers, body: body ? JSON.stringify(body) : undefined });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.message || "Erreur lors de la requête.");
  return data;
}
export const api = {
  getProducts: (params = {}) => {
    const q = new URLSearchParams(params).toString();
    return request(`/products${q ? "?" + q : ""}`);
  },
  getProduct: (id) => request(`/products/${id}`),
  createProduct: (d) => request("/products", { method: "POST", body: d, auth: true }),
  updateProduct: (id, d) => request(`/products/${id}`, { method: "PUT", body: d, auth: true }),
  deleteProduct: (id) => request(`/products/${id}`, { method: "DELETE", auth: true }),
  login: (email, password) => request("/auth/login", { method: "POST", body: { email, password } }),
  createOrder: (d) => request("/orders", { method: "POST", body: d, auth: true }),
  getOrders: () => request("/orders", { auth: true }),
  health: () => request("/health"),
};
