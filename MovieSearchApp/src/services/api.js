const API_KEY = "e01e5196";
const BASE_URL = "https://www.omdbapi.com/";

export const searchMovies = async (query) => {
    const res = await fetch(`${BASE_URL}?apikey=${API_KEY}&S=${query}`);
    return res.json();
};