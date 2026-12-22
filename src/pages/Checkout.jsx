
import { useState } from "react";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

function Checkout() {
  const { cartItems, cartTotal, removeFromCart } = useCart();

  const [orderPlaced, setOrderPlaced] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState("Cash on Delivery");

  const shipping = 0;
  const grandTotal = Number(cartTotal) + shipping;

  const handleSubmit = (e) => {
    e.preventDefault();

    // Clear the cart after placing the order
    cartItems.forEach((item) => removeFromCart(item.id));

    setOrderPlaced(true);
  };

  if (orderPlaced) {
    return (
      <section className="checkout-success">
        <div className="success-icon">✓</div>

        <span className="section-label">ORDER CONFIRMED</span>

        <h1>Thank You for Your Order!</h1>

        <p>
          Your order has been placed successfully.
          We appreciate your shopping with us!
        </p>

        <Link to="/" className="checkout-submit">
          Continue Shopping
        </Link>
      </section>
    );
  }

  if (cartItems.length === 0) {
    return (
      <section className="checkout-empty">
        <h2>Your cart is empty</h2>
        <p>Add some products before proceeding to checkout.</p>

        <Link to="/" className="checkout-submit">
          Start Shopping
        </Link>
      </section>
    );
  }

  return (
    <section className="checkout-page">

      <div className="checkout-heading">
        <span className="section-label">ALMOST YOURS</span>
        <h1>Checkout</h1>
        <p>Complete your details to place your order.</p>
      </div>

      <div className="checkout-layout">

        <form className="checkout-form" onSubmit={handleSubmit}>

          <div className="checkout-section">
            <h2>01. Contact Information</h2>

            <div className="checkout-field">
              <label>Full Name</label>
              <input
                type="text"
                placeholder="Enter your full name"
                required
                pattern="[A-Za-z ]+"
                title="Please enter letters and spaces only"
              />
            </div>

            <div className="checkout-field">
              <label>Email Address</label>
              <input
                type="email"
                placeholder="example@email.com"
                required
              />
            </div>

            <div className="checkout-field">
              <label>Phone Number</label>
              <input
                type="tel"
                placeholder="10-digit phone number"
                pattern="[0-9]{10}"
                maxLength="10"
                required
                title="Enter a valid 10-digit phone number"
              />
            </div>
          </div>

          <div className="checkout-section">
            <h2>02. Shipping Address</h2>

            <div className="checkout-field">
              <label>Street Address</label>
              <input
                type="text"
                placeholder="House number, street name"
                required
              />
            </div>

            <div className="checkout-two-columns">

              <div className="checkout-field">
                <label>City</label>
                <input
                  type="text"
                  placeholder="City"
                  required
                />
              </div>

              <div className="checkout-field">
                <label>State</label>
                <input
                  type="text"
                  placeholder="State"
                  required
                />
              </div>

            </div>

            <div className="checkout-field">
              <label>PIN Code</label>
              <input
                type="text"
                placeholder="6-digit PIN code"
                pattern="[0-9]{6}"
                maxLength="6"
                required
                title="Enter a valid 6-digit PIN code"
              />
            </div>
          </div>

          <div className="checkout-section">
            <h2>03. Payment Method</h2>

            <div className="payment-options">

              {["Cash on Delivery", "UPI", "Credit / Debit Card"].map(
                (method) => (
                  <label className="payment-option" key={method}>
                    <input
                      type="radio"
                      name="payment"
                      value={method}
                      checked={paymentMethod === method}
                      onChange={(e) => setPaymentMethod(e.target.value)}
                    />

                    <span>{method}</span>
                  </label>
                )
              )}

            </div>

            <p className="payment-note">
              Payment selection is for demonstration.
              No actual payment will be processed.
            </p>
          </div>

          <button type="submit" className="checkout-submit">
            Place Order
          </button>

          <Link to="/cart" className="checkout-back">
            ← Back to Cart
          </Link>

        </form>

        <aside className="checkout-summary">

          <h2>Your Order</h2>

          <div className="checkout-products">

            {cartItems.map((item) => (
              <div className="checkout-product" key={item.id}>

                <img src={item.image} alt={item.title} />

                <div className="checkout-product-info">
                  <h4>{item.title}</h4>
                  <p>Quantity: {item.quantity}</p>
                  <span>
                    ₹{(Number(item.price) * item.quantity).toFixed(2)}
                  </span>
                </div>

              </div>
            ))}

          </div>

          <div className="checkout-summary-row">
            <span>Subtotal</span>
            <span>₹{Number(cartTotal).toFixed(2)}</span>
          </div>

          <div className="checkout-summary-row">
            <span>Shipping</span>
            <span>Free</span>
          </div>

          <div className="checkout-summary-total">
            <span>Total Amount</span>
            <strong>₹{grandTotal.toFixed(2)}</strong>
          </div>

          <p className="checkout-secure">
            🔒 Your order details are handled securely.
          </p>

        </aside>

      </div>

    </section>
  );
}

export default Checkout;
