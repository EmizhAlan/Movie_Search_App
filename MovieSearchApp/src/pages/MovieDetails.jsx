import { useParams } from "react-router-dom";

export default function MovieDetails() {
    const { id } = useParams();

    return <h1>Фильм ID: {id}</h1>;
}