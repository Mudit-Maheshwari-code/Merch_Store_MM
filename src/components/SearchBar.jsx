import React, { useState, useEffect } from 'react';
import { FiSearch } from 'react-icons/fi';
import useDebounce from '../hooks/useDebounce';

const SearchBar = ({ onSearch }) => {
  const [query, setQuery] = useState('');
  const debouncedQuery = useDebounce(query, 500);

  useEffect(() => {
    onSearch(debouncedQuery);
  }, [debouncedQuery, onSearch]);

  return (
    <div style={{ position: 'relative', width: '100%', maxWidth: '400px' }}>
      <FiSearch 
        style={{ 
          position: 'absolute', 
          top: '50%', 
          left: '1rem', 
          transform: 'translateY(-50%)',
          color: 'var(--text-muted)'
        }} 
        size={20}
      />
      <input
        type="text"
        placeholder="Search for products..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        style={{
          width: '100%',
          padding: '0.75rem 1rem 0.75rem 2.5rem',
          borderRadius: 'var(--border-radius-sm)',
          border: '1px solid var(--border-color)',
          background: 'var(--bg-card)',
          color: 'var(--text-main)',
          fontSize: '1rem',
          outline: 'none',
          transition: 'var(--transition)'
        }}
        onFocus={(e) => e.target.style.borderColor = 'var(--primary)'}
        onBlur={(e) => e.target.style.borderColor = 'var(--border-color)'}
      />
    </div>
  );
};

export default SearchBar;
