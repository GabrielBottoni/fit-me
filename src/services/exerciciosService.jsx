import { supabase } from "../lib/supabaseClient";

export async function buscarExercicios(treinoId) {
  const { data, error } = await supabase
    .from("exercicios")
    .select("*, series(*)")
    .eq("treino_id", treinoId)
    .order("created_at", { ascending: true });

  return { data, error };
}

export async function criarExercicio(treinoId, nome) {
  const { data, error } = await supabase
    .from("exercicios")
    .insert({ treino_id: treinoId, nome })
    .select()
    .single();

  return { data, error };
}

export async function deletarExercicio(id) {
  const { error } = await supabase.from("exercicios").delete().eq("id", id);

  return { error };
}
