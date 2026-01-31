import express from "express";
import { logger } from "./middleware/logger.middleware.js";
import { notFound } from "./middleware/notFound.middleware.js";

import vehicleRoutes from "./routes/vehicle.routes.js";
import tripRoutes from "./routes/trip.routes.js";
import analyticsRoutes from "./routes/analytics.routes.js";

const app = express();
app.use(express.json());
app.use(logger);

app.use("/vehicles", vehicleRoutes);
app.use("/trips", tripRoutes);
app.use("/analytics", analyticsRoutes);

app.use(notFound);

export default app;
