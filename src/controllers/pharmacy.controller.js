import { supabase } from "../config/supabase.js";

export async function getCategories(req, res) {
  try {
    const { data, error } = await supabase
      .from("medicine_categories")
      .select("*")
      .order("name");

    if (error) {
      console.error("Supabase error:", error);

      return res.status(500).json({
        success: false,
        message: "Failed to fetch medicine categories",
        error: error.message,
      });
    }

    res.status(200).json({
      success: true,
      data,
    });
  } catch (error) {
    console.error("Server error:", error);

    res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
}