import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth";
import { buscarTreinos, deletarTreino } from "../../services/treinosService";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import "./Dashboard.css";

export default function Dashboard() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [treinos, setTreinos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function carregarTreinos() {
      const { data, error } = await buscarTreinos(user.id);
      if (error) {
        setError(error.message);
        setLoading(false);
        return;
      }
      setTreinos(data);
      setLoading(false);
    }
    carregarTreinos();
  }, [user.id]);

  async function handleDeletar(id) {
    const { error } = await deletarTreino(id);
    if (error) {
      setError(error.message);
      return;
    }
    setTreinos(treinos.filter((t) => t.id !== id));
  }

  const totalTreinos = treinos.length;
  const treinesEsseMes = treinos.filter((t) => {
    const data = new Date(t.data);
    const agora = new Date();
    return (
      data.getMonth() === agora.getMonth() &&
      data.getFullYear() === agora.getFullYear()
    );
  }).length;

  const treinesEssaSemana = treinos.filter((t) => {
    const data = new Date(t.data);
    const agora = new Date();
    const diffDias = (agora - data) / (1000 * 60 * 60 * 24);
    return diffDias <= 7;
  }).length;

  const diasSemana = ["Dom", "Seg", "Ter", "Qua", "Qui", "Sex", "Sab"];
  const dadosGrafico = diasSemana.map((dia, i) => {
    const count = treinos.filter((t) => new Date(t.data).getDay() === i).length;
    return { dia, treinos: count };
  });

  const treinosRecentes = [...treinos]
    .sort((a, b) => new Date(b.data) - new Date(a.data))
    .slice(0, 4);

  if (loading) {
    return (
      <div className="d-flex align-items-center justify-content-center dashboard-loading">
        <div className="spinner-border text-primary" role="status" />
      </div>
    );
  }

  return (
    <div className="dashboard-page">
      <div className="container py-4">
        <TopBar user={user} navigate={navigate} />
        <StatsCards
          totalTreinos={totalTreinos}
          treinesEsseMes={treinesEsseMes}
          treinesEssaSemana={treinesEssaSemana}
          treinosRecentes={treinosRecentes}
        />
        <div className="row g-4 mt-1">
          <div className="col-lg-8">
            <AtividadeSemanal dadosGrafico={dadosGrafico} />
            <TreinosRecentes
              treinos={treinosRecentes}
              navigate={navigate}
              handleDeletar={handleDeletar}
            />
          </div>
          <div className="col-lg-4">
            <ProximoTreino navigate={navigate} />
            <ResumoMes
              treinesEsseMes={treinesEsseMes}
              totalTreinos={totalTreinos}
            />
          </div>
        </div>
        {error && (
          <div className="alert alert-danger mt-3 dashboard-error">{error}</div>
        )}
      </div>
    </div>
  );
}

function TopBar({ user, navigate }) {
  const diasSemana = [
    "Domingo",
    "Segunda",
    "Terca",
    "Quarta",
    "Quinta",
    "Sexta",
    "Sabado",
  ];
  const meses = [
    "Janeiro",
    "Fevereiro",
    "Marco",
    "Abril",
    "Maio",
    "Junho",
    "Julho",
    "Agosto",
    "Setembro",
    "Outubro",
    "Novembro",
    "Dezembro",
  ];
  const agora = new Date();
  const dataFormatada = `${diasSemana[agora.getDay()]}, ${agora.getDate()} de ${meses[agora.getMonth()]}`;
  const nomeUsuario = user.email.split("@")[0];

  return (
    <div className="d-flex align-items-start justify-content-between mb-4 flex-wrap gap-3">
      <div>
        <h1 className="dashboard-title">Ola, {nomeUsuario}!</h1>
        <p className="text-secondary mb-0 dashboard-date">
          {dataFormatada} — Bora treinar hoje?
        </p>
      </div>
      <button
        className="btn btn-primary d-flex align-items-center gap-2 px-4 py-2 dashboard-novo-btn"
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
  );
}

