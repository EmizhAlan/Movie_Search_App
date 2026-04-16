import { useState } from "react";
import SearchBar from "../components/SearchBar";
import MovieList from "../components/MovieList";
import { searchMovies } from "../services/api";

export default function Home() {

    const [movies, setMovies] = useState([]);      // ← было пропущено
    const [loading, setLoading] = useState(false); // ← было пропущено
    const [error, setError] = useState(null);

    const handleSearch = async (query) => {
        try {
            setLoading(true);
            setError(null);
    
            const data = await searchMovies(query);
    
            if (data.Response === "False") {
                setError("Ничего не найдено");
                setMovies([]);
            } else {
                setMovies(data.Search);
            }
        } catch (e) {
            setError("Ошибка запроса");
        } finally {
            setLoading(false);
        }
    };

    return (
        <>
          <SearchBar onSearch={handleSearch} />

          {loading && <div>Загрузка...</div>}

          {error && <div style={{ color: 'red' }}>{error}</div>}

          <MovieList movies={movies} />
        </>
    );
};