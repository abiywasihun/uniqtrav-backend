import express from "express";
import cors from "cors";
import locationRoutes from "./routes/location.routes.js";
import hotelRoutes from "./routes/hotel.routes.js";
import flightRoutes from "./routes/flight.routes.js";

const app = express();

app.use(cors({
  origin: ["https://uniqtrav.com", "http://localhost:3000"]
}));
app.use(express.json());

// 🔑 THIS LINE CONNECTS ROUTES
app.use("/api/locations", locationRoutes);
// 🔑 THIS LINE CONNECTS ROUTES
app.use("/api/hotels", hotelRoutes);
// 🔑 THIS LINE CONNECTS ROUTES
app.use("/api/flights", flightRoutes);

app.use(express.json());

export default app;
