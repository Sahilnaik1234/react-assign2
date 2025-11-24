import React from "react";

export default function UserList({ users, onSelect, favorites, onToggleFavorite }) {
  return (
    <ul>
      {users.map((user) => (
        <li key={user.id}>
          {user.name}
          <button
            className="star-btn"
            onClick={() => onToggleFavorite(user.id)}
            title={favorites.includes(user.id) ? "Remove from favorites" : "Add to favorites"}
          >
            {favorites.includes(user.id) ? "★" : "☆"}
          </button>
          <button onClick={() => onSelect(user.id)}>
            View Posts
          </button>
        </li>
      ))}
    </ul>
  );
}