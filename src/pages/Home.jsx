import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiArrowRight } from 'react-icons/fi';
import ProductGrid from '../components/ProductGrid';
import useProducts from '../hooks/useProducts';

const Home = () => {
  const { products, loading } = useProducts();

  // Pick top 4 products as featured
  const featuredProducts = products?.slice(0, 4) || [];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '4rem' }}>
      
      {/* Hero Section */}
      <motion.section 
        className="hero"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        style={{
          background: 'linear-gradient(135deg, rgba(0,229,255,0.1) 0%, rgba(255,0,127,0.1) 100%)',
          borderRadius: 'var(--border-radius-lg)',
          padding: '4rem 2rem',
          textAlign: 'center',
          position: 'relative',
          overflow: 'hidden',
          border: '1px solid var(--border-color)',
        }}
      >
        <div style={{ position: 'relative', zIndex: 1 }}>
          <h1 style={{ fontSize: '3.5rem', marginBottom: '1.5rem', background: 'linear-gradient(90deg, var(--primary), var(--secondary))', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
            Elevate Your Style
          </h1>
          <p style={{ fontSize: '1.2rem', color: 'var(--text-muted)', maxWidth: '600px', margin: '0 auto 2.5rem' }}>
            Discover the latest trends across electronics, jewelery, clothing, and more. Premium quality with the perfect aesthetic.
          </p>
          <Link to="/products" className="btn" style={{ padding: '1rem 2.5rem', fontSize: '1.1rem', borderRadius: '30px' }}>
            Shop Now <FiArrowRight />
          </Link>
        </div>
        
        {/* Decorative elements */}
        <div style={{ position: 'absolute', top: '-100px', left: '-100px', width: '300px', height: '300px', background: 'var(--primary)', filter: 'blur(150px)', opacity: 0.3, zIndex: 0, borderRadius: '50%' }} />
        <div style={{ position: 'absolute', bottom: '-100px', right: '-100px', width: '300px', height: '300px', background: 'var(--secondary)', filter: 'blur(150px)', opacity: 0.3, zIndex: 0, borderRadius: '50%' }} />
      </motion.section>

      {/* Featured Products */}
      <section>
        <div className="flex justify-between items-center" style={{ marginBottom: '2rem' }}>
          <h2 style={{ fontSize: '2rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            Featured Products
          </h2>
          <Link to="/products" style={{ color: 'var(--primary)', fontWeight: '600', display: 'flex', alignItems: 'center', gap: '0.5rem', transition: 'var(--transition)' }}>
            View All <FiArrowRight />
          </Link>
        </div>
        
        {loading ? (
          <div style={{ display: 'flex', justifyContent: 'center', padding: '4rem' }}>
            <div className="loader" style={{ width: '40px', height: '40px', border: '3px solid var(--border-color)', borderTopColor: 'var(--primary)', borderRadius: '50%', animation: 'spin 1s linear infinite' }}></div>
          </div>
        ) : (
          <ProductGrid products={featuredProducts} />
        )}
      </section>

      <style>{`
        @keyframes spin { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }
      `}</style>
    </div>
  );
};

export default Home;
