import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth";
import { buscarTreinos, deletarTreino } from "../../services/treinosService";
import { buscarExercicios } from "../../services/exerciciosService";
import "./Treinos.css";

export default function Treinos() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [treinos, setTreinos] = useState([]);
  const [exerciciosPorTreino, setExerciciosPorTreino] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [busca, setBusca] = useState("");

  useEffect(() => {
    async function carregarDados() {
      const { data, error } = await buscarTreinos(user.id);

      if (error) {
        setError(error.message);
        setLoading(false);
        return;
      }

      setTreinos(data);

      const contagemExercicios = {};
      await Promise.all(
        data.map(async (treino) => {
          const { data: exercicios } = await buscarExercicios(treino.id);
          contagemExercicios[treino.id] = exercicios ? exercicios.length : 0;
        }),
      );

      setExerciciosPorTreino(contagemExercicios);
      setLoading(false);
    }

    carregarDados();
  }, [user.id]);

  async function handleDeletar(e, id) {
    e.stopPropagation();
    const { error } = await deletarTreino(id);
    if (error) {
      setError(error.message);
      return;
    }
    setTreinos(treinos.filter((t) => t.id !== id));
  }

  const meses = [
    "Jan",
    "Fev",
    "Mar",
    "Abr",
    "Mai",
    "Jun",
    "Jul",
    "Ago",
    "Set",
    "Out",
    "Nov",
    "Dez",
  ];

  function formatarData(dataStr) {
    const d = new Date(dataStr);
    return `${d.getDate()} de ${meses[d.getMonth()]} de ${d.getFullYear()}`;
  }

  function diaDaSemana(dataStr) {
    const dias = [
      "Domingo",
      "Segunda",
      "Terca",
      "Quarta",
      "Quinta",
      "Sexta",
      "Sabado",
    ];
    return dias[new Date(dataStr).getDay()];
  }

  const treinosFiltrados = treinos.filter((t) =>
    t.nome.toLowerCase().includes(busca.toLowerCase()),
  );

  const CORES_BG = ["#e8f0fe", "#fff0e6", "#f0ebff", "#e6faf4"];
  const CORES_TEXT = ["#0d6efd", "#f97316", "#8b5cf6", "#10b981"];

  if (loading) {
    return (
      <div className="d-flex align-items-center justify-content-center treinos-loading">
        <div className="spinner-border text-primary" role="status" />
      </div>
    );
  }

  return (
    <div className="treinos-page">
      <div className="container py-4">
        <div className="d-flex align-items-start justify-content-between flex-wrap gap-3 mb-4">
          <div>
            <h1 className="treinos-title">Meus Treinos</h1>
            <p className="text-secondary mb-0 treinos-subtitle">
              {treinos.length}{" "}
              {treinos.length === 1
                ? "treino registrado"
                : "treinos registrados"}
            </p>
          </div>
          <button
            className="btn btn-primary d-flex align-items-center gap-2 px-4 py-2 treinos-novo-btn"
            onClick={() => navigate("/treino/novo")}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="16"
              height="16"
              fill="white"
              viewBox="0 0 16 16"
            >
              <path d="M8 4a.5.5 0 0 1 .5.5v3h3a.5.5 0 0 1 0 1h-3v3a.5.5 0 0 1-1 0v-3h-3a.5.5 0 0 1 0-1h3v-3A.5.5 0 0 1 8 4z" />
            </svg>
            Novo Treino
          </button>
        </div>

        <div className="mb-4">
          <div className="input-group treinos-busca-wrap">
            <span className="input-group-text bg-white border-end-0 treinos-busca-icon">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="14"
                height="14"
                fill="#6c757d"
                viewBox="0 0 16 16"
              >
                <path d="M11.742 10.344a6.5 6.5 0 1 0-1.397 1.398h-.001c.03.04.062.078.098.115l3.85 3.85a1 1 0 0 0 1.415-1.414l-3.85-3.85a1.007 1.007 0 0 0-.115-.099zm-5.242 1.656a5.5 5.5 0 1 1 0-11 5.5 5.5 0 0 1 0 11z" />
              </svg>
            </span>
            <input
              type="text"
              className="form-control border-start-0 ps-0 treinos-busca-input"
              placeholder="Buscar treino..."
              value={busca}
              onChange={(e) => setBusca(e.target.value)}
            />
          </div>
        </div>

        {error && (
          <div className="alert alert-danger mb-4 treinos-error">{error}</div>
        )}

        {treinosFiltrados.length === 0 ? (
          <div className="card border-0 shadow-sm text-center py-5 treinos-empty-card">
            <div className="mx-auto mb-3 treinos-empty-icon">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="28"
                height="28"
                fill="#0d6efd"
                viewBox="0 0 16 16"
              >
                <path d="M6 .5a.5.5 0 0 1 .5-.5h3a.5.5 0 0 1 0 1H9v1.07A7.001 7.001 0 0 1 8 16A7 7 0 0 1 7 2.07V1h-.5A.5.5 0 0 1 6 .5z" />
              </svg>
            </div>
            <h6 className="treinos-empty-title">
              {busca
                ? "Nenhum treino encontrado"
                : "Nenhum treino registrado ainda"}
            </h6>
            <p className="text-secondary mb-4 treinos-empty-desc">
              {busca
                ? `Nao encontramos treinos com "${busca}"`
                : "Comece registrando seu primeiro treino"}
            </p>
            {!busca && (
              <button
                className="btn btn-primary px-4 mx-auto treinos-empty-btn"
                onClick={() => navigate("/treino/novo")}
              >
                Criar primeiro treino
              </button>
            )}
          </div>
        ) : (
          <div className="d-flex flex-column gap-3">
            {treinosFiltrados.map((treino, i) => (
              <div
                key={treino.id}
                className="card border-0 shadow-sm treinos-card"
                onClick={() => navigate(`/treino/${treino.id}`)}
              >
                <div className="card-body p-4">
                  <div className="d-flex align-items-center justify-content-between gap-3">
                    <div className="d-flex align-items-center gap-3 flex-grow-1">
                      <div
                        className="treinos-card-icon"
                        style={{ backgroundColor: CORES_BG[i % 4] }}
                      >
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          width="22"
                          height="22"
                          fill={CORES_TEXT[i % 4]}
                          viewBox="0 0 16 16"
                        >
                          <path d="M6 .5a.5.5 0 0 1 .5-.5h3a.5.5 0 0 1 0 1H9v1.07A7.001 7.001 0 0 1 8 16A7 7 0 0 1 7 2.07V1h-.5A.5.5 0 0 1 6 .5z" />
                        </svg>
                      </div>

                      <div className="flex-grow-1">
                        <h6 className="mb-1 treinos-card-nome">
                          {treino.nome}
                        </h6>
                        <div className="d-flex align-items-center gap-3 flex-wrap">
                          <span className="d-flex align-items-center gap-1 treinos-card-meta">
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              width="12"
                              height="12"
                              fill="#6c757d"
                              viewBox="0 0 16 16"
                            >
                              <path d="M3.5 0a.5.5 0 0 1 .5.5V1h8V.5a.5.5 0 0 1 1 0V1h1a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2V3a2 2 0 0 1 2-2h1V.5a.5.5 0 0 1 .5-.5zM1 4v10a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V4H1z" />
                            </svg>
                            {diaDaSemana(treino.data)},{" "}
                            {formatarData(treino.data)}
                          </span>
                          <span className="d-flex align-items-center gap-1 treinos-card-meta">
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              width="12"
                              height="12"
                              fill="#6c757d"
                              viewBox="0 0 16 16"
                            >
                              <path d="M1 2a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v2a1 1 0 0 1-1 1H2a1 1 0 0 1-1-1V2zm5 0a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v2a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V2zm5 0a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v2a1 1 0 0 1-1 1h-2a1 1 0 0 1-1-1V2z" />
                            </svg>
                            {exerciciosPorTreino[treino.id] ?? "..."}{" "}
                            {exerciciosPorTreino[treino.id] === 1
                              ? "exercicio"
                              : "exercicios"}
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="d-flex align-items-center gap-2 flex-shrink-0">
                      <button
                        className="btn btn-sm treinos-btn-detalhes"
                        onClick={(e) => {
                          e.stopPropagation();
                          navigate(`/treino/${treino.id}`);
                        }}
                      >
                        Ver detalhes
                      </button>
                      <button
                        className="btn btn-sm treinos-btn-deletar"
                        onClick={(e) => handleDeletar(e, treino.id)}
                      >
                        Deletar
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
