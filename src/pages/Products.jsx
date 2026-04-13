import React, { useState, useMemo } from 'react';
import useProducts from '../hooks/useProducts';
import ProductGrid from '../components/ProductGrid';
import Filters from '../components/Filters';
import SearchBar from '../components/SearchBar';
import { motion } from 'framer-motion';
import { FiFilter } from 'react-icons/fi';

const Products = () => {
  const { products, categories, loading } = useProducts();
  const [searchQuery, setSearchQuery] = useState('');
  const [currentCategory, setCurrentCategory] = useState('All Products');
  const [priceRange, setPriceRange] = useState('all');
  const [sortOption, setSortOption] = useState('relevance');

  const filteredAndSortedProducts = useMemo(() => {
    if (!products) return [];
    
    let result = [...products];

    // Search filter
    if (searchQuery) {
      result = result.filter(p => p.title.toLowerCase().includes(searchQuery.toLowerCase()));
    }

    // Category filter
    if (currentCategory !== 'All Products') {
      result = result.filter(p => p.category === currentCategory);
    }

    // Price filter
    if (priceRange !== 'all') {
      const [min, max] = priceRange.split('-');
      if (max) {
        result = result.filter(p => p.price >= Number(min) && p.price <= Number(max));
      } else {
        const limit = parseInt(priceRange);
        result = result.filter(p => p.price >= limit);
      }
    }

    // Sorting
    switch (sortOption) {
      case 'price-low-high':
        result.sort((a, b) => a.price - b.price);
        break;
      case 'price-high-low':
        result.sort((a, b) => b.price - a.price);
        break;
      case 'rating':
        result.sort((a, b) => (b.rating?.rate || 0) - (a.rating?.rate || 0));
        break;
      case 'newest':
      case 'relevance':
      default:
        // No explicit sort
        break;
    }

    return result;
  }, [products, searchQuery, currentCategory, priceRange, sortOption]);

  if (loading) {
    return (
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '60vh' }}>
        <div style={{ width: '50px', height: '50px', border: '4px solid var(--border-color)', borderTopColor: 'var(--secondary)', borderRadius: '50%', animation: 'spin 1s linear infinite' }} />
      </div>
    );
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
        <h1 style={{ margin: 0, fontSize: '2.5rem' }}>Explore Collection</h1>
        <SearchBar onSearch={setSearchQuery} />
      </div>

      <div style={{ display: 'flex', gap: '2rem', alignItems: 'flex-start' }}>
        {/* Sidebar Filters */}
        <aside style={{ width: '280px', flexShrink: 0 }} className="desktop-filters">
          <Filters 
            categories={categories}
            currentCategory={currentCategory}
            setCurrentCategory={setCurrentCategory}
            priceRange={priceRange}
            setPriceRange={setPriceRange}
            sortOption={sortOption}
            setSortOption={setSortOption}
          />
        </aside>

        {/* Product Grid Area */}
        <main style={{ flex: 1 }}>
          <div style={{ marginBottom: '1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ color: 'var(--text-muted)' }}>
              Showing {filteredAndSortedProducts.length} results
            </span>
          </div>
          <ProductGrid products={filteredAndSortedProducts} />
        </main>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .desktop-filters {
            width: 100% !important;
          }
          div[style*="alignItems: 'flex-start'"] {
            flex-direction: column;
          }
        }
      `}</style>
    </div>
  );
};

export default Products;
