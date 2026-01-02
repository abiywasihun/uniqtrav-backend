import axios from "axios";

export const duffelSearch = async (data) => {
  const response = await axios.post(
    "https://api.duffel.com/air/offer_requests",
    data,
    {
      headers: {
        Authorization: `Bearer ${process.env.DUFFEL_API_KEY}`,
        "Duffel-Version": "v1",
        "Content-Type": "application/json"
      }
    }
  );

  return response.data;
};
