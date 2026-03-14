import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { buscarTreinos } from "../../services/treinosService";
import {
  buscarExercicios,
  criarExercicio,
  deletarExercicio,
} from "../../services/exerciciosService";
import { criarSerie, deletarSerie } from "../../services/seriesService";
import { useAuth } from "../../hooks/useAuth";
import "./DetalhesTreino.css";

export default function DetalhesTreino() {
  const { id } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();

  const [treino, setTreino] = useState(null);
  const [exercicios, setExercicios] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [novoExercicio, setNovoExercicio] = useState("");
  const [adicionandoExercicio, setAdicionandoExercicio] = useState(false);
  const [exercicioExpandido, setExercicioExpandido] = useState(null);
  const [novaSerie, setNovaSerie] = useState({ repeticoes: "", carga: "" });
  const [adicionandoSerie, setAdicionandoSerie] = useState(false);

  useEffect(() => {
    async function carregarDados() {
      const { data: treinos, error: erroTreino } = await buscarTreinos(user.id);
      if (erroTreino) {
        setError(erroTreino.message);
        setLoading(false);
        return;
      }

      const treinoEncontrado = treinos.find((t) => t.id === id);
      if (!treinoEncontrado) {
        navigate("/treinos");
        return;
      }

      setTreino(treinoEncontrado);

      const { data: exs, error: erroExs } = await buscarExercicios(id);
      if (erroExs) {
        setError(erroExs.message);
        setLoading(false);
        return;
      }

      setExercicios(exs || []);
      setLoading(false);
    }

    carregarDados();
  }, [id, user.id, navigate]);

  async function handleAdicionarExercicio() {
    if (!novoExercicio.trim()) return;
    setAdicionandoExercicio(true);

    const { data, error } = await criarExercicio(id, novoExercicio.trim());
    if (error) {
      setError(error.message);
      setAdicionandoExercicio(false);
      return;
    }

    setExercicios([...exercicios, { ...data, series: [] }]);
    setNovoExercicio("");
    setAdicionandoExercicio(false);
    setExercicioExpandido(data.id);
  }

  async function handleDeletarExercicio(e, exercicioId) {
    e.stopPropagation();
    const { error } = await deletarExercicio(exercicioId);
    if (error) {
      setError(error.message);
      return;
    }
    setExercicios(exercicios.filter((ex) => ex.id !== exercicioId));
  }

  async function handleAdicionarSerie(exercicioId) {
    if (!novaSerie.repeticoes || !novaSerie.carga) return;
    setAdicionandoSerie(true);

    const { data, error } = await criarSerie(
      exercicioId,
      Number(novaSerie.repeticoes),
      Number(novaSerie.carga),
    );
    if (error) {
      setError(error.message);
      setAdicionandoSerie(false);
      return;
    }

    setExercicios(
      exercicios.map((ex) =>
        ex.id === exercicioId
          ? { ...ex, series: [...(ex.series || []), data] }
          : ex,
      ),
    );
    setNovaSerie({ repeticoes: "", carga: "" });
    setAdicionandoSerie(false);
  }

  async function handleDeletarSerie(exercicioId, serieId) {
    const { error } = await deletarSerie(serieId);
    if (error) {
      setError(error.message);
      return;
    }

    setExercicios(
      exercicios.map((ex) =>
        ex.id === exercicioId
          ? { ...ex, series: ex.series.filter((s) => s.id !== serieId) }
          : ex,
      ),
    );
  }

  const totalSeries = exercicios.reduce(
    (acc, ex) => acc + (ex.series?.length || 0),
    0,
  );
  const totalVolume = exercicios.reduce((acc, ex) => {
    return (
      acc + (ex.series || []).reduce((a, s) => a + s.repeticoes * s.carga_kg, 0)
    );
  }, 0);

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
    const dias = [
      "Domingo",
      "Segunda",
      "Terca",
      "Quarta",
      "Quinta",
      "Sexta",
      "Sabado",
    ];
    return `${dias[d.getDay()]}, ${d.getDate()} de ${meses[d.getMonth()]} de ${d.getFullYear()}`;
  }

  const CORES_BG = ["#e8f0fe", "#fff0e6", "#f0ebff", "#e6faf4"];
  const CORES_TEXT = ["#0d6efd", "#f97316", "#8b5cf6", "#10b981"];

  if (loading) {
    return (
      <div className="d-flex align-items-center justify-content-center detalhes-loading">
        <div className="spinner-border text-primary" role="status" />
      </div>
    );
  }

  return (
    <div className="detalhes-page">
      <div className="border-bottom detalhes-topbar">
        <div className="container py-3 d-flex align-items-center gap-3">
          <button
            className="btn p-0 d-flex align-items-center justify-content-center detalhes-topbar-voltar"
            onClick={() => navigate("/treinos")}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="16"
              height="16"
              fill="#1a1a2e"
              viewBox="0 0 16 16"
            >
              <path
                fillRule="evenodd"
                d="M15 8a.5.5 0 0 0-.5-.5H2.707l3.147-3.146a.5.5 0 1 0-.708-.708l-4 4a.5.5 0 0 0 0 .708l4 4a.5.5 0 0 0 .708-.708L2.707 8.5H14.5A.5.5 0 0 0 15 8z"
              />
            </svg>
          </button>
          <div>
            <h6 className="mb-0 detalhes-topbar-title">{treino?.nome}</h6>
            <p className="mb-0 text-secondary detalhes-topbar-data">
              {treino && formatarData(treino.data)}
            </p>
          </div>
        </div>
      </div>

      <div className="detalhes-hero">
        <div className="container">
          <div className="d-flex align-items-center gap-2 mb-3">
            <span className="detalhes-hero-badge-treino">Treino</span>
            <span className="detalhes-hero-badge-count">
              {exercicios.length}{" "}
              {exercicios.length === 1 ? "exercicio" : "exercicios"}
            </span>
          </div>
          <h1 className="detalhes-hero-title">{treino?.nome}</h1>
          <p className="detalhes-hero-data">
            {treino && formatarData(treino.data)}
          </p>
        </div>
      </div>

      <div className="container" style={{ marginTop: -1 }}>
        <div className="row g-3 mb-4" style={{ marginTop: 0 }}>
          {[
            {
              label: "Exercicios",
              value: exercicios.length,
              suffix: "",
              icon: (
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="14"
                  height="14"
                  fill="#0d6efd"
                  viewBox="0 0 16 16"
                >
                  <path d="M1 2a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v2a1 1 0 0 1-1 1H2a1 1 0 0 1-1-1V2zm5 0a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v2a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V2zm5 0a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v2a1 1 0 0 1-1 1h-2a1 1 0 0 1-1-1V2z" />
                </svg>
              ),
            },
            {
              label: "Series totais",
              value: totalSeries,
              suffix: "",
              icon: (
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="14"
                  height="14"
                  fill="#8b5cf6"
                  viewBox="0 0 16 16"
                >
                  <path d="M11 2a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v12h.5a.5.5 0 0 1 0 1H.5a.5.5 0 0 1 0-1H1v-3a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v3h1V7a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v7h1V2z" />
                </svg>
              ),
            },
            {
              label: "Volume total",
              value: totalVolume.toLocaleString("pt-BR", {
                maximumFractionDigits: 0,
              }),
              suffix: " kg",
              icon: (
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="14"
                  height="14"
                  fill="#f97316"
                  viewBox="0 0 16 16"
                >
                  <path d="M8 16c3.314 0 6-2 6-5.5 0-1.5-.5-4-2.5-6 .25 1.5-1.25 2-1.25 2C11 4 9 .5 6 0c.357 2 .5 4-2 6-1.25 1-2 2.729-2 4.5C2 14 4.686 16 8 16z" />
                </svg>
              ),
            },
          ].map((stat, i) => (
            <div key={i} className="col-4">
              <div className="card border-0 shadow-sm p-3 detalhes-stat-card">
                <div className="d-flex align-items-center gap-2 mb-2">
                  {stat.icon}
                  <span className="detalhes-stat-label">{stat.label}</span>
                </div>
                <p className="mb-0 detalhes-stat-value">
                  {stat.value}
                  <span className="detalhes-stat-suffix">{stat.suffix}</span>
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="d-flex align-items-center justify-content-between mb-3">
          <h6 className="detalhes-lista-title">Lista de Exercicios</h6>
        </div>

        {error && (
          <div className="alert alert-danger mb-3 detalhes-error">{error}</div>
        )}

        <div className="d-flex flex-column gap-3 mb-3">
          {exercicios.map((exercicio, i) => (
            <div
              key={exercicio.id}
              className="card border-0 shadow-sm detalhes-exercicio-card"
            >
              <div
                className="d-flex align-items-center justify-content-between p-4 detalhes-exercicio-header"
                onClick={() =>
                  setExercicioExpandido(
                    exercicioExpandido === exercicio.id ? null : exercicio.id,
                  )
                }
              >
                <div className="d-flex align-items-center gap-3">
                  <div
                    className="detalhes-exercicio-icon"
                    style={{ backgroundColor: CORES_BG[i % 4] }}
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="20"
                      height="20"
                      fill={CORES_TEXT[i % 4]}
                      viewBox="0 0 16 16"
                    >
                      <path d="M6 .5a.5.5 0 0 1 .5-.5h3a.5.5 0 0 1 0 1H9v1.07A7.001 7.001 0 0 1 8 16A7 7 0 0 1 7 2.07V1h-.5A.5.5 0 0 1 6 .5z" />
                    </svg>
                  </div>
                  <div>
                    <h6 className="mb-1 detalhes-exercicio-nome">
                      {exercicio.nome}
                    </h6>
                    <span className="detalhes-exercicio-series-count">
                      {exercicio.series?.length || 0}{" "}
                      {exercicio.series?.length === 1 ? "serie" : "series"}{" "}
                      registradas
                    </span>
                  </div>
                </div>

                <div className="d-flex align-items-center gap-2">
                  <span
                    className="detalhes-exercicio-sets-badge"
                    style={{
                      backgroundColor: CORES_BG[i % 4],
                      color: CORES_TEXT[i % 4],
                    }}
                  >
                    {exercicio.series?.length || 0} Sets
                  </span>
                  <button
                    className="btn p-0 d-flex align-items-center justify-content-center detalhes-exercicio-deletar"
                    onClick={(e) => handleDeletarExercicio(e, exercicio.id)}
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="13"
                      height="13"
                      fill="#dc3545"
                      viewBox="0 0 16 16"
                    >
                      <path d="M5.5 5.5A.5.5 0 0 1 6 6v6a.5.5 0 0 1-1 0V6a.5.5 0 0 1 .5-.5zm2.5 0a.5.5 0 0 1 .5.5v6a.5.5 0 0 1-1 0V6a.5.5 0 0 1 .5-.5zm3 .5a.5.5 0 0 0-1 0v6a.5.5 0 0 0 1 0V6z" />
                      <path
                        fillRule="evenodd"
                        d="M14.5 3a1 1 0 0 1-1 1H13v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V4h-.5a1 1 0 0 1-1-1V2a1 1 0 0 1 1-1H6a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1h3.5a1 1 0 0 1 1 1v1zM4.118 4 4 4.059V13a1 1 0 0 0 1 1h6a1 1 0 0 0 1-1V4.059L11.882 4H4.118zM2.5 3V2h11v1h-11z"
                      />
                    </svg>
                  </button>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="16"
                    height="16"
                    fill="#6c757d"
                    viewBox="0 0 16 16"
                    className={`detalhes-exercicio-chevron ${exercicioExpandido === exercicio.id ? "detalhes-exercicio-chevron-open" : "detalhes-exercicio-chevron-closed"}`}
                  >
                    <path
                      fillRule="evenodd"
                      d="M1.646 4.646a.5.5 0 0 1 .708 0L8 10.293l5.646-5.647a.5.5 0 0 1 .708.708l-6 6a.5.5 0 0 1-.708 0l-6-6a.5.5 0 0 1 0-.708z"
                    />
                  </svg>
                </div>
              </div>

              {exercicioExpandido === exercicio.id && (
                <div className="detalhes-accordion-body">
                  {exercicio.series?.length > 0 ? (
                    <div className="mb-3">
                      <div className="d-flex gap-2 mb-2 detalhes-series-header">
                        <span className="detalhes-series-col-num">#</span>
                        <span className="detalhes-series-col-flex">
                          Repeticoes
                        </span>
                        <span className="detalhes-series-col-flex">
                          Carga (kg)
                        </span>
                        <span className="detalhes-series-col-flex">Volume</span>
                        <span className="detalhes-series-col-action" />
                      </div>
                      {exercicio.series.map((serie, j) => (
                        <div
                          key={serie.id}
                          className="d-flex align-items-center gap-2 py-2"
                          style={{
                            borderBottom:
                              j < exercicio.series.length - 1
                                ? "1px solid #f0f0f0"
                                : "none",
                          }}
                        >
                          <span
                            className="detalhes-serie-num"
                            style={{ color: CORES_TEXT[i % 4] }}
                          >
                            {j + 1}
                          </span>
                          <span className="detalhes-serie-valor">
                            {serie.repeticoes} reps
                          </span>
                          <span className="detalhes-serie-valor">
                            {serie.carga_kg} kg
                          </span>
                          <span className="detalhes-serie-volume">
                            {(serie.repeticoes * serie.carga_kg).toLocaleString(
                              "pt-BR",
                            )}{" "}
                            kg
                          </span>
                          <button
                            className="btn p-0 d-flex align-items-center justify-content-center detalhes-serie-deletar"
                            onClick={() =>
                              handleDeletarSerie(exercicio.id, serie.id)
                            }
                          >
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              width="11"
                              height="11"
                              fill="#dc3545"
                              viewBox="0 0 16 16"
                            >
                              <path d="M4.646 4.646a.5.5 0 0 1 .708 0L8 7.293l2.646-2.647a.5.5 0 0 1 .708.708L8.707 8l2.647 2.646a.5.5 0 0 1-.708.708L8 8.707l-2.646 2.647a.5.5 0 0 1-.708-.708L7.293 8 4.646 5.354a.5.5 0 0 1 0-.708z" />
                            </svg>
                          </button>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-secondary mb-3 detalhes-serie-vazia">
                      Nenhuma serie registrada ainda.
                    </p>
                  )}

                  <div className="d-flex gap-2 align-items-center flex-wrap detalhes-nova-serie-form">
                    <input
                      type="number"
                      className="form-control form-control-sm detalhes-nova-serie-input-reps"
                      placeholder="Reps"
                      value={novaSerie.repeticoes}
                      onChange={(e) =>
                        setNovaSerie({
                          ...novaSerie,
                          repeticoes: e.target.value,
                        })
                      }
                      min={1}
                    />
                    <input
                      type="number"
                      className="form-control form-control-sm detalhes-nova-serie-input-carga"
                      placeholder="Carga (kg)"
                      value={novaSerie.carga}
                      onChange={(e) =>
                        setNovaSerie({ ...novaSerie, carga: e.target.value })
                      }
                      min={0}
                      step={0.5}
                    />
                    <button
                      className="btn btn-primary btn-sm detalhes-nova-serie-btn"
                      onClick={() => handleAdicionarSerie(exercicio.id)}
                      disabled={
                        adicionandoSerie ||
                        !novaSerie.repeticoes ||
                        !novaSerie.carga
                      }
                    >
                      {adicionandoSerie ? "..." : "+ Serie"}
                    </button>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="card border-0 mb-4 detalhes-novo-exercicio-card">
          <div className="card-body p-3">
            <div className="d-flex gap-2 align-items-center">
              <input
                type="text"
                className="form-control detalhes-novo-exercicio-input"
                placeholder="Nome do exercicio (ex: Supino, Agachamento...)"
                value={novoExercicio}
                onChange={(e) => setNovoExercicio(e.target.value)}
                onKeyDown={(e) =>
                  e.key === "Enter" && handleAdicionarExercicio()
                }
              />
              <button
                className="btn btn-primary d-flex align-items-center gap-2 px-3 detalhes-novo-exercicio-btn"
                onClick={handleAdicionarExercicio}
                disabled={adicionandoExercicio || !novoExercicio.trim()}
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="14"
                  height="14"
                  fill="white"
                  viewBox="0 0 16 16"
                >
                  <path d="M8 4a.5.5 0 0 1 .5.5v3h3a.5.5 0 0 1 0 1h-3v3a.5.5 0 0 1-1 0v-3h-3a.5.5 0 0 1 0-1h3v-3A.5.5 0 0 1 8 4z" />
                </svg>
                {adicionandoExercicio ? "Adicionando..." : "Exercicio"}
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="border-top detalhes-footer">
        <div className="container py-3 d-flex align-items-center justify-content-between">
          <div className="d-flex gap-4">
            <div>
              <p className="detalhes-footer-label">Volume Total</p>
              <p className="detalhes-footer-valor">
                {totalVolume.toLocaleString("pt-BR", {
                  maximumFractionDigits: 0,
                })}
                <span className="detalhes-footer-suffix"> kg</span>
              </p>
            </div>
            <div>
              <p className="detalhes-footer-label">Series</p>
              <p className="detalhes-footer-valor">{totalSeries}</p>
            </div>
          </div>
          <button
            className="btn btn-primary px-4 py-2 detalhes-footer-btn"
            onClick={() => navigate("/treinos")}
          >
            Concluir Treino
          </button>
        </div>
      </div>
    </div>
  );
}
