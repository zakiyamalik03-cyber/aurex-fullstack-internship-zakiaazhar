import { Link } from "react-router-dom";

function NotFoundPage() {
  return (
    <section className="card">
      <h2>Page not found</h2>
      <p>The page you are looking for does not exist.</p>
      <Link to="/">Go back to the Tasks page</Link>
    </section>
  );
}

export default NotFoundPage;
