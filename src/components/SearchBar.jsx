import { useState } from 'react';

function SearchBar({ onSearch }) {
    const [query, setQuery] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        onSearch(query);
    };

    return (
        <form onSubmit={handleSubmit} className="d-flex gap-2">
            <input
                className="form-control"
                type="text"
                placeholder="Rechercher une recette..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
            />
            <button type="submit" className="btn btn-primary">Chercher</button>
        </form>
    );
}

export default SearchBar;