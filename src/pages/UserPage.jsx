import { useEffect, useState } from "react";
import { fetchUsers } from "../api/api";
import SearchBar from "../components/SearchBar";
import UserList from "../components/UserList";
import Loading from "../components/Loading";
import ErrorMessage from "../components/ErrorMessage";
import "./UsersPage.css";

export default function UsersPage({ onUserSelect }) {
  const [users, setUsers] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [favorites, setFavorites] = useState([]);

  useEffect(() => {
    async function loadUsers() {
      try {
        setLoading(true);
        const data = await fetchUsers();
        setUsers(data);
        setFiltered(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }
    loadUsers();
  }, []);

  useEffect(() => {
    const text = search.toLowerCase();
    const result = users.filter(
      u =>
        u.name.toLowerCase().includes(text) ||
        u.email.toLowerCase().includes(text)
    );
    setFiltered(result);
  }, [search, users]);

  const toggleFavorite = (userId) => {
    setFavorites((prev) =>
      prev.includes(userId)
        ? prev.filter((id) => id !== userId)
        : [...prev, userId]
    );
  };

  if (loading) return <Loading />;
  if (error) return <ErrorMessage message={error} />;

  return (
    <div>
      <SearchBar value={search} onChange={setSearch} />
      {/* Favorites Section */}
      {favorites.length > 0 && (
        <div style={{ marginBottom: "18px" }}>
          <h3>Favorites</h3>
          <ul>
            {favorites.map((favId) => {
              const user = users.find((u) => u.id === favId);
              if (!user) return null;
              return (
                <li key={favId}>
                  {user.name}
                  <button
                    className="star-btn"
                    onClick={() => toggleFavorite(favId)}
                    title="Remove from favorites"
                  >
                    ★
                  </button>
                  <button onClick={() => onUserSelect(favId)}>
                    View Posts
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      )}
      {/* User List with Favorite Button */}
      <UserList
        users={filtered}
        onSelect={onUserSelect}
        favorites={favorites}
        onToggleFavorite={toggleFavorite}
      />
    </div>
  );
}