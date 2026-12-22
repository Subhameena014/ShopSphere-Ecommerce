import { useEffect, useMemo, useState } from "react";
import ProductCard from "../components/ProductCard";

function Home() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");
  const [sortOrder, setSortOrder] = useState("default");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchProducts = async (category) => {
    try {
      setLoading(true);
      setError("");

      const productUrl =
        category === "all"
          ? "https://fakestoreapi.com/products"
          : `https://fakestoreapi.com/products/category/${encodeURIComponent(category)}`;

      const response = await fetch(productUrl);

      if (!response.ok) {
        throw new Error("Unable to fetch products");
      }

      const data = await response.json();
      setProducts(data);
    } catch (err) {
      setError("Unable to load products. Please check your internet connection.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const response = await fetch(
          "https://fakestoreapi.com/products/categories"
        );

        if (!response.ok) {
          throw new Error("Unable to fetch categories");
        }

        const data = await response.json();
        setCategories(data);
      } catch {
        setError("Unable to load store categories.");
        setLoading(false);
      }
    };

    fetchCategories();
  }, []);

  useEffect(() => {
    fetchProducts(selectedCategory);
  }, [selectedCategory]);

  const filteredProducts = useMemo(() => {
    let result = products.filter((product) =>
      product.title.toLowerCase().includes(searchTerm.toLowerCase())
    );

    if (sortOrder === "low-high") {
      result.sort((a, b) => a.price - b.price);
    } else if (sortOrder === "high-low") {
      result.sort((a, b) => b.price - a.price);
    }

    return result;
  }, [products, searchTerm, sortOrder]);

  return (
    <div className="home-page">

      {/* HERO SECTION */}

      <section className="hero-section">
        <div className="hero-content">

          <span className="hero-tag">
            THE SHOPSPHERE COLLECTION
          </span>

          <h1>
            A little more
            <br />
            <span>you, every day.</span>
          </h1>

          <p>
            Discover pieces that make everyday life special.
            Explore fashion, accessories and modern essentials
            in one place.
          </p>

          <a href="#products" className="hero-button">
            Explore Collection →
          </a>

          <div className="hero-note">
            <span>✦</span>
            Find something worth loving
          </div>

        </div>

        <div className="hero-image">
          <img
            src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1100&q=85"
            alt="Modern fashion shopping collection"
          />

          <div className="hero-image-label">
            <span>YOUR STYLE</span>
            <strong>YOUR WAY.</strong>
          </div>
        </div>
      </section>

      {/* PRODUCTS SECTION */}

      <section className="products-section" id="products">

        <div className="section-heading">
          <div>
            <span className="section-label">
              MADE FOR YOUR EVERYDAY
            </span>

            <h2>Explore Our Collection</h2>

            <p>Discover your next favourite.</p>
          </div>

          {!loading && !error && (
            <span className="product-count">
              {filteredProducts.length} Products
            </span>
          )}
        </div>

        {/* SEARCH AND SORT */}

        <div className="product-controls">

          <input
            type="text"
            placeholder="Search your favourite products..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />

          <select
            value={sortOrder}
            onChange={(e) => setSortOrder(e.target.value)}
            className="sort-select"
          >
            <option value="default">Sort Products</option>
            <option value="low-high">Price: Low to High</option>
            <option value="high-low">Price: High to Low</option>
          </select>

        </div>

        {/* CATEGORY FILTER */}

        <div className="category-filter">

          <button
            className={selectedCategory === "all" ? "active" : ""}
            onClick={() => setSelectedCategory("all")}
          >
            All Products
          </button>

          {categories.map((category) => (
            <button
              key={category}
              className={selectedCategory === category ? "active" : ""}
              onClick={() => setSelectedCategory(category)}
            >
              {category.charAt(0).toUpperCase() + category.slice(1)}
            </button>
          ))}

        </div>

        {/* LOADING */}

        {loading && (
          <div className="message-container">
            <div className="loader"></div>
            <p>Discovering our collection...</p>
          </div>
        )}

        {/* ERROR */}

        {error && (
          <div className="message-container error-message">
            <h3>Something went wrong!</h3>
            <p>{error}</p>

            <button
              onClick={() => fetchProducts(selectedCategory)}
              className="retry-button"
            >
              Try Again
            </button>
          </div>
        )}

        {/* PRODUCT GRID */}

        {!loading && !error && (
          filteredProducts.length > 0 ? (
            <div className="products-grid">
              {filteredProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                />
              ))}
            </div>
          ) : (
            <div className="message-container">
              <h3>No products found</h3>
              <p>Try another search or category.</p>
            </div>
          )
        )}

      </section>
    </div>
  );
}

export default Home;