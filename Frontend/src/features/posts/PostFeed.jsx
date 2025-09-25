import PostCard from "./PostCard";

export default function PostFeed({ posts }) {
    return (
        <div>
            {posts.length === 0 ? <p>No posts yet</p> : posts.map((post) => <PostCard key={post.id} post={post} />)}
        </div>
    );
}