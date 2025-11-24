import { useEffect, useState } from "react";
 import { fetchPostsByUser } from "../api/api";
import Loading from "../components/Loading";
import ErrorMessage from "../components/ErrorMessage";
import "./UserPostsPage.css";


export default function UserPostsPage({ userId, onBack }) {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadPosts() {
      try {
        setLoading(true);
        const data = await fetchPostsByUser(userId);
        setPosts(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }
    loadPosts();
  }, [userId]);

  if (loading) return <Loading />;
  if (error) return <ErrorMessage message={error} />;

  return (
    <div className="container">
      <button className="back-btn" onClick={onBack}>
        🔙
      </button>

      <h2>User {userId} Posts</h2>

      {posts.map((post) => (
        <div className="post-card" key={post.id}>
          <h4>{post.title}</h4>
          <p>{post.body}</p>
        </div>
      ))}
    </div>
  );
}
