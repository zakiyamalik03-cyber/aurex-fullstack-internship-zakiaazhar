import { Link, useParams } from "react-router-dom";
import useFetch from "../hooks/useFetch";
import { useFavorites } from "../context/FavoritesContext";
import Status from "../components/Status";

// Page 3: shows one user. The id comes from the URL (route parameter).
function UserDetailPage() {
  const { id } = useParams();
  const { data: user, loading, error, retry } = useFetch(
    `https://jsonplaceholder.typicode.com/users/${id}`
  );
  const { isFavorite, toggleFavorite } = useFavorites();

  return (
    <section className="card">
      <Link to="/users" className="back-link">&larr; Back to users</Link>

      <Status loading={loading} error={error} onRetry={retry} />

      {user && user.id && (
        <>
          <h2>{user.name}</h2>
          <dl className="details">
            <dt>Username</dt>
            <dd>{user.username}</dd>
            <dt>Email</dt>
            <dd>{user.email}</dd>
            <dt>Phone</dt>
            <dd>{user.phone}</dd>
            <dt>Website</dt>
            <dd>{user.website}</dd>
            <dt>Company</dt>
            <dd>{user.company.name}</dd>
            <dt>Address</dt>
            <dd>{user.address.street}, {user.address.city}</dd>
          </dl>
          <button
            type="button"
            className={isFavorite(user.id) ? "fav-btn active" : "fav-btn"}
            onClick={() => toggleFavorite(user)}
            aria-pressed={isFavorite(user.id)}
          >
            {isFavorite(user.id) ? "Remove from favourites" : "Add to favourites"}
          </button>
        </>
      )}

      {user && !user.id && !loading && !error && (
        <p className="status">This user was not found.</p>
      )}
    </section>
  );
}

export default UserDetailPage;
