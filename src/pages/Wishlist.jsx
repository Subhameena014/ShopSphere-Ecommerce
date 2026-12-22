
import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";

function Wishlist() {
  const {
    wishlistItems,
    toggleWishlist,
    addToCart,
    clearCart
  } = useCart();

  const navigate = useNavigate();

  const handleCheckout = () => {
    if (wishlistItems.length === 0) return;

    clearCart();

    wishlistItems.forEach((product) => {
      addToCart(product);
    });

    navigate("/checkout");
  };

  return (
    <section className="wishlist-page">

      <div className="wishlist-heading">
        <span className="section-label">
          YOUR PERSONAL COLLECTION
        </span>

        <h1>My Wishlist ♡</h1>

        <p>
          All the things you love, saved in one place.
        </p>
      </div>

      {wishlistItems.length === 0 ? (

        <div className="wishlist-empty">
          <div className="wishlist-empty-icon">♡</div>

          <h2>Your Wishlist is Empty!</h2>

          <p>
            Explore our collection and save your favourite products.
          </p>

          <Link to="/" className="hero-button">
            Explore Products
          </Link>
        </div>

      ) : (

        <>
          <div className="wishlist-count">
            {wishlistItems.length} Favourite Products
          </div>

          <div className="wishlist-products">

            {wishlistItems.map((product) => (

              <div className="wishlist-product" key={product.id}>

                <Link to={`/product/${product.id}`}>
                  <img
                    src={product.image}
                    alt={product.title}
                  />
                </Link>

                <div className="wishlist-product-info">

                  <p className="product-category">
                    {product.category}
                  </p>

                  <h3>{product.title}</h3>

                  <p className="product-price">
                    ₹{Number(product.price).toFixed(2)}
                  </p>

                  <div className="wishlist-actions">

                    <button
                      className="add-cart-button"
                      onClick={() => addToCart(product)}
                    >
                      Add to Cart
                    </button>

                    <button
                      className="wishlist-remove-button"
                      onClick={() => toggleWishlist(product)}
                    >
                      Remove ♡
                    </button>

                  </div>

                </div>

              </div>

            ))}

          </div>

          <div className="wishlist-checkout">

            <button
              className="checkout-button"
              onClick={handleCheckout}
            >
              Checkout Wishlist →
            </button>

          </div>
        </>

      )}

    </section>
  );
}

export default Wishlist;
