export default function PostCard({ post }) {
    return (
        <div className="border p-4 rounded mb-2 shadow-sm">
            <h3 className="font-bold">{post.author}</h3>
            <p className="text-gray-700">{post.content}</p>
            <p className="text-xs text-gray-400">{new Date(post.date).toLocaleString()}</p>
        </div>
    );
}