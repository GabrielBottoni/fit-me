import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { signUp } from "../../services/authService";
import "./Cadastro.css";

export default function Cadastro() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  async function handleSubmit(e) {
    e.preventDefault();
    setError(null);
    setLoading(true);

    const { error } = await signUp(email, password);

    setLoading(false);

    if (error) {
      setError(error.message);
      return;
    }

    navigate("/dashboard");
  }

  return (
    <section className="d-flex align-items-center justify-content-center py-5 cadastro-section">
      <div className="card border-0 shadow-sm w-100 cadastro-card">
        <div className="card-body p-4 p-md-5">
          <h2 className="mb-1 cadastro-title">Crie sua conta</h2>
          <p className="text-secondary mb-4 cadastro-subtitle">
            Comece sua jornada de evolucao hoje
          </p>

          <form onSubmit={handleSubmit}>
            <div className="mb-3">
              <label className="form-label fw-medium cadastro-label">
                Email
              </label>
              <input
                type="email"
                className="form-control py-2 cadastro-input"
                placeholder="seu@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div className="mb-3">
              <label className="form-label fw-medium cadastro-label">
                Senha
              </label>
              <input
                type="password"
                className="form-control py-2 cadastro-input"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>

            {error && (
              <div className="alert alert-danger py-2 mb-3 cadastro-error">
                {error}
              </div>
            )}

            <button
              type="submit"
              className="btn btn-primary w-100 py-2 mb-3 cadastro-btn"
              disabled={loading}
            >
              {loading ? "Aguarde..." : "Criar conta"}
            </button>

            <p className="text-center mb-0 cadastro-footer-link">
              Ja tem uma conta?{" "}
              <Link to="/login" className="text-primary fw-semibold">
                Entrar
              </Link>
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}
