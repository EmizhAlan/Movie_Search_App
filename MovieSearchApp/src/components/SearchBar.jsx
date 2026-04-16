import { useState } from "react";

export default function SearchBar({ onSearch }) {
    const [query, setQuery] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();
        onSearch(query);
    };

    return (
        <form onSubmit={handleSubmit}>
            <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Поиск фильма..."
            />
            <button type="submit">Найти</button>
        </form>
    )
}