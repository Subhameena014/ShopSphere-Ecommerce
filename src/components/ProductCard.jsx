
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

function ProductCard({ product }) {

  const {
    addToCart,
    toggleWishlist,
    isWishlisted
  } = useCart();

  const wishlisted = isWishlisted(product.id);

  return (
    <div className="product-card">

      <div className="product-image-container">

        <Link to={`/product/${product.id}`}>
          <img
            src={product.image}
            alt={product.title}
            className="product-image"
            loading="lazy"
          />
        </Link>

        <button
          className={`wishlist-button ${wishlisted ? "active" : ""}`}
          onClick={() => toggleWishlist(product)}
          aria-label={
            wishlisted
              ? "Remove from wishlist"
              : "Add to wishlist"
          }
          title={
            wishlisted
              ? "Remove from wishlist"
              : "Add to wishlist"
          }
        >
          {wishlisted ? "♥" : "♡"}
        </button>

      </div>

      <div className="product-info">

        <p className="product-category">
          {product.category}
        </p>

        <h3 className="product-title">
          {product.title}
        </h3>

        <div className="product-rating">
          <span>★</span>
          <strong>{product.rating?.rate ?? "N/A"}</strong>
          <span className="rating-count">
            ({product.rating?.count ?? 0} reviews)
          </span>
        </div>

        <div className="product-bottom">
<span className="product-price">
  ₹{Number(product.price).toFixed(2)}
</span>

          <Link
            to={`/product/${product.id}`}
            className="view-button"
          >
            Details
          </Link>

        </div>

        <button
          className="add-cart-button"
          onClick={() => addToCart(product)}
        >
          + Add to Cart
        </button>

      </div>
    </div>
  );
}

export default ProductCard;
