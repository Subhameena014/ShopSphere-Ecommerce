import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="footer">

      <div className="footer-content">

        <div className="footer-brand">
          <Link to="/" className="footer-logo">
            <span className="logo-icon">S</span>
            ShopSphere
          </Link>

          <p>
            Discover your style. Find your favourites.
            Make every day a little more special.
          </p>
        </div>

        <div className="footer-links">
          <h3>Explore</h3>
          <Link to="/">Home</Link>
          <Link to="/cart">Shopping Cart</Link>
        </div>

        <div className="footer-links">
          <h3>About</h3>
          <p>Modern shopping, made simple.</p>
          <p>Designed with React.</p>
        </div>

      </div>

      <div className="footer-bottom">
        <p>© 2026 ShopSphere. All rights reserved.</p>
        <p>Made with care ✦</p>
      </div>

    </footer>
  );
}

export default Footer;