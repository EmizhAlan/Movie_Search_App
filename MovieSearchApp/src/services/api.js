const API_KEY = "e01e5196";
const BASE_URL = "https://www.omdbapi.com/";

export const searchMovies = async (query) => {
    const res = await fetch(`${BASE_URL}?apikey=${API_KEY}&s=${query}`);
    return res.json(); // Добавьте return, если его нет
};

export const getMovieDetails = async (id) => {
    const res = await fetch(`${BASE_URL}?apikey=${API_KEY}&i=${id}`);
    return res.json(); // ВАЖНО: добавьте return!
};