const API_URL = "https://api.freeapi.app/api/v1/public/meals";

export const fetchMeals = async () => {
  try {
    const res = await fetch(API_URL);
    const json = await res.json();

    return json?.data?.data || [];
  } catch (err) {
    console.error(err);
    return [];
  }
};
