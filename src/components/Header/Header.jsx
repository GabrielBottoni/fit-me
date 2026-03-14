import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth";
import { signOut } from "../../services/authService";

export default function Header() {
  const { user } = useAuth();
  const navigate = useNavigate();

  async function handleLogout() {
    await signOut();
    navigate("/");
  }

  return (
    <nav className="navbar navbar-light bg-white border-bottom px-4 py-3">
      <Link
        to="/"
        className="d-flex align-items-center gap-2 text-decoration-none"
      >
        <div
          className="d-flex align-items-center justify-content-center bg-primary rounded"
          style={{ width: 32, height: 32 }}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="18"
            height="18"
            fill="white"
            viewBox="0 0 16 16"
          >
            <path d="M8.186 1.113a.5.5 0 0 0-.372 0L1.846 3.5l2.404.961L10.404 2l-2.218-.887zm3.564 1.426L5.596 5l2.404.961 6.058-2.662-2.308-.862zM1 4.239V13a1 1 0 0 0 .686.957l6.5 2.25A1 1 0 0 0 9 16.5V7.5L1 4.24zM9 16.5l.814-.282L16 13.75V4.24L9 7.5v9z" />
          </svg>
        </div>
        <span className="fw-semibold fs-5 text-dark">Fit-me</span>
      </Link>

      <div className="d-flex align-items-center gap-3">
        {user ? (
          <>
            <Link
              to="/dashboard"
              className="text-decoration-none text-secondary"
              style={{ fontSize: 14 }}
            >
              Dashboard
            </Link>
            <Link
              to="/treinos"
              className="text-decoration-none text-secondary"
              style={{ fontSize: 14 }}
            >
              Treinos
            </Link>
            <Link
              to="/graficos"
              className="text-decoration-none text-secondary"
              style={{ fontSize: 14 }}
            >
              Graficos
            </Link>
            <button className="btn btn-primary px-4" onClick={handleLogout}>
              Sair
            </button>
          </>
        ) : (
          <>
            <Link
              to="/login"
              className="text-decoration-none text-secondary"
              style={{ fontSize: 14 }}
            >
              Entrar
            </Link>
            <Link to="/cadastro" className="btn btn-primary px-4">
              Cadastrar
            </Link>
          </>
        )}
      </div>
    </nav>
  );
}
