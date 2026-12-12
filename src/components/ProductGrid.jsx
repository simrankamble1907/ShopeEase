
import { useState } from "react";
import ProductCard from "./ProductCard";

// Reusable Product Grid Component
// Props:
// products: Array of product objects
// onAddToCart: Function called when a product is added
// isLoading: Boolean indicating loading state
// error: Error message, or null

function ProductGrid({
  products,
  onAddToCart,
  isLoading = false,
  error = null,
}) {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [sort, setSort] = useState("default");

  // Handle loading state
  if (isLoading) {
    return <p role="status">Loading products...</p>;
  }

  // Handle error state
  if (error) {
    return <p role="alert">Error: {error}</p>;
  }

  // Validate product data
  const isValid =
    Array.isArray(products) &&
    products.every(
      (product) =>
        product &&
        (typeof product.id === "string" ||
          typeof product.id === "number") &&
        typeof product.name === "string" &&
        typeof product.category === "string" &&
        Number.isFinite(product.price) &&
        product.price >= 0 &&
        Number.isFinite(product.rating) &&
        typeof product.image === "string"
    );

  if (!isValid) {
    return (
      <p role="alert">
        Invalid product data. Please check your products.
      </p>
    );
  }

  // Filter products
  let filteredProducts = products.filter((product) => {
    const matchesSearch = product.name
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesCategory =
      category === "All" || product.category === category;

    return matchesSearch && matchesCategory;
  });

  // Sort products
  if (sort === "low") {
    filteredProducts.sort((a, b) => a.price - b.price);
  } else if (sort === "high") {
    filteredProducts.sort((a, b) => b.price - a.price);
  }

  // Handle empty state
  return (
    <section className="products-section" id="products">
      <div className="section-heading">
        <div>
          <p className="tagline">OUR COLLECTION</p>
          <h2>Explore Products</h2>
          <p>Find something you'll love.</p>
        </div>

        <span className="product-count">
          {filteredProducts.length} Products
        </span>
      </div>

      <div className="filters">
        <input
          type="search"
          aria-label="Search products"
          placeholder="Search products..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          aria-label="Filter by category"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          <option value="All">All Categories</option>
          {[...new Set(products.map((p) => p.category))].map(
            (item) => (
              <option key={item} value={item}>
                {item}
              </option>
            )
          )}
        </select>

        <select
          aria-label="Sort products by price"
          value={sort}
          onChange={(e) => setSort(e.target.value)}
        >
          <option value="default">Sort By</option>
          <option value="low">Price: Low to High</option>
          <option value="high">Price: High to Low</option>
        </select>
      </div>

      <div className="product-grid">
        {filteredProducts.length > 0 ? (
          filteredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onAddToCart={onAddToCart}
              isLoading={true}
            />
          ))
        ) : (
          <p className="empty-message" role="status">
            No products found. Try another search!
          </p>
        )}
      </div>
    </section>
  );
}

export default ProductGrid;
