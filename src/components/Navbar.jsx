import { NavLink } from "react-router-dom";
import { useFavorites } from "../context/FavoritesContext";

function Navbar() {
  const { favorites } = useFavorites(); // shared state from the Context

  return (
    <nav className="navbar" aria-label="Main navigation">
      <NavLink to="/" end>Tasks</NavLink>
      <NavLink to="/users">Users</NavLink>
      <NavLink to="/favorites">
        Favourites <span className="badge">{favorites.length}</span>
      </NavLink>
    </nav>
  );
}

export default Navbar;
