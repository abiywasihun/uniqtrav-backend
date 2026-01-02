import { searchLocationService } from "../services/location.service.js";

export const searchLocations = async (req, res) => {
  try {
    const { q } = req.query;

    if (!q || q.length < 2) {
      return res.json([]);
    }

    const locations = await searchLocationService(q);
    res.json(locations);
  } catch (err) {
    console.error("Location search error:", err.message);
    res.status(500).json({ error: "Location search failed" });
  }
};
