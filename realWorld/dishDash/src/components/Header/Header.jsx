import './Header.css';

function Header() {
  return (
    <header className="header">
      <div className="header-logo">
        <span>🍽️ DishDash</span>
      </div>

      <nav className="header-nav">
        <a href="#">Home</a>
        <a href="#">Menu</a>
        <a href="#">Orders</a>
      </nav>

      <div className="header-actions">
        <span className="icon">🔍</span>
        <span className="icon">🛒</span>
        <span className="avatar">SP</span>
      </div>
    </header>
  );
}

export default Header;