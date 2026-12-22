import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { useCart } from "../context/CartContext";

function ProductDetails() {
  const { id } = useParams();
  const { addToCart } = useCart();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await fetch(
          `https://fakestoreapi.com/products/${id}`
        );

        if (!response.ok) {
          throw new Error("Product not found");
        }

        const data = await response.json();
        setProduct(data);
      } catch {
        setError("Unable to load this product.");
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  if (loading) {
    return (
      <div className="message-container">
        <div className="loader"></div>
        <p>Loading product details...</p>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="message-container">
        <h2>Product Not Found</h2>
        <p>{error || "This product does not exist."}</p>
        <Link to="/" className="hero-button">
          Back to Home
        </Link>
      </div>
    );
  }

  return (
    <section className="details-page">

      <Link to="/" className="back-link">
        ← Back to Collection
      </Link>

      <div className="details-container">

        <div className="details-image">
          <img src={product.image} alt={product.title} />
        </div>

        <div className="details-info">

          <span className="details-category">
            {product.category}
          </span>

          <h1>{product.title}</h1>

          <div className="details-rating">
            <span>★</span>
            <strong>{product.rating?.rate ?? "N/A"}</strong>
            <span>
              ({product.rating?.count ?? 0} reviews)
            </span>
          </div>

          <h2 className="details-price">
            ₹{Number(product.price).toFixed(2)}
          </h2>

          <div className="details-divider"></div>

          <h3>Product Description</h3>

          <p className="details-description">
            {product.description}
          </p>

          <button
            className="details-cart-button"
            onClick={() => addToCart(product)}
          >
            Add to Shopping Cart
          </button>

          <p className="details-note">
            ✦ A great addition to your collection.
          </p>

        </div>

      </div>
    </section>
  );
}

export default ProductDetails;