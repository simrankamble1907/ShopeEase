
function Cart({
  cart,
  onClose,
  onUpdateQuantity,
  onRemove,
}) {
  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <section className="cart-panel">
      <div className="cart-heading">
        <h2>🛒 Your Shopping Cart</h2>

        <button onClick={onClose}>✕</button>
      </div>

      {cart.length === 0 ? (
        <p className="empty-cart">
          Your cart is empty. Start shopping!
        </p>
      ) : (
        <>
          {cart.map((item) => (
            <div className="cart-item" key={item.id}>
              <img src={item.image} alt={item.name} />

              <div className="cart-item-details">
                <h3>{item.name}</h3>

                <p>
                  ₹{item.price.toLocaleString("en-IN")}
                </p>

                <div className="quantity-controls">
                  <button
                    onClick={() =>
                      onUpdateQuantity(item.id, -1)
                    }
                  >
                    −
                  </button>

                  <span>{item.quantity}</span>

                  <button
                    onClick={() =>
                      onUpdateQuantity(item.id, 1)
                    }
                  >
                    +
                  </button>
                </div>
              </div>

              <button
                className="remove-button"
                onClick={() => onRemove(item.id)}
              >
                Remove
              </button>
            </div>
          ))}

          <div className="cart-total">
            <h3>Total Amount</h3>
            <strong>
              ₹{total.toLocaleString("en-IN")}
            </strong>
          </div>
        </>
      )}
    </section>
  );
}

export default Cart;
