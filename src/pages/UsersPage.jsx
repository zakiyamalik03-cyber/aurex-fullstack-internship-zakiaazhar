import { Link } from "react-router-dom";
import useFetch from "../hooks/useFetch";
import { useFavorites } from "../context/FavoritesContext";
import Status from "../components/Status";

// Page 2: fetches a list of users from a public REST API.
function UsersPage() {
  const { data: users, loading, error, retry } = useFetch(
    "https://jsonplaceholder.typicode.com/users"
  );
  const { isFavorite, toggleFavorite } = useFavorites();

  return (
    <section className="card">
      <h2>Users</h2>
      <p className="muted">Data from the JSONPlaceholder public REST API.</p>

      <Status loading={loading} error={error} onRetry={retry} />

      {users && (
        <ul className="user-grid">
          {users.map((user) => (
            <li key={user.id} className="user-card">
              <h3>{user.name}</h3>
              <p>{user.email}</p>
              <p className="muted">{user.company.name} | {user.address.city}</p>
              <div className="card-actions">
                <Link to={`/users/${user.id}`} className="link-btn">
                  View details
                </Link>
                <button
                  type="button"
                  className={isFavorite(user.id) ? "fav-btn active" : "fav-btn"}
                  onClick={() => toggleFavorite(user)}
                  aria-pressed={isFavorite(user.id)}
                >
                  {isFavorite(user.id) ? "Favourite" : "Add to favourites"}
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

export default UsersPage;
