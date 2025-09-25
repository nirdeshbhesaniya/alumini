import { useState } from "react";
import AlumniCard from "./AlumniCard";

export default function AlumniSearch({ alumniList }) {
    const [query, setQuery] = useState("");

    const filtered = alumniList.filter(
        (alumni) =>
            alumni.name.toLowerCase().includes(query.toLowerCase()) ||
            alumni.company.toLowerCase().includes(query.toLowerCase())
    );

    return (
        <div>
            <input
                type="text"
                placeholder="Search alumni by name or company"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="w-full p-2 border rounded mb-4"
            />
            {filtered.map((alumni) => (
                <AlumniCard key={alumni.id} alumni={alumni} />
            ))}
        </div>
    );
}