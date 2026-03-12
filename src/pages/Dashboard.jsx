import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
import { buscarTreinos, deletarTreino } from "../services/treinosService";
import { signOut } from "../services/authService";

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

    setTreinos(treinos.filter((treino) => treino.id !== id));
  }

  async function handleLogout() {
    await signOut();
    navigate("/");
  }

  if (loading) return <p>Carregando...</p>;

  return (
    <div>
      <header>
        <h1>FIT-ME</h1>
        <span>{user.email}</span>
        <button onClick={handleLogout}>Sair</button>
      </header>

      <main>
        <div>
          <h2>Meus Treinos</h2>
          <button onClick={() => navigate("/treino/novo")}>Novo Treino</button>
          <button onClick={() => navigate("/graficos")}>Ver Gráficos</button>
        </div>

        {error && <p>{error}</p>}

        {treinos.length === 0 ? (
          <p>Nenhum treino registrado ainda.</p>
        ) : (
          <ul>
            {treinos.map((treino) => (
              <li key={treino.id}>
                <span>{treino.nome}</span>
                <span>{treino.data}</span>
                <button onClick={() => navigate(`/treino/${treino.id}`)}>
                  Ver
                </button>
                <button onClick={() => handleDeletar(treino.id)}>
                  Deletar
                </button>
              </li>
            ))}
          </ul>
        )}
      </main>
    </div>
  );
}
