import React, { useState } from "react";

export default function CreatePost({ onPost }) {
    const [content, setContent] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!content) return;
        onPost({ id: Date.now(), content, author: "You", date: new Date() });
        setContent("");
    };

    return (
        <form onSubmit={handleSubmit} className="mb-4">
            <textarea
                value={content}
                onChange={(e) => setContent(e.target.value)}
                placeholder="Share your update..."
                className="w-full p-2 border rounded mb-2"
            />
            <button type="submit" className="bg-indigo-600 text-white px-4 py-2 rounded hover:bg-indigo-700">
                Post
            </button>
        </form>
    );
}