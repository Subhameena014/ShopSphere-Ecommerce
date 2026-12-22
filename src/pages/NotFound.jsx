
import { Link } from "react-router-dom";

function NotFound() {
  return (
    <div className="not-found-page">

      <span className="not-found-number">404</span>

      <h1>Oops! Page Not Found</h1>

      <p>
        The page you're looking for may have moved
        or doesn't exist.
      </p>

      <Link to="/" className="hero-button">
        Return to Home
      </Link>

    </div>
  );
}

export default NotFound;