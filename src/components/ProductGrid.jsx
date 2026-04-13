import React from 'react';
import { motion } from 'framer-motion';
import ProductCard from './ProductCard';

const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

const ProductGrid = ({ products }) => {
  if (!products || products.length === 0) {
    return (
      <div className="empty-state" style={{ textAlign: 'center', padding: '4rem 0' }}>
        <h3>No products found under this criteria.</h3>
        <p style={{ color: 'var(--text-muted)', marginTop: '0.5rem' }}>Try adjusting your search or filters.</p>
      </div>
    );
  }

  return (
    <motion.div 
      className="grid grid-cols-4"
      variants={containerVariants}
      initial="hidden"
      animate="show"
    >
      {products.map(product => (
        <ProductCard key={product.id} product={product} />
      ))}
    </motion.div>
  );
};

export default ProductGrid;
