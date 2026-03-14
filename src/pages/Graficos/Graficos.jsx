import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth";
import {
  buscarEvolucaoPorExercicio,
  buscarFrequenciaSemanal,
  buscarNomesExercicios,
} from "../../services/graficosService";
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import "./Graficos.css";

export default function Graficos() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [exercicioSelecionado, setExercicioSelecionado] = useState("");
  const [nomesExercicios, setNomesExercicios] = useState([]);
  const [dadosEvolucao, setDadosEvolucao] = useState([]);
  const [dadosFrequencia, setDadosFrequencia] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  function processarFrequencia(treinos) {
    const contagem = {};
    treinos.forEach((treino) => {
      const data = new Date(treino.data);
      const semana = `${data.getFullYear()}-S${Math.ceil(data.getDate() / 7)}`;
      contagem[semana] = (contagem[semana] || 0) + 1;
    });
    return Object.entries(contagem).map(([semana, total]) => ({
      semana,
      total,
    }));
  }

  useEffect(() => {
    async function carregarDadosIniciais() {
      const [frequenciaResult, nomesResult] = await Promise.all([
        buscarFrequenciaSemanal(user.id),
        buscarNomesExercicios(user.id),
      ]);

      if (frequenciaResult.error) {
        setError(frequenciaResult.error.message);
        setLoading(false);
        return;
      }
      if (nomesResult.error) {
        setError(nomesResult.error.message);
        setLoading(false);
        return;
      }

      setDadosFrequencia(processarFrequencia(frequenciaResult.data));

      const nomes = [
        ...new Set(
          nomesResult.data
            .filter((ex) => ex.treinos !== null)
            .map((ex) => ex.nome),
        ),
      ];
      setNomesExercicios(nomes);
      if (nomes.length > 0) setExercicioSelecionado(nomes[0]);
      setLoading(false);
    }

    carregarDadosIniciais();
  }, [user.id]);

  useEffect(() => {
    if (!exercicioSelecionado) return;

    async function carregarEvolucao() {
      const { data, error } = await buscarEvolucaoPorExercicio(
        user.id,
        exercicioSelecionado,
      );
      if (error) {
        setError(error.message);
        return;
      }
      setDadosEvolucao(data);
    }

    carregarEvolucao();
  }, [exercicioSelecionado, user.id]);

  if (loading) {
    return (
      <div className="d-flex align-items-center justify-content-center graficos-loading">
        <div className="spinner-border text-primary" role="status" />
      </div>
    );
  }

  return (
    <div className="graficos-page">
      <div className="container py-4">
        <div className="d-flex align-items-start justify-content-between flex-wrap gap-3 mb-4">
          <div>
            <button
              className="btn p-0 d-flex align-items-center gap-2 mb-2 graficos-voltar-btn"
              onClick={() => navigate("/dashboard")}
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
            <h1 className="graficos-title">Graficos de Evolucao</h1>
            <p className="text-secondary mb-0 graficos-subtitle">
              Acompanhe sua frequencia e evolucao de carga ao longo do tempo.
            </p>
          </div>
        </div>

        {error && (
          <div className="alert alert-danger mb-4 graficos-error">{error}</div>
        )}

        <div className="card border-0 shadow-sm mb-4 graficos-card">
          <div className="card-body p-4">
            <div className="d-flex align-items-center justify-content-between mb-4 flex-wrap gap-2">
              <div className="d-flex align-items-center gap-2">
                <div className="graficos-card-icon graficos-card-icon-frequencia">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="16"
                    height="16"
                    fill="#0d6efd"
                    viewBox="0 0 16 16"
                  >
                    <path d="M11 2a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v12h.5a.5.5 0 0 1 0 1H.5a.5.5 0 0 1 0-1H1v-3a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v3h1V7a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v7h1V2z" />
                  </svg>
                </div>
                <div>
                  <h6 className="graficos-card-title">
                    Frequencia Semanal de Treinos
                  </h6>
                  <p className="mb-0 text-secondary graficos-card-subtitle">
                    Quantidade de treinos por semana
                  </p>
                </div>
              </div>
              {dadosFrequencia.length > 0 && (
                <span className="graficos-semanas-badge">
                  {dadosFrequencia.length}{" "}
                  {dadosFrequencia.length === 1 ? "semana" : "semanas"}
                </span>
              )}
            </div>

            {dadosFrequencia.length === 0 ? (
              <div className="text-center py-4">
                <div className="mx-auto mb-3 d-flex align-items-center justify-content-center graficos-empty-icon graficos-empty-icon-frequencia">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    fill="#0d6efd"
                    viewBox="0 0 16 16"
                  >
                    <path d="M11 2a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v12h.5a.5.5 0 0 1 0 1H.5a.5.5 0 0 1 0-1H1v-3a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v3h1V7a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v7h1V2z" />
                  </svg>
                </div>
                <p className="text-secondary mb-0 graficos-empty-text">
                  Nenhum treino registrado ainda.
                </p>
              </div>
            ) : (
              <ResponsiveContainer width="100%" height={280}>
                <BarChart data={dadosFrequencia} barSize={32}>
                  <CartesianGrid
                    strokeDasharray="3 3"
                    stroke="#f0f0f0"
                    vertical={false}
                  />
                  <XAxis
                    dataKey="semana"
                    tick={{
                      fontSize: 12,
                      fill: "#6c757d",
                      fontFamily: "Inter",
                    }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <YAxis
                    allowDecimals={false}
                    tick={{
                      fontSize: 12,
                      fill: "#6c757d",
                      fontFamily: "Inter",
                    }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <Tooltip
                    contentStyle={{
                      borderRadius: 10,
                      border: "none",
                      boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
                      fontFamily: "Inter",
                      fontSize: 13,
                    }}
                    cursor={{ fill: "#f0f4ff" }}
                  />
                  <Bar
                    dataKey="total"
                    name="Treinos"
                    fill="#bfcffd"
                    radius={[6, 6, 0, 0]}
                  />
                </BarChart>
              </ResponsiveContainer>
            )}
          </div>
        </div>

        <div className="card border-0 shadow-sm graficos-card">
          <div className="card-body p-4">
            <div className="d-flex align-items-center justify-content-between mb-4 flex-wrap gap-3">
              <div className="d-flex align-items-center gap-2">
                <div className="graficos-card-icon graficos-card-icon-evolucao">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="16"
                    height="16"
                    fill="#8b5cf6"
                    viewBox="0 0 16 16"
                  >
                    <path d="M0 0h1v15h15v1H0V0zm14.817 3.113a.5.5 0 0 1 .07.704l-4.5 5.5a.5.5 0 0 1-.74.037L7.06 6.767l-3.656 5.027a.5.5 0 0 1-.808-.588l4-5.5a.5.5 0 0 1 .758-.06l2.609 2.61 4.15-5.073a.5.5 0 0 1 .704-.07z" />
                  </svg>
                </div>
                <div>
                  <h6 className="graficos-card-title">
                    Evolucao de Carga por Exercicio
                  </h6>
                  <p className="mb-0 text-secondary graficos-card-subtitle">
                    Progressao de peso ao longo dos treinos
                  </p>
                </div>
              </div>

              {nomesExercicios.length > 0 && (
                <select
                  className="form-select graficos-select"
                  value={exercicioSelecionado}
                  onChange={(e) => setExercicioSelecionado(e.target.value)}
                >
                  {nomesExercicios.map((nome) => (
                    <option key={nome} value={nome}>
                      {nome}
                    </option>
                  ))}
                </select>
              )}
            </div>

            {nomesExercicios.length === 0 ? (
              <div className="text-center py-4">
                <div className="mx-auto mb-3 d-flex align-items-center justify-content-center graficos-empty-icon graficos-empty-icon-evolucao">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    fill="#8b5cf6"
                    viewBox="0 0 16 16"
                  >
                    <path d="M0 0h1v15h15v1H0V0zm14.817 3.113a.5.5 0 0 1 .07.704l-4.5 5.5a.5.5 0 0 1-.74.037L7.06 6.767l-3.656 5.027a.5.5 0 0 1-.808-.588l4-5.5a.5.5 0 0 1 .758-.06l2.609 2.61 4.15-5.073a.5.5 0 0 1 .704-.07z" />
                  </svg>
                </div>
                <p className="text-secondary mb-2 graficos-empty-text">
                  Nenhum exercicio registrado ainda.
                </p>
                <button
                  className="btn btn-primary btn-sm px-4 graficos-criar-btn"
                  onClick={() => navigate("/treino/novo")}
                >
                  Criar primeiro treino
                </button>
              </div>
            ) : dadosEvolucao.length === 0 ? (
              <div className="text-center py-4">
                <p className="text-secondary mb-0 graficos-sem-dados">
                  Nenhum dado encontrado para este exercicio.
                </p>
              </div>
            ) : (
              <>
                <div className="row g-3 mb-4">
                  {[
                    {
                      label: "Carga inicial",
                      value: `${dadosEvolucao[0]?.carga ?? "--"} kg`,
                      cor: "#6c757d",
                      bg: "#f8f9fb",
                    },
                    {
                      label: "Carga atual",
                      value: `${dadosEvolucao[dadosEvolucao.length - 1]?.carga ?? "--"} kg`,
                      cor: "#8b5cf6",
                      bg: "#f0ebff",
                    },
                    {
                      label: "Maior carga",
                      value: `${Math.max(...dadosEvolucao.map((d) => d.carga))} kg`,
                      cor: "#0d6efd",
                      bg: "#e8f0fe",
                    },
                  ].map((stat, i) => (
                    <div key={i} className="col-4">
                      <div
                        className="p-3 text-center graficos-stat-box"
                        style={{ backgroundColor: stat.bg }}
                      >
                        <p className="graficos-stat-label">{stat.label}</p>
                        <p
                          className="graficos-stat-value"
                          style={{ color: stat.cor }}
                        >
                          {stat.value}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                <ResponsiveContainer width="100%" height={280}>
                  <LineChart data={dadosEvolucao}>
                    <CartesianGrid
                      strokeDasharray="3 3"
                      stroke="#f0f0f0"
                      vertical={false}
                    />
                    <XAxis
                      dataKey="data"
                      tick={{
                        fontSize: 12,
                        fill: "#6c757d",
                        fontFamily: "Inter",
                      }}
                      axisLine={false}
                      tickLine={false}
                    />
                    <YAxis
                      tick={{
                        fontSize: 12,
                        fill: "#6c757d",
                        fontFamily: "Inter",
                      }}
                      axisLine={false}
                      tickLine={false}
                    />
                    <Tooltip
                      contentStyle={{
                        borderRadius: 10,
                        border: "none",
                        boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
                        fontFamily: "Inter",
                        fontSize: 13,
                      }}
                      cursor={{
                        stroke: "#8b5cf6",
                        strokeWidth: 1,
                        strokeDasharray: "4 4",
                      }}
                    />
                    <Line
                      type="monotone"
                      dataKey="carga"
                      name="Carga (kg)"
                      stroke="#8b5cf6"
                      strokeWidth={2.5}
                      dot={{ fill: "#8b5cf6", r: 4, strokeWidth: 0 }}
                      activeDot={{ r: 6, fill: "#8b5cf6", strokeWidth: 0 }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
