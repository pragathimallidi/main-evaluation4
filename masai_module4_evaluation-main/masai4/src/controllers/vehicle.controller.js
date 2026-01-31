import supabase from "../config/supabase.js";

export const createVehicle = async (req, res) => {
  const { name, registration_number, allowed_passengers, rate_per_km, owner_id } = req.body;

  const { data, error } = await supabase
    .from("vehicles")
    .insert([{ name, registration_number, allowed_passengers, rate_per_km, owner_id }]);

  if (error) return res.status(400).json({ error: error.message });

  res.status(201).json(data);
};

export const assignDriver = async (req, res) => {
  const { driver_id } = req.body;

  const { data, error } = await supabase
    .from("vehicles")
    .update({ driver_id })
    .eq("id", req.params.vehicleId);

  if (error) return res.status(400).json({ error: error.message });

  res.json(data);
};

export const getVehicle = async (req, res) => {
  const { data, error } = await supabase
    .from("vehicles")
    .select("*")
    .eq("id", req.params.vehicleId)
    .single();

  if (error) return res.status(404).json({ error: error.message });

  res.json(data);
};
