import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth";
import { criarTreino } from "../../services/treinosService";
import "./NovoTreino.css";

export default function NovoTreino() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [nome, setNome] = useState("");
  const [data, setData] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  async function handleSubmit(e) {
    e.preventDefault();
    setError(null);
    setLoading(true);

    const { data: treino, error } = await criarTreino(user.id, nome, data);

    setLoading(false);

    if (error) {
      setError(error.message);
      return;
    }

    navigate(`/treino/${treino.id}`);
  }

  return (
    <div className="novotreino-page">
      <div className="container py-4 novotreino-container">
        <div className="mb-4">
          <button
            className="btn p-0 d-flex align-items-center gap-2 mb-3 novotreino-voltar-btn"
            onClick={() => navigate("/treinos")}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="14"
              height="14"
              fill="currentColor"
              viewBox="0 0 16 16"
            >
              <path
                fillRule="evenodd"
                d="M15 8a.5.5 0 0 0-.5-.5H2.707l3.147-3.146a.5.5 0 1 0-.708-.708l-4 4a.5.5 0 0 0 0 .708l4 4a.5.5 0 0 0 .708-.708L2.707 8.5H14.5A.5.5 0 0 0 15 8z"
              />
            </svg>
            Voltar
          </button>
          <h1 className="novotreino-title">Cadastrar Novo Treino</h1>
          <p className="text-secondary mb-0 novotreino-subtitle">
            Preencha os detalhes para registrar seu treino.
          </p>
        </div>

        <div className="card border-0 shadow-sm novotreino-card">
          <div className="card-body p-4">
            <div className="d-flex align-items-center gap-2 mb-4">
              <div className="novotreino-card-icon">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="14"
                  height="14"
                  fill="#0d6efd"
                  viewBox="0 0 16 16"
                >
                  <path d="M8 15A7 7 0 1 1 8 1a7 7 0 0 1 0 14zm0 1A8 8 0 1 0 8 0a8 8 0 0 0 0 16z" />
                  <path d="m8.93 6.588-2.29.287-.082.38.45.083c.294.07.352.176.288.469l-.738 3.468c-.194.897.105 1.319.808 1.319.545 0 1.178-.252 1.465-.598l.088-.416c-.2.176-.492.246-.686.246-.275 0-.375-.193-.304-.533L8.93 6.588zM9 4.5a1 1 0 1 1-2 0 1 1 0 0 1 2 0z" />
                </svg>
              </div>
              <h6 className="novotreino-card-title">Detalhes do Treino</h6>
            </div>

            <form onSubmit={handleSubmit}>
              <div className="row g-3 mb-4">
                <div className="col-md-7">
                  <label className="form-label fw-semibold novotreino-label">
                    Nome do Treino
                  </label>
                  <input
                    type="text"
                    className="form-control novotreino-input"
                    placeholder="ex: Peito e Triceps"
                    value={nome}
                    onChange={(e) => setNome(e.target.value)}
                    required
                  />
                </div>
                <div className="col-md-5">
                  <label className="form-label fw-semibold novotreino-label">
                    Data
                  </label>
                  <input
                    type="date"
                    className="form-control novotreino-input"
                    value={data}
                    onChange={(e) => setData(e.target.value)}
                    required
                  />
                </div>
              </div>

              {error && (
                <div className="alert alert-danger mb-4 novotreino-error">
                  {error}
                </div>
              )}

              <div className="d-flex gap-3">
                <button
                  type="submit"
                  className="btn btn-primary flex-grow-1 py-2 d-flex align-items-center justify-content-center gap-2 novotreino-btn-salvar"
                  disabled={loading}
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="15"
                    height="15"
                    fill="white"
                    viewBox="0 0 16 16"
                  >
                    <path d="M2 1a1 1 0 0 0-1 1v12a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V2a1 1 0 0 0-1-1H9.5a1 1 0 0 0-1 1v7.293l2.646-2.647a.5.5 0 0 1 .708.708l-3.5 3.5a.5.5 0 0 1-.708 0l-3.5-3.5a.5.5 0 1 1 .708-.708L7.5 9.293V2a2 2 0 0 1 2-2H14a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2V2a2 2 0 0 1 2-2h2.5a.5.5 0 0 1 0 1H2z" />
                  </svg>
                  {loading ? "Salvando..." : "Salvar Treino"}
                </button>
                <button
                  type="button"
                  className="btn btn-outline-secondary px-4 py-2 novotreino-btn-cancelar"
                  disabled={loading}
                  onClick={() => navigate("/treinos")}
                >
                  Cancelar
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
