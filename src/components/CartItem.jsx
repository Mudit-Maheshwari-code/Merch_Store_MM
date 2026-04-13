import React from 'react';
import { FiTrash2, FiMinus, FiPlus } from 'react-icons/fi';
import useCart from '../hooks/useCart';

const CartItem = ({ item }) => {
  const { updateQuantity, removeFromCart } = useCart();

  return (
    <div style={{
      display: 'flex',
      alignItems: 'center',
      gap: '1.5rem',
      padding: '1.5rem',
      background: 'var(--bg-card)',
      borderRadius: 'var(--border-radius-md)',
      border: '1px solid var(--border-color)',
      marginBottom: '1rem'
    }}>
      <div style={{ width: '80px', height: '80px', background: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: '4px', overflow: 'hidden' }}>
        <img src={item.image} alt={item.title} style={{ maxWidth: '100%', maxHeight: '100%', objectFit: 'contain' }} />
      </div>
      
      <div style={{ flex: 1 }}>
        <h4 style={{ marginBottom: '0.5rem', fontSize: '1.1rem' }}>{item.title}</h4>
        <div style={{ color: 'var(--primary)', fontWeight: 'bold' }}>₹{item.price.toFixed(2)}</div>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', background: 'var(--bg-dark)', padding: '0.25rem', borderRadius: 'var(--border-radius-sm)' }}>
        <button 
          onClick={() => updateQuantity(item.id, item.quantity - 1)}
          style={{ background: 'transparent', border: 'none', color: 'var(--text-main)', cursor: 'pointer', padding: '0.5rem' }}
        >
          <FiMinus />
        </button>
        <span style={{ width: '30px', textAlign: 'center', fontWeight: 'bold' }}>{item.quantity}</span>
        <button 
          onClick={() => updateQuantity(item.id, item.quantity + 1)}
          style={{ background: 'transparent', border: 'none', color: 'var(--text-main)', cursor: 'pointer', padding: '0.5rem' }}
        >
          <FiPlus />
        </button>
      </div>

      <div style={{ width: '80px', textAlign: 'right', fontWeight: 'bold', fontSize: '1.1rem' }}>
        ₹{(item.price * item.quantity).toFixed(2)}
      </div>

      <button 
        onClick={() => removeFromCart(item.id)}
        style={{ 
          background: 'rgba(255, 51, 102, 0.1)', 
          border: '1px solid rgba(255, 51, 102, 0.2)', 
          color: '#ff3366', 
          width: '40px', 
          height: '40px', 
          borderRadius: '50%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          cursor: 'pointer',
          transition: 'all 0.2s ease'
        }}
        onMouseOver={e => { e.currentTarget.style.background = '#ff3366'; e.currentTarget.style.color = 'white'; }}
        onMouseOut={e => { e.currentTarget.style.background = 'rgba(255, 51, 102, 0.1)'; e.currentTarget.style.color = '#ff3366'; }}
      >
        <FiTrash2 size={18} />
      </button>
    </div>
  );
};

export default CartItem;
