import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
import { criarTreino } from "../services/treinosService";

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
    <div>
      <button onClick={() => navigate("/dashboard")}>Voltar</button>
      <h2>Novo Treino</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Nome do treino (ex: Peito e Tríceps)"
          value={nome}
          onChange={(e) => setNome(e.target.value)}
          required
        />
        <input
          type="date"
          value={data}
          onChange={(e) => setData(e.target.value)}
          required
        />

        {error && <p>{error}</p>}

        <button type="submit" disabled={loading}>
          {loading ? "Salvando..." : "Criar Treino"}
        </button>
      </form>
    </div>
  );
}
