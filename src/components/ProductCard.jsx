
function ProductCard({ product, onAddToCart }) {
  return (
    <article className="product-card">
      <div className="product-image">
        <img
          src={product.image}
          alt={product.name}
        />
      </div>

      <div className="product-info">
        <span className="category-label">
          {product.category}
        </span>

        <h3>{product.name}</h3>

        <p className="rating">
          ⭐ {product.rating} / 5
        </p>

        <div className="product-bottom">
          <strong>
            ₹{product.price.toLocaleString("en-IN")}
          </strong>

          <button onClick={() => onAddToCart(product)}>
            + Add
          </button>
        </div>
      </div>
    </article>
  );
}

export default ProductCard;
