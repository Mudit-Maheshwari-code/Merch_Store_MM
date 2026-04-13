import React from 'react';
import { Link } from 'react-router-dom';
import { FiShoppingCart, FiHeart } from 'react-icons/fi';
import useCart from '../hooks/useCart';
import useWishlist from '../hooks/useWishlist';

const Header = () => {
  const { cartItems } = useCart();
  const { wishlistItems } = useWishlist();

  const cartCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <header className="navbar">
      <div className="navbar-container">
        <Link to="/" className="logo">
          Merch<span>Store</span>
        </Link>
        <nav className="nav-links">
          <Link to="/">Home</Link>
          <Link to="/products">Explore</Link>
        </nav>
        <div className="nav-icons">
          <Link to="/wishlist" className="icon-wrapper">
            <FiHeart size={24} />
            {wishlistItems.length > 0 && <span className="badge">{wishlistItems.length}</span>}
          </Link>
          <Link to="/cart" className="icon-wrapper">
            <FiShoppingCart size={24} />
            {cartCount > 0 && <span className="badge">{cartCount}</span>}
          </Link>
        </div>
      </div>
    </header>
  );
};

export default Header;
