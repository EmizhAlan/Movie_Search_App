import { Link } from "react-router-dom";

export default function MovieCard({ movie }) {
    return (
        <Link to={`/movie/${movie.imdbID}`}>
          <div>
            <img src={movie.Poster} alt={movie.Title} />
            <h3>{movie.Title}</h3>
            <p>{movie.Year}</p>
          </div>
        </Link>
    );
}