import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { loginUser } from "../features/auth/authSlice";

export default function LoginPage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { status, error, user } = useSelector((s) => s.auth);
  const [email, setEmail] = useState("demo@boutique.ma");
  const [password, setPassword] = useState("demo1234");
  if (user) navigate(user.role === "admin" ? "/admin" : "/");

  const submit = async (e) => {
    e.preventDefault();
    const result = await dispatch(loginUser({ email, password }));
    if (loginUser.fulfilled.match(result)) navigate(result.payload.user.role === "admin" ? "/admin" : "/");
  };
  const quickLogin = (em, pw) => { setEmail(em); setPassword(pw); dispatch(loginUser({ email: em, password: pw })).then((r) => { if (loginUser.fulfilled.match(r)) navigate(r.payload.user.role === "admin" ? "/admin" : "/"); }); };

  return (
    <main>
      <h1>Connexion</h1>
      <p className="info">Comptes de démonstration (aucune donnée réelle) :</p>
      <div className="demo-accounts">
        <button className="btn" onClick={() => quickLogin("demo@boutique.ma", "demo1234")}>👤 Client démo — demo@boutique.ma</button>
        <button className="btn" onClick={() => quickLogin("admin@boutique.ma", "admin1234")}>🔑 Admin démo — admin@boutique.ma</button>
      </div>
      {error && <p className="error">{error}</p>}
      <form className="form" onSubmit={submit}>
        <label>Email<input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} /></label>
        <label>Mot de passe<input type="password" required value={password} onChange={(e) => setPassword(e.target.value)} /></label>
        <button className="btn btn-primary" disabled={status === "loading"}>{status === "loading" ? "Connexion…" : "Se connecter"}</button>
      </form>
    </main>
  );
}
