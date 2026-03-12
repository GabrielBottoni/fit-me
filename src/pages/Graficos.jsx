import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
import {
  buscarEvolucaoPorExercicio,
  buscarFrequenciaSemanal,
  buscarNomesExercicios,
} from "../services/graficosService";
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

      const frequenciaFormatada = processarFrequencia(frequenciaResult.data);
      setDadosFrequencia(frequenciaFormatada);

      const nomes = [
        ...new Set(
          nomesResult.data
            .filter((ex) => ex.treinos !== null)
            .map((ex) => ex.nome),
        ),
      ];
      setNomesExercicios(nomes);

      if (nomes.length > 0) {
        setExercicioSelecionado(nomes[0]);
      }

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

  if (loading) return <p>Carregando...</p>;

  return (
    <div>
      <button onClick={() => navigate("/dashboard")}>Voltar</button>
      <h2>Gráficos de Evolução</h2>

      {error && <p>{error}</p>}

      <section>
        <h3>Frequência Semanal de Treinos</h3>
        {dadosFrequencia.length === 0 ? (
          <p>Nenhum treino registrado ainda.</p>
        ) : (
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={dadosFrequencia}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="semana" />
              <YAxis allowDecimals={false} />
              <Tooltip />
              <Bar dataKey="total" name="Treinos" />
            </BarChart>
          </ResponsiveContainer>
        )}
      </section>

      <section>
        <h3>Evolução de Carga por Exercício</h3>

        {nomesExercicios.length === 0 ? (
          <p>Nenhum exercício registrado ainda.</p>
        ) : (
          <>
            <select
              value={exercicioSelecionado}
              onChange={(e) => setExercicioSelecionado(e.target.value)}
            >
              {nomesExercicios.map((nome) => (
                <option key={nome} value={nome}>
                  {nome}
                </option>
              ))}
            </select>

            {dadosEvolucao.length === 0 ? (
              <p>Nenhum dado encontrado para este exercício.</p>
            ) : (
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={dadosEvolucao}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="data" />
                  <YAxis />
                  <Tooltip />
                  <Line
                    type="monotone"
                    dataKey="carga"
                    name="Carga (kg)"
                    dot={true}
                  />
                </LineChart>
              </ResponsiveContainer>
            )}
          </>
        )}
      </section>
    </div>
  );
}
