import { Link } from "react-router-dom";
import { useFavorites } from "../context/FavoritesContext";

// Page 4: shows the favourite users saved in the Context.
function FavoritesPage() {
  const { favorites, toggleFavorite } = useFavorites();

  return (
    <section className="card">
      <h2>Favourite Users</h2>

      {favorites.length === 0 ? (
        <p className="muted">
          No favourites yet. Go to the <Link to="/users">Users page</Link> and add some.
        </p>
      ) : (
        <ul className="user-grid">
          {favorites.map((user) => (
            <li key={user.id} className="user-card">
              <h3>{user.name}</h3>
              <p>{user.email}</p>
              <div className="card-actions">
                <Link to={`/users/${user.id}`} className="link-btn">View details</Link>
                <button type="button" className="delete-btn" onClick={() => toggleFavorite(user)}>
                  Remove
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

export default FavoritesPage;
