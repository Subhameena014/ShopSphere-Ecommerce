
import { Link, NavLink } from "react-router-dom";
import { useCart } from "../context/CartContext";

function Navbar() {
  const { cartCount, wishlistItems } = useCart();

  return (
    <nav className="navbar">
      <div className="navbar-container">

        <Link to="/" className="logo">
          <span className="logo-icon">S</span>
          <span className="logo-text">ShopSphere</span>
        </Link>

        <div className="nav-links">

          <NavLink to="/" end className="nav-item">
            Home
          </NavLink>

          <NavLink to="/wishlist" className="nav-item">
            Wishlist
            <span className="nav-count">
              {wishlistItems.length}
            </span>
          </NavLink>

          <NavLink to="/cart" className="nav-item">
            Cart
            <span className="nav-count">
              {cartCount}
            </span>
          </NavLink>

        </div>

      </div>
    </nav>
  );
}

export default Navbar;
