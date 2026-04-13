import React from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import useCart from '../hooks/useCart';

const schema = yup.object().shape({
  fullName: yup.string().required('Full Name is required'),
  email: yup.string().email('Invalid email').required('Email is required'),
  address: yup.string().required('Shipping address is required'),
  city: yup.string().required('City is required'),
  zipCode: yup.string().matches(/^[0-9]{5,6}$/, 'Invalid zip code').required('Zip code is required'),
  cardName: yup.string().required('Name on card is required'),
  cardNumber: yup.string().matches(/^[0-9]{16}$/, 'Must be 16 digits').required('Card number is required'),
  expiry: yup.string().matches(/^(0[1-9]|1[0-2])\/?([0-9]{4}|[0-9]{2})$/, 'Format MM/YY').required('Expiry date is required'),
  cvv: yup.string().matches(/^[0-9]{3,4}$/, 'Invalid CVV').required('CVV is required'),
});

const Checkout = () => {
  const { cartItems, cartTotal, clearCart } = useCart();
  const navigate = useNavigate();

  const { register, handleSubmit, formState: { errors } } = useForm({
    resolver: yupResolver(schema)
  });

  const onSubmit = (data) => {
    // Simulate API call
    toast.success('🎉 Order placed successfully!', {
      style: { background: 'var(--bg-card)', color: 'var(--text-main)', border: '1px solid var(--primary)' }
    });
    clearCart();
    navigate('/');
  };

  if (cartItems.length === 0) {
    return (
      <div style={{ textAlign: 'center', padding: '4rem' }}>
        <h2>Checkout Unavailable</h2>
        <p style={{ color: 'var(--text-muted)' }}>Your cart is empty.</p>
        <button className="btn" onClick={() => navigate('/products')} style={{ marginTop: '1rem' }}>Return to Shop</button>
      </div>
    );
  }

  const tax = cartTotal * 0.08;
  const total = cartTotal + tax;

  const InputField = ({ label, name, type = 'text', placeholder }) => (
    <div style={{ marginBottom: '1rem' }}>
      <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem', color: 'var(--text-muted)' }}>
        {label}
      </label>
      <input 
        type={type} 
        placeholder={placeholder}
        {...register(name)}
        style={{
          width: '100%',
          padding: '0.75rem 1rem',
          borderRadius: 'var(--border-radius-sm)',
          border: `1px solid ${errors[name] ? '#ff3366' : 'var(--border-color)'}`,
          background: 'var(--bg-dark)',
          color: 'var(--text-main)',
          outline: 'none',
          transition: 'border-color 0.3s'
        }}
        onFocus={(e) => { if (!errors[name]) e.target.style.borderColor = 'var(--primary)'; }}
        onBlur={(e) => { if (!errors[name]) e.target.style.borderColor = 'var(--border-color)'; }}
      />
      {errors[name] && <span style={{ color: '#ff3366', fontSize: '0.8rem', marginTop: '0.25rem', display: 'block' }}>{errors[name].message}</span>}
    </div>
  );

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="checkout-container">
      <h1 style={{ marginBottom: '2rem' }}>Secure Checkout</h1>

      <div className="grid grid-cols-2" style={{ gap: '3rem', alignItems: 'start' }}>
        <form onSubmit={handleSubmit(onSubmit)} style={{ background: 'var(--bg-card)', padding: '2rem', borderRadius: 'var(--border-radius-md)', border: '1px solid var(--border-color)' }}>
          <h3 style={{ marginBottom: '1.5rem', color: 'var(--primary)', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.5rem' }}>Shipping Details</h3>
          
          <div className="grid" style={{ gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            <div style={{ gridColumn: '1 / -1' }}><InputField label="Full Name" name="fullName" placeholder="John Doe" /></div>
            <div style={{ gridColumn: '1 / -1' }}><InputField label="Email Address" name="email" type="email" placeholder="john@example.com" /></div>
            <div style={{ gridColumn: '1 / -1' }}><InputField label="Street Address" name="address" placeholder="123 Shopping Blvd" /></div>
            <InputField label="City" name="city" placeholder="New York" />
            <InputField label="Zip Code" name="zipCode" placeholder="10001" />
          </div>

          <h3 style={{ marginBottom: '1.5rem', marginTop: '2rem', color: 'var(--primary)', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.5rem' }}>Payment Information</h3>
          
          <div className="grid" style={{ gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            <div style={{ gridColumn: '1 / -1' }}><InputField label="Name on Card" name="cardName" placeholder="John Doe" /></div>
            <div style={{ gridColumn: '1 / -1' }}><InputField label="Card Number" name="cardNumber" placeholder="0000 0000 0000 0000" /></div>
            <InputField label="Expiry (MM/YY)" name="expiry" placeholder="12/25" />
            <InputField label="CVV" name="cvv" placeholder="123" />
          </div>

          <button type="submit" className="btn" style={{ width: '100%', marginTop: '2rem', padding: '1rem', fontSize: '1.1rem' }}>
            Pay ₹{total.toFixed(2)}
          </button>
        </form>

        <div className="order-summary" style={{ position: 'sticky', top: '100px' }}>
          <h3 style={{ marginBottom: '1.5rem' }}>Order Summary</h3>
          <div style={{ background: 'var(--bg-card)', padding: '1.5rem', borderRadius: 'var(--border-radius-md)', border: '1px solid var(--border-color)', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {cartItems.map(item => (
              <div key={item.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.5rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                  <img src={item.image} alt={item.title} style={{ width: '40px', height: '40px', objectFit: 'contain', background: 'white', borderRadius: '4px', padding: '2px' }} />
                  <div>
                    <div style={{ fontSize: '0.9rem', fontWeight: 'bold' }}>{item.title.substring(0, 20)}...</div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Qty: {item.quantity}</div>
                  </div>
                </div>
                <div style={{ fontWeight: 'bold' }}>₹{(item.price * item.quantity).toFixed(2)}</div>
              </div>
            ))}

            <div style={{ paddingTop: '1rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}><span>Subtotal</span><span>₹{cartTotal.toFixed(2)}</span></div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}><span>Tax (8%)</span><span>₹{tax.toFixed(2)}</span></div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}><span>Shipping</span><span style={{ color: 'var(--primary)' }}>Free</span></div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '1rem', paddingTop: '1rem', borderTop: '1px solid var(--border-color)', fontSize: '1.2rem', fontWeight: 'bold' }}>
                <span>Total</span><span style={{ color: 'var(--primary)' }}>₹{total.toFixed(2)}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      <style>{`
        @media (max-width: 900px) {
          .grid-cols-2 { grid-template-columns: 1fr !important; }
          .order-summary { position: static; order: -1; margin-bottom: 2rem; }
        }
      `}</style>
    </motion.div>
  );
};

export default Checkout;
