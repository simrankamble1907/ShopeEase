
import { useState } from "react";
import "./App.css";

import Navbar from "./components/Navbar";
import ProductCard from "./components/ProductCard";
import Cart from "./components/Cart";
import Footer from "./components/Footer";

const products = [
  {
    id: 1,
    name: "Premium Headphones",
    category: "Electronics",
    price: 2499,
    rating: 4.8,
    image:
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600",
  },
  {
    id: 2,
    name: "Classic Wrist Watch",
    category: "Accessories",
    price: 1899,
    rating: 4.6,
    image:
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600",
  },
  {
    id: 3,
    name: "Running Sneakers",
    category: "Fashion",
    price: 2999,
    rating: 4.9,
    image:
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600",
  },
  {
    id: 4,
    name: "Stylish Handbag",
    category: "Fashion",
    price: 1599,
    rating: 4.5,
    image:
      "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=600",
  },
];

function App() {
  // Website states
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [sort, setSort] = useState("default");

  // Shopping cart states
  const [cart, setCart] = useState([]);
  const [showCart, setShowCart] = useState(false);

  // Add product to cart
  const addToCart = (product) => {
    setCart((previousCart) => {
      const existing = previousCart.find(
        (item) => item.id === product.id
      );

      if (existing) {
        return previousCart.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [
        ...previousCart,
        { ...product, quantity: 1 },
      ];
    });
  };

  // Update product quantity
  const updateQuantity = (id, change) => {
    setCart((previousCart) =>
      previousCart
        .map((item) =>
          item.id === id
            ? {
                ...item,
                quantity: item.quantity + change,
              }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  // Remove product from cart
  const removeFromCart = (id) => {
    setCart((previousCart) =>
      previousCart.filter((item) => item.id !== id)
    );
  };

  // Calculate total cart quantity
  const cartCount = cart.reduce(
    (total, item) => total + item.quantity,
    0
  );

  // Filter products
  let filteredProducts = products.filter((product) => {
    const matchesSearch = product.name
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesCategory =
      category === "All" ||
      product.category === category;

    return matchesSearch && matchesCategory;
  });

  // Sort products
  if (sort === "low") {
    filteredProducts.sort(
      (a, b) => a.price - b.price
    );
  } else if (sort === "high") {
    filteredProducts.sort(
      (a, b) => b.price - a.price
    );
  }

  return (
    <div className="app">

      {/* Navigation */}
      <Navbar
        cartCount={cartCount}
        onCartClick={() => setShowCart(!showCart)}
      />

      {/* Shopping Cart */}
      {showCart && (
        <Cart
          cart={cart}
          onClose={() => setShowCart(false)}
          onUpdateQuantity={updateQuantity}
          onRemove={removeFromCart}
        />
      )}

      <main>

        {/* Hero Section */}
        <section className="hero" id="home">
          <div className="hero-content">

            <p className="tagline">
              YOUR STYLE, YOUR CHOICE
            </p>

            <h1>
              Discover Your
              <br />
              <span>Perfect Style.</span>
            </h1>

            <p className="hero-description">
              Explore amazing products, discover new trends
              and enjoy shopping with ShopeEase.
            </p>

            <a href="#products" className="shop-button">
              Explore Products →
            </a>

          </div>

          <div className="hero-emoji">
            🛍️
          </div>
        </section>

        {/* Products Section */}
        <section
          className="products-section"
          id="products"
        >

          <div className="section-heading">

            <div>
              <p className="tagline">
                OUR COLLECTION
              </p>

              <h2>Explore Products</h2>

              <p>Find something you'll love.</p>
            </div>

            <span className="product-count">
              {filteredProducts.length} Products
            </span>

          </div>

          {/* Search and Filters */}
          <div className="filters">

            <input
              type="text"
              placeholder="🔍 Search products..."
              value={search}
              onChange={(e) =>
                setSearch(e.target.value)
              }
            />

            <select
              value={category}
              onChange={(e) =>
                setCategory(e.target.value)
              }
            >
              <option value="All">
                All Categories
              </option>

              <option value="Electronics">
                Electronics
              </option>

              <option value="Fashion">
                Fashion
              </option>

              <option value="Accessories">
                Accessories
              </option>
            </select>

            <select
              value={sort}
              onChange={(e) =>
                setSort(e.target.value)
              }
            >
              <option value="default">
                Sort By
              </option>

              <option value="low">
                Price: Low to High
              </option>

              <option value="high">
                Price: High to Low
              </option>
            </select>

          </div>

          {/* Product Cards */}
          <div className="product-grid">

            {filteredProducts.length > 0 ? (
              filteredProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onAddToCart={addToCart}
                />
              ))
            ) : (
              <p className="empty-message">
                No products found. Try another search!
              </p>
            )}

          </div>

        </section>

        {/* About Section */}
        <section
          className="about-section"
          id="about"
        >
          <h2>Shopping Made Easier.</h2>

          <p>
            ShopeEase brings style, quality and convenience
            together in one place.
          </p>
        </section>

      </main>

      {/* Footer */}
      <Footer />

    </div>
  );
}

export default App;
