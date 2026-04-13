import React, { createContext, useState, useEffect } from 'react';
import { toast } from 'react-toastify';

export const WishlistContext = createContext();

export const WishlistProvider = ({ children }) => {
  const [wishlistItems, setWishlistItems] = useState(() => {
    const saved = localStorage.getItem('wishlistItems');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('wishlistItems', JSON.stringify(wishlistItems));
  }, [wishlistItems]);

  const toggleWishlist = (product) => {
    const isExist = wishlistItems.find(item => item.id === product.id);
    if (isExist) {
      toast.error(`${product.title} removed from wishlist`);
      setWishlistItems((prev) => prev.filter(item => item.id !== product.id));
    } else {
      toast.success(`${product.title} added to wishlist`);
      setWishlistItems((prev) => [...prev, product]);
    }
  };

  const isInWishlist = (id) => {
    return wishlistItems.some(item => item.id === id);
  };

  return (
    <WishlistContext.Provider value={{
      wishlistItems,
      toggleWishlist,
      isInWishlist
    }}>
      {children}
    </WishlistContext.Provider>
  );
};
