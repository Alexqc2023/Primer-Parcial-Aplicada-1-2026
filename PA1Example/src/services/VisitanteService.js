import { supabase } from "../supabase/supabaseClient";
export async function getVisitantes() {
    const { data, error } = await supabase
        .from("visitantes")
        .select("*");
    return { data, error };
}

export async function createVisitante(visitante) {
    const { data, error } = await supabase
        .from("visitantes")
        .insert(visitante);
    return { data, error };
}

export async function updateVisitante(id, visitante) {
    const { data, error } = await supabase
        .from("visitantes")
        .update(visitante)
        .eq("id", id);
    return { data, error };
}

export async function deleteVisitante(id) {
    const { data, error } = await supabase
        .from("visitantes")
        .delete()
        .eq("id", id);
    return { data, error };
}