import supabase from "../config/supabase.js";

export const createTrip = async (req, res) => {
  const { vehicle_id, passengers, distance_km, customer_id } = req.body;

  const { data: vehicle } = await supabase
    .from("vehicles")
    .select("*")
    .eq("id", vehicle_id)
    .single();

  if (!vehicle.isAvailable)
    return res.status(400).json({ message: "Vehicle not available" });

  if (passengers > vehicle.allowed_passengers)
    return res.status(400).json({ message: "Passenger limit exceeded" });

  await supabase.from("vehicles").update({ isAvailable: false }).eq("id", vehicle_id);

  const { data, error } = await supabase.from("trips").insert([
    { customer_id, vehicle_id, passengers, distance_km }
  ]);

  if (error) return res.status(400).json({ error: error.message });

  res.status(201).json(data);
};

export const endTrip = async (req, res) => {
  const { data: trip } = await supabase
    .from("trips")
    .select("*, vehicles(rate_per_km)")
    .eq("id", req.params.tripId)
    .single();

  const tripCost = trip.distance_km * trip.vehicles.rate_per_km;

  await supabase.from("trips").update({
    isCompleted: true,
    tripCost
  }).eq("id", req.params.tripId);

  await supabase.from("vehicles").update({ isAvailable: true }).eq("id", trip.vehicle_id);

  res.json({ tripCost });
};

export const getTrip = async (req, res) => {
  const { data } = await supabase.from("trips").select("*").eq("id", req.params.tripId).single();
  res.json(data);
};

export const updateTrip = async (req, res) => {
  const { data } = await supabase.from("trips").update(req.body).eq("id", req.params.tripId);
  res.json(data);
};

export const deleteTrip = async (req, res) => {
  await supabase.from("trips").delete().eq("id", req.params.tripId);
  res.status(204).send();
};
