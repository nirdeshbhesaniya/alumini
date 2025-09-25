import React, { useState } from 'react';

const AlumniSearch = ({ onSearch, results }) => {
    const [searchTerm, setSearchTerm] = useState('');
    const [filters, setFilters] = useState({
        graduationYear: '',
        field: '',
        location: ''
    });

    const handleSearch = (e) => {
        e.preventDefault();
        onSearch({ searchTerm, filters });
    };

    const handleFilterChange = (e) => {
        setFilters({
            ...filters,
            [e.target.name]: e.target.value
        });
    };

    return (
        <div className="alumni-search">
            <form onSubmit={handleSearch}>
                <input
                    type="text"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    placeholder="Search alumni by name..."
                />

                <div className="filters">
                    <select name="graduationYear" onChange={handleFilterChange}>
                        <option value="">All Years</option>
                        <option value="2024">2024</option>
                        <option value="2023">2023</option>
                        {/* Add more years */}
                    </select>

                    <select name="field" onChange={handleFilterChange}>
                        <option value="">All Fields</option>
                        <option value="engineering">Engineering</option>
                        <option value="business">Business</option>
                        {/* Add more fields */}
                    </select>

                    <input
                        type="text"
                        name="location"
                        onChange={handleFilterChange}
                        placeholder="Location"
                    />
                </div>

                <button type="submit">Search</button>
            </form>

            <div className="search-results">
                {results && results.map((alumni) => (
                    <div key={alumni.id} className="alumni-card">
                        <h3>{alumni.name}</h3>
                        <p>{alumni.field} • Class of {alumni.graduationYear}</p>
                        <p>{alumni.location}</p>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default AlumniSearch;