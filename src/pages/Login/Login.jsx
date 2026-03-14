import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { signIn } from "../../services/authService";
import "./Login.css";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  async function handleSubmit(e) {
    e.preventDefault();
    setError(null);
    setLoading(true);

    const { error } = await signIn(email, password);

    setLoading(false);

    if (error) {
      setError(error.message);
      return;
    }

    navigate("/dashboard");
  }

  return (
    <section className="d-flex align-items-center justify-content-center py-5 login-section">
      <div className="card border-0 shadow-sm w-100 login-card">
        <div className="card-body p-4 p-md-5">
          <h2 className="mb-1 login-title">Bem-vindo de volta</h2>
          <p className="text-secondary mb-4 login-subtitle">
            Entre com sua conta para continuar
          </p>

          <form onSubmit={handleSubmit}>
            <div className="mb-3">
              <label className="form-label fw-medium login-label">Email</label>
              <input
                type="email"
                className="form-control py-2 login-input"
                placeholder="seu@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div className="mb-3">
              <label className="form-label fw-medium login-label">Senha</label>
              <input
                type="password"
                className="form-control py-2 login-input"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>

            {error && (
              <div className="alert alert-danger py-2 mb-3 login-error">
                {error}
              </div>
            )}

            <button
              type="submit"
              className="btn btn-primary w-100 py-2 mb-3 login-btn"
              disabled={loading}
            >
              {loading ? "Aguarde..." : "Entrar"}
            </button>

            <p className="text-center mb-0 login-footer-link">
              Ainda nao tem conta?{" "}
              <Link to="/cadastro" className="text-primary fw-semibold">
                Cadastre-se
              </Link>
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}
