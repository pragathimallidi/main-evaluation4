import express from "express";
import { createVehicle, assignDriver, getVehicle } from "../controllers/vehicle.controller.js";
import { rateLimiter } from "../middleware/rateLimiter.middleware.js";

const router = express.Router();

router.post("/add", rateLimiter, createVehicle);
router.patch("/assign-driver/:vehicleId", assignDriver);
router.get("/:vehicleId", getVehicle);

export default router;
