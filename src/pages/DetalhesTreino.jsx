import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  buscarExercicios,
  criarExercicio,
  deletarExercicio,
} from "../services/exerciciosService";
import { criarSerie, deletarSerie } from "../services/seriesService";

export default function DetalhesTreino() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [exercicios, setExercicios] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [nomeExercicio, setNomeExercicio] = useState("");

  useEffect(() => {
    async function carregarExercicios() {
      const { data, error } = await buscarExercicios(id);

      if (error) {
        setError(error.message);
        setLoading(false);
        return;
      }

      setExercicios(data);
      setLoading(false);
    }

    carregarExercicios();
  }, [id]);

  async function handleCriarExercicio(e) {
    e.preventDefault();

    const { data, error } = await criarExercicio(id, nomeExercicio);

    if (error) {
      setError(error.message);
      return;
    }

    setExercicios([...exercicios, { ...data, series: [] }]);
    setNomeExercicio("");
  }

  async function handleDeletarExercicio(exercicioId) {
    const { error } = await deletarExercicio(exercicioId);

    if (error) {
      setError(error.message);
      return;
    }

    setExercicios(exercicios.filter((ex) => ex.id !== exercicioId));
  }

  async function handleCriarSerie(exercicioId, repeticoes, cargaKg) {
    const { data, error } = await criarSerie(exercicioId, repeticoes, cargaKg);

    if (error) {
      setError(error.message);
      return;
    }

    setExercicios(
      exercicios.map((ex) =>
        ex.id === exercicioId ? { ...ex, series: [...ex.series, data] } : ex,
      ),
    );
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

  if (loading) return <p>Carregando...</p>;

  return (
    <div>
      <button onClick={() => navigate("/dashboard")}>Voltar</button>
      <h2>Detalhes do Treino</h2>

      {error && <p>{error}</p>}

      <form onSubmit={handleCriarExercicio}>
        <input
          type="text"
          placeholder="Nome do exercício (ex: Supino Reto)"
          value={nomeExercicio}
          onChange={(e) => setNomeExercicio(e.target.value)}
          required
        />
        <button type="submit">Adicionar Exercício</button>
      </form>

      {exercicios.length === 0 ? (
        <p>Nenhum exercício adicionado ainda.</p>
      ) : (
        <ul>
          {exercicios.map((exercicio) => (
            <li key={exercicio.id}>
              <div>
                <strong>{exercicio.nome}</strong>
                <button onClick={() => handleDeletarExercicio(exercicio.id)}>
                  Deletar exercício
                </button>
              </div>

              <SerieForm
                onSubmit={(repeticoes, carga) =>
                  handleCriarSerie(exercicio.id, repeticoes, carga)
                }
              />

              <ul>
                {exercicio.series.map((serie) => (
                  <li key={serie.id}>
                    <span>{serie.repeticoes} reps</span>
                    <span>{serie.carga_kg} kg</span>
                    <button
                      onClick={() => handleDeletarSerie(exercicio.id, serie.id)}
                    >
                      Deletar
                    </button>
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

function SerieForm({ onSubmit }) {
  const [repeticoes, setRepeticoes] = useState("");
  const [carga, setCarga] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    onSubmit(Number(repeticoes), Number(carga));
    setRepeticoes("");
    setCarga("");
  }

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="number"
        placeholder="Repetições"
        value={repeticoes}
        onChange={(e) => setRepeticoes(e.target.value)}
        required
      />
      <input
        type="number"
        placeholder="Carga (kg)"
        value={carga}
        onChange={(e) => setCarga(e.target.value)}
        required
      />
      <button type="submit">Adicionar Série</button>
    </form>
  );
}
