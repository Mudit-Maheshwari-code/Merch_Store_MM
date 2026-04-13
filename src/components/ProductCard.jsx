import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiShoppingCart, FiHeart } from 'react-icons/fi';
import { FaHeart } from 'react-icons/fa';
import useCart from '../hooks/useCart';
import useWishlist from '../hooks/useWishlist';
import './ProductCard.css'; // I will create this

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();
  const { wishlistItems, toggleWishlist, isInWishlist } = useWishlist();

  const isWished = isInWishlist(product.id);

  return (
    <motion.div 
      className="product-card"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      whileHover={{ y: -5 }}
    >
      <div className="product-image-container">
        <Link to={`/products/${product.id}`}>
          <img src={product.image} alt={product.title} className="product-image" loading="lazy" />
        </Link>
        <button 
          className="wishlist-btn" 
          onClick={(e) => {
            e.preventDefault();
            toggleWishlist(product);
          }}
          aria-label="Toggle Wishlist"
        >
          {isWished ? <FaHeart color="var(--secondary)" size={20} /> : <FiHeart size={20} />}
        </button>
      </div>

      <div className="product-info">
        <span className="product-category">{product.category}</span>
        <Link to={`/products/${product.id}`}>
          <h3 className="product-title" title={product.title}>{product.title}</h3>
        </Link>
        
        <div className="product-footer">
          <div className="product-price">
            ₹{product.price.toFixed(2)}
          </div>
          <div className="product-rating">
            ⭐ {product.rating?.rate} ({product.rating?.count})
          </div>
        </div>

        <button className="btn btn-add-cart" onClick={() => addToCart(product)}>
          <FiShoppingCart /> Add to Cart
        </button>
      </div>
    </motion.div>
  );
};

export default ProductCard;
