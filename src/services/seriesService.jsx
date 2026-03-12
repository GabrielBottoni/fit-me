import { supabase } from "../lib/supabaseClient";

export async function criarSerie(exercicioId, repeticoes, cargaKg) {
  const { data, error } = await supabase
    .from("series")
    .insert({ exercicio_id: exercicioId, repeticoes, carga_kg: cargaKg })
    .select()
    .single();

  return { data, error };
}

export async function deletarSerie(id) {
  const { error } = await supabase.from("series").delete().eq("id", id);

  return { error };
}
