import { hotelSearchService } from "../services/hotel.service.js";

export const searchHotels = async (req, res) => {
  try {
    const { cityName, checkIn, checkOut, guests } = req.query;

    if (!cityName || !checkIn || !checkOut) {
      return res.status(400).json({
        error: "Missing required parameters"
      });
    }

    const hotels = await hotelSearchService({
      cityName,
      checkIn,
      checkOut,
      guests: guests || 2
    });

    res.json(hotels);
  } catch (error) {
    console.error("Hotel search error:", error.message);
    res.status(500).json({
      error: "Hotel search failed"
    });
  }
};
