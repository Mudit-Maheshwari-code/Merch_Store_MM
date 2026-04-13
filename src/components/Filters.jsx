import React from 'react';

const Filters = ({ categories, sortOption, setSortOption, priceRange, setPriceRange, currentCategory, setCurrentCategory }) => {
  return (
    <div className="filters-container" style={{
      display: 'flex',
      flexDirection: 'column',
      gap: '1.5rem',
      background: 'var(--bg-card)',
      padding: '1.5rem',
      borderRadius: 'var(--border-radius-md)',
      border: '1px solid var(--border-color)',
      position: 'sticky',
      top: '100px'
    }}>
      <div className="filter-group">
        <h4>Category</h4>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          {categories.map((cat, idx) => (
            <label key={idx} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer' }}>
              <input 
                type="radio" 
                name="category" 
                checked={currentCategory === cat} 
                onChange={() => setCurrentCategory(cat)} 
                style={{ accentColor: 'var(--primary)' }}
              />
              <span style={{ textTransform: 'capitalize', color: currentCategory === cat ? 'var(--primary)' : 'var(--text-main)' }}>
                {cat}
              </span>
            </label>
          ))}
        </div>
      </div>

      <div className="filter-group">
        <h4>Price Range</h4>
        <select 
          value={priceRange} 
          onChange={(e) => setPriceRange(e.target.value)}
          style={{
            width: '100%',
            padding: '0.75rem',
            background: 'var(--bg-dark)',
            color: 'var(--text-main)',
            border: '1px solid var(--border-color)',
            borderRadius: 'var(--border-radius-sm)',
            outline: 'none',
            cursor: 'pointer'
          }}
        >
          <option value="all">All Prices</option>
          <option value="0-5000">₹0 - ₹5k</option>
          <option value="5000-15000">₹5k - ₹15k</option>
          <option value="15000-50000">₹15k - ₹50k</option>
          <option value="50000+">₹50k+</option>
        </select>
      </div>

      <div className="filter-group">
        <h4>Sort By</h4>
        <select 
          value={sortOption} 
          onChange={(e) => setSortOption(e.target.value)}
          style={{
            width: '100%',
            padding: '0.75rem',
            background: 'var(--bg-dark)',
            color: 'var(--text-main)',
            border: '1px solid var(--border-color)',
            borderRadius: 'var(--border-radius-sm)',
            outline: 'none',
            cursor: 'pointer'
          }}
        >
          <option value="relevance">Relevance</option>
          <option value="price-low-high">Price: Low to High</option>
          <option value="price-high-low">Price: High to Low</option>
          <option value="rating">Top Rated</option>
        </select>
      </div>
    </div>
  );
};

export default Filters;
