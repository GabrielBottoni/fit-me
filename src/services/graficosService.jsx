import { supabase } from "../lib/supabaseClient";

export async function buscarEvolucaoPorExercicio(userId, nomeExercicio) {
  const { data: exercicios, error: errorExercicios } = await supabase
    .from("exercicios")
    .select(
      `
      id,
      nome,
      treinos!inner (
        data,
        user_id
      )
    `,
    )
    .eq("nome", nomeExercicio)
    .eq("treinos.user_id", userId);

  if (errorExercicios) return { data: null, error: errorExercicios };

  if (!exercicios || exercicios.length === 0) return { data: [], error: null };

  const exercicioIds = exercicios.map((ex) => ex.id);

  const { data: series, error: errorSeries } = await supabase
    .from("series")
    .select("carga_kg, repeticoes, exercicio_id")
    .in("exercicio_id", exercicioIds);

  if (errorSeries) return { data: null, error: errorSeries };

  const resultado = series
    .map((serie) => {
      const exercicio = exercicios.find((ex) => ex.id === serie.exercicio_id);
      return {
        data: exercicio.treinos.data,
        carga: Number(serie.carga_kg),
        repeticoes: serie.repeticoes,
      };
    })
    .sort((a, b) => new Date(a.data) - new Date(b.data));

  return { data: resultado, error: null };
}

export async function buscarFrequenciaSemanal(userId) {
  const { data, error } = await supabase
    .from("treinos")
    .select("data")
    .eq("user_id", userId)
    .order("data", { ascending: true });

  return { data, error };
}

export async function buscarNomesExercicios(userId) {
  const { data, error } = await supabase
    .from("exercicios")
    .select(
      `
      nome,
      treinos (
        user_id
      )
    `,
    )
    .eq("treinos.user_id", userId);

  return { data, error };
}
