
import { useState } from "react";
import "./App.css";

import Navbar from "./components/Navbar";
import ProductGrid from "./components/ProductGrid";
import Cart from "./components/Cart";
import Footer from "./components/Footer";

// Sample product data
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

        {/* Reusable Product Grid */}
        <ProductGrid
          products={products}
          onAddToCart={addToCart}
        />

        {/* About Section */}
        <section className="about-section" id="about">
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
