import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiArrowRight, FiShoppingBag, FiTrash2 } from 'react-icons/fi';
import useCart from '../hooks/useCart';
import CartItem from '../components/CartItem';

const Cart = () => {
  const { cartItems, cartTotal, clearCart } = useCart();

  if (cartItems.length === 0) {
    return (
      <div style={{ textAlign: 'center', padding: '6rem 0' }}>
        <FiShoppingBag size={64} color="var(--text-muted)" style={{ marginBottom: '1.5rem', opacity: 0.5 }} />
        <h2 style={{ fontSize: '2rem', marginBottom: '1rem' }}>Your cart is empty</h2>
        <p style={{ color: 'var(--text-muted)', marginBottom: '2rem' }}>Looks like you haven't added anything yet.</p>
        <Link to="/products" className="btn">
          Start Shopping
        </Link>
      </div>
    );
  }

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <h1 style={{ margin: 0 }}>Shopping Cart</h1>
        <button 
          onClick={clearCart}
          className="btn btn-danger"
          style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '0.5rem 1rem' }}
        >
          <FiTrash2 /> Clear Cart
        </button>
      </div>

      <div className="grid" style={{ gridTemplateColumns: '1fr 350px', alignItems: 'start' }}>
        <div className="cart-items" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {cartItems.map(item => (
            <CartItem key={item.id} item={item} />
          ))}
        </div>

        <div className="checkout-summary" style={{ 
          background: 'var(--bg-card)', 
          padding: '2rem', 
          borderRadius: 'var(--border-radius-lg)', 
          border: '1px solid var(--border-color)',
          position: 'sticky',
          top: '100px'
        }}>
          <h3 style={{ marginBottom: '1.5rem', fontSize: '1.5rem' }}>Order Summary</h3>
          
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
            <span style={{ color: 'var(--text-muted)' }}>Subtotal</span>
            <span>₹{cartTotal.toFixed(2)}</span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
            <span style={{ color: 'var(--text-muted)' }}>Tax (8%)</span>
            <span>₹{(cartTotal * 0.08).toFixed(2)}</span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1.5rem' }}>
            <span style={{ color: 'var(--text-muted)' }}>Shipping</span>
            <span>Free</span>
          </div>
          
          <div style={{ borderTop: '1px solid var(--border-color)', paddingTop: '1.5rem', marginBottom: '2rem', display: 'flex', justifyContent: 'space-between', fontWeight: 'bold', fontSize: '1.2rem' }}>
            <span>Total</span>
            <span style={{ color: 'var(--primary)' }}>₹{(cartTotal * 1.08).toFixed(2)}</span>
          </div>

          <Link to="/checkout" className="btn" style={{ width: '100%', padding: '1rem' }}>
            Proceed to Checkout <FiArrowRight />
          </Link>
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .grid { grid-template-columns: 1fr !important; }
          .checkout-summary { position: static; margin-top: 2rem; }
        }
      `}</style>
    </motion.div>
  );
};

export default Cart;
