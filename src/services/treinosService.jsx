import { supabase } from "../lib/supabaseClient";

export async function buscarTreinos(userId) {
  const { data, error } = await supabase
    .from("treinos")
    .select("*")
    .eq("user_id", userId)
    .order("data", { ascending: false });

  return { data, error };
}

export async function criarTreino(userId, nome, data) {
  const { data: treino, error } = await supabase
    .from("treinos")
    .insert({ user_id: userId, nome, data })
    .select()
    .single();

  return { data: treino, error };
}

export async function deletarTreino(id) {
  const { error } = await supabase.from("treinos").delete().eq("id", id);

  return { error };
}
