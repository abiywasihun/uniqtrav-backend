import axios from "axios";

/**
 * Search cities for hotel & flight
 */
export const searchLocationService = async (query) => {
  const response = await axios.get(
    "https://autocomplete.travelpayouts.com/places2",
    {
      params: {
        term: query,
        locale: "en",
        types: "city",
      }
    }
  );

  // Normalize data for frontend
  return response.data.map((item) => ({
    id: item.id,
    name: item.name,
    country: item.country_name,
    code: item.code,       // VERY IMPORTANT
    type: item.type
  }));
};
