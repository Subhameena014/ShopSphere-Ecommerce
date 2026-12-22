import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

function Cart() {
  const {
    cartItems,
    removeFromCart,
    updateQuantity,
    cartTotal
  } = useCart();

  return (
    <section className="cart-page">

      <div className="cart-heading">
        <span className="section-label">YOUR SHOPPING BAG</span>
        <h1>Your Shopping Cart</h1>
        <p>Review your selected items before checkout.</p>
      </div>

      {cartItems.length === 0 ? (

        <div className="empty-cart">
          <div className="empty-cart-icon">🛍</div>
          <h2>Your cart is empty</h2>
          <p>Looks like you haven't added anything yet.</p>

          <Link to="/" className="hero-button">
            Continue Shopping
          </Link>
        </div>

      ) : (

        <div className="cart-layout">

          <div className="cart-items">

            {cartItems.map((item) => (

              <div className="cart-item" key={item.id}>

                <Link to={`/product/${item.id}`}>
                  <img
                    src={item.image}
                    alt={item.title}
                    className="cart-item-image"
                  />
                </Link>

                <div className="cart-item-info">

                  <span className="product-category">
                    {item.category}
                  </span>

                  <h3>{item.title}</h3>

                  <p className="cart-item-price">
                    ₹{Number(item.price).toFixed(2)}
                  </p>

                  <div className="quantity-controls">

                    <button
                      onClick={() =>
                        updateQuantity(item.id, item.quantity - 1)
                      }
                      disabled={item.quantity === 1}
                      aria-label="Decrease quantity"
                    >
                      −
                    </button>

                    <span>{item.quantity}</span>

                    <button
                      onClick={() =>
                        updateQuantity(item.id, item.quantity + 1)
                      }
                      aria-label="Increase quantity"
                    >
                      +
                    </button>

                  </div>

                  <button
                    className="remove-button"
                    onClick={() => removeFromCart(item.id)}
                  >
                    Remove
                  </button>

                </div>

                <div className="cart-item-total">
                  ₹{(item.price * item.quantity).toFixed(2)}
                </div>

              </div>

            ))}

          </div>

          <aside className="cart-summary">

            <h2>Order Summary</h2>

            <div className="summary-row">
              <span>Total Items</span>
              <span>
                {cartItems.reduce(
                  (total, item) => total + item.quantity,
                  0
                )}
              </span>
            </div>

            <div className="summary-row">
              <span>Subtotal</span>
              <span>₹{cartTotal.toFixed(2)}</span>
            </div>

            <div className="summary-row">
              <span>Shipping</span>
              <span>Free</span>
            </div>

            <div className="summary-divider"></div>

            <div className="summary-total">
              <span>Grand Total</span>
              <strong>₹{cartTotal.toFixed(2)}</strong>
            </div>

          
<Link to="/checkout" className="checkout-button">
  Proceed to Checkout
</Link>


            <Link to="/" className="continue-link">
              ← Continue Shopping
            </Link>

          </aside>

        </div>

      )}

    </section>
  );
}

export default Cart;