function StatsCards({
  totalTreinos,
  treinesEsseMes,
  treinesEssaSemana,
  treinosRecentes,
}) {
  const ultimoTreino = treinosRecentes[0];
  const diasDesdeUltimo = ultimoTreino
    ? Math.floor(
        (new Date() - new Date(ultimoTreino.data)) / (1000 * 60 * 60 * 24),
      )
    : null;

  const cards = [
    {
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="22"
          height="22"
          fill="#0d6efd"
          viewBox="0 0 16 16"
        >
          <path d="M6 .5a.5.5 0 0 1 .5-.5h3a.5.5 0 0 1 0 1H9v1.07A7.001 7.001 0 0 1 8 16A7 7 0 0 1 7 2.07V1h-.5A.5.5 0 0 1 6 .5z" />
        </svg>
      ),
      iconBg: "#e8f0fe",
      label: "Total de Treinos",
      value: totalTreinos,
      suffix: "",
      badge: totalTreinos > 0 ? "Historico" : "Comece ja",
      badgeColor: "#0d6efd",
      barColor: "#0d6efd",
      barWidth: `${Math.min(totalTreinos * 10, 100)}%`,
    },
    {
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="22"
          height="22"
          fill="#f97316"
          viewBox="0 0 16 16"
        >
          <path d="M8 16c3.314 0 6-2 6-5.5 0-1.5-.5-4-2.5-6 .25 1.5-1.25 2-1.25 2C11 4 9 .5 6 0c.357 2 .5 4-2 6-1.25 1-2 2.729-2 4.5C2 14 4.686 16 8 16z" />
        </svg>
      ),
      iconBg: "#fff0e6",
      label: "Treinos este mes",
      value: treinesEsseMes,
      suffix: "",
      badge:
        treinesEsseMes >= 12 ? "+12 esse mes" : `${treinesEsseMes} esse mes`,
      badgeColor: "#f97316",
      barColor: "#f97316",
      barWidth: `${Math.min(treinesEsseMes * 8, 100)}%`,
    },
    {
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="22"
          height="22"
          fill="#8b5cf6"
          viewBox="0 0 16 16"
        >
          <path d="M8 3.5a.5.5 0 0 0-1 0V9a.5.5 0 0 0 .252.434l3.5 2a.5.5 0 0 0 .496-.868L8 8.71V3.5z" />
          <path d="M8 16A8 8 0 1 0 8 0a8 8 0 0 0 0 16zm7-8A7 7 0 1 1 1 8a7 7 0 0 1 14 0z" />
        </svg>
      ),
      iconBg: "#f0ebff",
      label: "Treinos essa semana",
      value: treinesEssaSemana,
      suffix: "",
      badge: treinesEssaSemana >= 3 ? "Otima semana" : "Vamos la",
      badgeColor: "#8b5cf6",
      barColor: "#8b5cf6",
      barWidth: `${Math.min(treinesEssaSemana * 15, 100)}%`,
    },
    {
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="22"
          height="22"
          fill="#10b981"
          viewBox="0 0 16 16"
        >
          <path d="M13.854 3.646a.5.5 0 0 1 0 .708l-7 7a.5.5 0 0 1-.708 0l-3.5-3.5a.5.5 0 1 1 .708-.708L6.5 10.293l6.646-6.647a.5.5 0 0 1 .708 0z" />
        </svg>
      ),
      iconBg: "#e6faf4",
      label: "Ultimo treino",
      value: diasDesdeUltimo !== null ? diasDesdeUltimo : "--",
      suffix: diasDesdeUltimo !== null ? " dias" : "",
      badge:
        diasDesdeUltimo === 0
          ? "Hoje"
          : diasDesdeUltimo === 1
            ? "Ontem"
            : "Atras",
      badgeColor: "#10b981",
      barColor: "#10b981",
      barWidth:
        diasDesdeUltimo !== null
          ? `${Math.max(100 - diasDesdeUltimo * 10, 10)}%`
          : "0%",
    },
  ];

  return (
    <div className="row g-3">
      {cards.map((card, i) => (
        <div key={i} className="col-6 col-md-3">
          <div className="card border-0 shadow-sm h-100 p-3 dashboard-stat-card">
            <div className="d-flex justify-content-between align-items-start mb-3">
              <div
                className="dashboard-stat-icon"
                style={{ backgroundColor: card.iconBg }}
              >
                {card.icon}
              </div>
              <span
                className="dashboard-stat-badge"
                style={{ color: card.badgeColor }}
              >
                {card.badge}
              </span>
            </div>
            <p className="text-secondary mb-1 dashboard-stat-label">
              {card.label}
            </p>
            <p className="mb-2 dashboard-stat-value">
              {card.value}
              <span className="dashboard-stat-suffix">{card.suffix}</span>
            </p>
            <div className="dashboard-stat-bar-track">
              <div
                className="dashboard-stat-bar-fill"
                style={{ width: card.barWidth, backgroundColor: card.barColor }}
              />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

function AtividadeSemanal({ dadosGrafico }) {
  return (
    <div className="card border-0 shadow-sm p-4 mb-4 dashboard-atividade-card">
      <div className="d-flex align-items-center justify-content-between mb-3">
        <h6 className="dashboard-atividade-title">Atividade Semanal</h6>
        <span className="badge dashboard-atividade-badge">Ultimos 7 dias</span>
      </div>
      <ResponsiveContainer width="100%" height={200}>
        <BarChart data={dadosGrafico} barSize={28}>
          <CartesianGrid
            strokeDasharray="3 3"
            stroke="#f0f0f0"
            vertical={false}
          />
          <XAxis
            dataKey="dia"
            tick={{ fontSize: 12, fill: "#6c757d", fontFamily: "Inter" }}
            axisLine={false}
            tickLine={false}
          />
          <YAxis
            allowDecimals={false}
            tick={{ fontSize: 12, fill: "#6c757d", fontFamily: "Inter" }}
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
          />
          <Bar
            dataKey="treinos"
            name="Treinos"
            fill="#bfcffd"
            radius={[6, 6, 0, 0]}
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

function TreinosRecentes({ treinos, navigate, handleDeletar }) {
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
    return `${d.getDate()} ${meses[d.getMonth()]}`;
  }

  return (
    <div className="card border-0 shadow-sm p-4 dashboard-recentes-card">
      <div className="d-flex align-items-center justify-content-between mb-3">
        <h6 className="dashboard-recentes-title">Treinos Recentes</h6>
        <button
          className="btn btn-link p-0 text-primary dashboard-recentes-link"
          onClick={() => navigate("/graficos")}
        >
          Ver graficos
        </button>
      </div>

      {treinos.length === 0 ? (
        <div className="text-center py-4">
          <p className="text-secondary mb-2 dashboard-recentes-empty">
            Nenhum treino registrado ainda.
          </p>
          <button
            className="btn btn-primary btn-sm px-4 dashboard-recentes-criar-btn"
            onClick={() => navigate("/treino/novo")}
          >
            Criar primeiro treino
          </button>
        </div>
      ) : (
        <div className="d-flex flex-column gap-2">
          {treinos.map((treino, i) => (
            <div
              key={treino.id}
              className="d-flex align-items-center justify-content-between p-3 dashboard-treino-item"
              onClick={() => navigate(`/treino/${treino.id}`)}
            >
              <div className="d-flex align-items-center gap-3">
                <div
                  className="dashboard-treino-icon"
                  style={{
                    backgroundColor: [
                      "#e8f0fe",
                      "#fff0e6",
                      "#f0ebff",
                      "#e6faf4",
                    ][i % 4],
                  }}
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="18"
                    height="18"
                    fill={["#0d6efd", "#f97316", "#8b5cf6", "#10b981"][i % 4]}
                    viewBox="0 0 16 16"
                  >
                    <path d="M6 .5a.5.5 0 0 1 .5-.5h3a.5.5 0 0 1 0 1H9v1.07A7.001 7.001 0 0 1 8 16A7 7 0 0 1 7 2.07V1h-.5A.5.5 0 0 1 6 .5z" />
                  </svg>
                </div>
                <div>
                  <p className="mb-0 fw-semibold dashboard-treino-nome">
                    {treino.nome}
                  </p>
                  <p className="mb-0 text-secondary dashboard-treino-data">
                    {formatarData(treino.data)}
                  </p>
                </div>
              </div>
              <button
                className="btn btn-sm dashboard-deletar-btn"
                onClick={(e) => {
                  e.stopPropagation();
                  handleDeletar(treino.id);
                }}
              >
                Deletar
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function ProximoTreino({ navigate }) {
  const diasSemana = ["Dom", "Seg", "Ter", "Qua", "Qui", "Sex", "Sab"];
  const agora = new Date();
  const amanha = new Date(agora);
  amanha.setDate(agora.getDate() + 1);

  return (
    <div className="card border-0 shadow-sm p-4 mb-4 dashboard-proximo-card">
      <p className="dashboard-proximo-label">Proximo Treino</p>
      <h5 className="dashboard-proximo-title">
        Que tal treinar {diasSemana[amanha.getDay()]}?
      </h5>
      <div className="d-flex align-items-center justify-content-between">
        <span className="dashboard-proximo-data">
          {amanha.getDate()}/{amanha.getMonth() + 1}
        </span>
        <button
          className="btn btn-light btn-sm dashboard-proximo-btn"
          onClick={() => navigate("/treino/novo")}
        >
          Agendar
        </button>
      </div>
    </div>
  );
}

function ResumoMes({ treinesEsseMes, totalTreinos }) {
  const metas = [
    {
      label: "Treinos esse mes",
      atual: treinesEsseMes,
      meta: 16,
      cor: "#0d6efd",
    },
    {
      label: "Meta semanal",
      atual: Math.min(treinesEsseMes, 4),
      meta: 4,
      cor: "#10b981",
    },
    {
      label: "Total historico",
      atual: Math.min(totalTreinos, 50),
      meta: 50,
      cor: "#8b5cf6",
    },
  ];

  return (
    <div className="card border-0 shadow-sm p-4 dashboard-resumo-card">
      <h6 className="dashboard-resumo-title">Metas do Mes</h6>
      <div className="d-flex flex-column gap-3">
        {metas.map((meta, i) => (
          <div key={i}>
            <div className="d-flex justify-content-between mb-1">
              <span className="dashboard-meta-label">{meta.label}</span>
              <span className="dashboard-meta-valor">
                {meta.atual} / {meta.meta}
              </span>
            </div>
            <div className="dashboard-meta-bar-track">
              <div
                className="dashboard-meta-bar-fill"
                style={{
                  width: `${Math.min((meta.atual / meta.meta) * 100, 100)}%`,
                  backgroundColor: meta.cor,
                }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
