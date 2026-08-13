import { supabase } from "../config/supabase.js";

export async function findAllMedicines() {
  return await supabase
    .from("medicines")
    .select(`
      *,
      medicine_categories (
        id,
        name
      )
    `)
    .order("name");
}

export async function findMedicineById(id) {
  return await supabase
    .from("medicines")
    .select(`
      *,
      medicine_categories (
        id,
        name
      )
    `)
    .eq("id", id)
    .single();
}

export async function createMedicine(medicine) {
  return await supabase
    .from("medicines")
    .insert(medicine)
    .select()
    .single();
}

export async function updateMedicine(id, medicine) {
  return await supabase
    .from("medicines")
    .update({
      ...medicine,
      updated_at: new Date().toISOString(),
    })
    .eq("id", id)
    .select()
    .single();
}

export async function updateMedicineStatus(id, status) {
  return await supabase
    .from("medicines")
    .update({
      status,
      updated_at: new Date().toISOString(),
    })
    .eq("id", id)
    .select()
    .single();
}

export async function searchMedicines(search) {
  return await supabase
    .from("medicines")
    .select(`
      *,
      medicine_categories (
        id,
        name
      )
    `)
    .or(
      `name.ilike.%${search}%,generic_name.ilike.%${search}%,brand_name.ilike.%${search}%`
    )
    .order("name");
}