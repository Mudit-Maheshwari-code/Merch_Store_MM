import React from 'react';
import { motion } from 'framer-motion';
import { FiHeart } from 'react-icons/fi';
import { Link } from 'react-router-dom';
import useWishlist from '../hooks/useWishlist';
import ProductGrid from '../components/ProductGrid';

const Wishlist = () => {
  const { wishlistItems } = useWishlist();

  if (wishlistItems.length === 0) {
    return (
      <div style={{ textAlign: 'center', padding: '6rem 0' }}>
        <FiHeart size={64} color="var(--text-muted)" style={{ marginBottom: '1.5rem', opacity: 0.5 }} />
        <h2 style={{ fontSize: '2rem', marginBottom: '1rem' }}>Your wishlist is empty</h2>
        <p style={{ color: 'var(--text-muted)', marginBottom: '2rem' }}>Save items you love here for later.</p>
        <Link to="/products" className="btn">
          Explore Products
        </Link>
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '2rem' }}>
        <FiHeart size={32} color="var(--secondary)" />
        <h1 style={{ margin: 0 }}>Your Wishlist</h1>
        <span style={{ background: 'var(--bg-card)', padding: '0.2rem 0.8rem', borderRadius: '20px', fontSize: '0.9rem', color: 'var(--text-muted)', marginLeft: '1rem' }}>
          {wishlistItems.length} {wishlistItems.length === 1 ? 'Item' : 'Items'}
        </span>
      </div>

      <ProductGrid products={wishlistItems} />
    </motion.div>
  );
};

export default Wishlist;
