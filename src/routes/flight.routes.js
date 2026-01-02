import express from "express";
import { searchFlights } from "../controllers/flight.controller.js";

const router = express.Router();

router.post("/search", searchFlights);

export default router;
