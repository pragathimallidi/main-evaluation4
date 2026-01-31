import supabase from "../config/supabase.js";

export const getAnalytics = async (req, res) => {
  const tables = ["users", "vehicles", "trips"];

  const counts = await Promise.all(
    tables.map(t => supabase.from(t).select("*", { count: "exact", head: true }))
  );

  res.json({
    total_users: counts[0].count,
    total_vehicles: counts[1].count,
    total_trips: counts[2].count
  });
};
