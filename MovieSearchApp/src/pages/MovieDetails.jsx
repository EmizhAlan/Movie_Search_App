// MovieDetails.jsx
import { useParams } from "react-router-dom";
import { useState, useEffect } from "react";
import { getMovieDetails } from "../services/api"; // путь к вашему api.js

export default function MovieDetails() {
    const { id } = useParams();
    const [movie, setMovie] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchMovieDetails = async () => {
            try {
                setLoading(true);
                setError(null);
                
                console.log("Загружаю фильм с ID:", id);
                const data = await getMovieDetails(id);
                console.log("Полученные данные:", data);
                
                if (data.Response === "False") {
                    console.error("Ошибка от API:", data.Error);
                    setError(data.Error);
                } else {
                    console.log("Фильм загружен:", data.Title);
                    setMovie(data);
                }
            } catch (err) {
                console.error("Ошибка в catch:", err);
                setError(err.message || "Ошибка загрузки фильма");
            } finally {
                setLoading(false);
            }
        };

        if (id) {
            fetchMovieDetails();
        }
    }, [id]);

    if (loading) return <div>Загрузка...</div>;
    if (error) return <div>Ошибка: {error}</div>;
    if (!movie) return <div>Фильм не найден</div>;

    return (
        <div>
            <h1>{movie.Title}</h1>
            {movie.Poster && movie.Poster !== "N/A" && (
                <img src={movie.Poster} alt={movie.Title} />
            )}
            <p><strong>Год:</strong> {movie.Year}</p>
            <p><strong>Рейтинг:</strong> {movie.imdbRating || "Нет данных"}</p>
            <p><strong>Режиссер:</strong> {movie.Director || "Нет данных"}</p>
            <p><strong>Актеры:</strong> {movie.Actors || "Нет данных"}</p>
            <p><strong>Сюжет:</strong> {movie.Plot || "Нет данных"}</p>
            <p><strong>Жанр:</strong> {movie.Genre || "Нет данных"}</p>
            <p><strong>Длительность:</strong> {movie.Runtime || "Нет данных"}</p>
            <p><strong>ID:</strong> {id}</p>
        </div>
    );
}