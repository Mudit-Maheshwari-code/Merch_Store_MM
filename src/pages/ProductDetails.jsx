import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { fetchProductById } from '../services/api';
import useCart from '../hooks/useCart';
import useWishlist from '../hooks/useWishlist';
import { FiArrowLeft, FiShoppingCart, FiHeart } from 'react-icons/fi';
import { FaHeart } from 'react-icons/fa';
import { motion } from 'framer-motion';

const ProductDetails = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const { addToCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();

  useEffect(() => {
    const getProduct = async () => {
      setLoading(true);
      try {
        const data = await fetchProductById(id);
        setProduct(data);
      } catch (err) {
        setError(err.message || 'Error fetching product');
      } finally {
        setLoading(false);
      }
    };
    getProduct();
  }, [id]);

  if (loading) return (
    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '60vh' }}>
      <div style={{ width: '50px', height: '50px', border: '4px solid var(--border-color)', borderTopColor: 'var(--primary)', borderRadius: '50%', animation: 'spin 1s linear infinite' }} />
    </div>
  );

  if (error || !product) return (
    <div style={{ textAlign: 'center', padding: '4rem 0' }}>
      <h2>Product not found</h2>
      <Link to="/products" className="btn btn-outline" style={{ marginTop: '1rem' }}>Back to Products</Link>
    </div>
  );

  const isWished = isInWishlist(product.id);

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="product-details"
    >
      <Link to="/products" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', marginBottom: '2rem', color: 'var(--text-muted)' }}>
        <FiArrowLeft /> Back to Products
      </Link>

      <div className="grid grid-cols-2" style={{ alignItems: 'start', gap: '4rem' }}>
        <motion.div 
          initial={{ x: -20, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.5 }}
          style={{ background: 'white', padding: '3rem', borderRadius: 'var(--border-radius-lg)', display: 'flex', justifyContent: 'center' }}
        >
          <img src={product.image} alt={product.title} style={{ maxWidth: '100%', maxHeight: '500px', objectFit: 'contain' }} />
        </motion.div>

        <motion.div
           initial={{ x: 20, opacity: 0 }}
           animate={{ x: 0, opacity: 1 }}
           transition={{ duration: 0.5, delay: 0.2 }}
        >
          <span style={{ color: 'var(--secondary)', textTransform: 'uppercase', letterSpacing: '1px', fontWeight: 'bold' }}>
            {product.category}
          </span>
          <h1 style={{ fontSize: '2.5rem', lineHeight: '1.2', margin: '1rem 0' }}>{product.title}</h1>
          
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '2rem' }}>
            <span style={{ fontSize: '2rem', fontWeight: 'bold', color: 'var(--primary)' }}>
              ₹{product.price.toFixed(2)}
            </span>
            <span style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', background: 'var(--bg-card)', padding: '0.5rem 1rem', borderRadius: '20px' }}>
              ⭐ {product.rating?.rate} ({product.rating?.count} reviews)
            </span>
          </div>

          <p style={{ fontSize: '1.1rem', color: 'var(--text-muted)', lineHeight: '1.8', marginBottom: '2.5rem' }}>
            {product.description}
          </p>

          <div style={{ display: 'flex', gap: '1rem' }}>
            <button className="btn" style={{ flex: 1, padding: '1rem' }} onClick={() => addToCart(product)}>
              <FiShoppingCart size={20} /> Add to Cart
            </button>
            <button 
              className="btn btn-secondary" 
              style={{ width: '60px', padding: '1rem' }}
              onClick={() => toggleWishlist(product)}
            >
              {isWished ? <FaHeart color="var(--secondary)" size={20} /> : <FiHeart size={20} />}
            </button>
          </div>
        </motion.div>
      </div>
      <style>{`
        @media (max-width: 768px) {
          .grid-cols-2 { grid-template-columns: 1fr; }
        }
      `}</style>
    </motion.div>
  );
};

export default ProductDetails;
