import axios from "axios";

/**
 * White-label hotel search (Travelpayouts / Booking style)
 */
export const hotelSearchService = async ({
  cityName,
  checkIn,
  checkOut,
  guests
}) => {

  // OPTION A: White-label redirect (simplest & recommended first)
  const whiteLabelUrl = `https://search.hotellook.com/?` +
    `locale=en` +
    `&currency=USD` +
    `&city=${encodeURIComponent(cityName)}` +
    `&checkIn=${checkIn}` +
    `&checkOut=${checkOut}` +
    `&adults=${guests}` +
    `&marker=${process.env.TRAVELPAYOUTS_MARKER}`;

  return {
    type: "redirect",
    url: whiteLabelUrl
  };


  // ---------------------------------------------
  // OPTION B (LATER): Full API integration
  // ---------------------------------------------
  /*
  const response = await axios.get(
    "https://engine.hotellook.com/api/v2/cache.json",
    {
      params: {
        location: cityName,
        checkIn,
        checkOut,
        adults: guests,
        currency: "USD",
        token: process.env.TRAVELPAYOUTS_API_KEY
      }
    }
  );

  return response.data;
  */
};
