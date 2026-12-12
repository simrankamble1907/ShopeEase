
function Navbar({ cartCount, onCartClick }) {
  return (
    <header className="navbar">
      <a className="logo" href="#">
        Shope<span>Ease.</span>
      </a>

      <nav className="nav-links">
        <a href="#home">Home</a>
        <a href="#products">Products</a>
        <a href="#about">About</a>
      </nav>

      <button
        className="cart-button"
        onClick={onCartClick}
      >
        🛒 Cart ({cartCount})
      </button>
    </header>
  );
}

export default Navbar;
