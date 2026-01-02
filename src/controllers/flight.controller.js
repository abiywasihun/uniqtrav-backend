import { duffelSearch } from "../services/duffel.service.js";

export const searchFlights = async (req, res) => {
  try {
    const results = await duffelSearch(req.body);
    res.json(results);
  } catch (err) {
    res.status(500).json({ error: "Flight search failed" });
  }
};
